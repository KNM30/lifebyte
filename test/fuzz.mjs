// Headless playtester: lives random lives by opening every menu, pressing every button and answering every card.
// usage: node test/fuzz.mjs [seed] [seconds]
import { seed, int, pick, chance, rnd } from '../js/util.js';
import { S, Q, newProfile, T } from '../js/core.js';
import { newLife, ageUp, heirs, continueAs, die } from '../js/life.js';
import { work } from '../js/menu-work.js';
import { assets, activities, profile } from '../js/menu-life.js';
import { people } from '../js/menu-people.js';
import { mainMenu, designForm } from '../js/menu-meta.js';
import { avatar } from '../js/avatar.js';
import { ICONS } from '../js/icons.js';
import { COUNTRIES } from '../js/data.js';
const SEED = +process.argv[2] || 1, SECS = +process.argv[3] || 40; seed(SEED);
S.P = newProfile(); S.snaps = []; const st = { lives: 0, years: 0, cards: 0, taps: 0, ages: [], causes: {}, seals: {}, jobs: new Set(), titles: {} }; let trail = [];
const fail = m => { console.error('FAIL seed', SEED, 'life', st.lives, 'age', S.L?.age, '-', m, '\n  trail:', trail.slice(-8).join(' > ')); process.exit(1); };
const txt = (s, where) => { if (s == null || s === false) return; s = String(s); if (/undefined|NaN|\[object|\{\w+\}|Infinity|null/.test(s)) fail('bad text in ' + where + ': ' + s); };
const ic = (i, w) => { if (i && !ICONS.includes(i)) fail('missing icon ' + i + ' in ' + w); };
function sane() { const L = S.L; for (const k in L.st) if (!(L.st[k] >= 0 && L.st[k] <= 100)) fail('stat ' + k + '=' + L.st[k]); for (const k in L.hid) if (!(L.hid[k] >= 0 && L.hid[k] <= 100)) fail('hidden ' + k + '=' + L.hid[k]); if (!Number.isFinite(L.money)) fail('money ' + L.money); for (const p of L.people) { if (!(p.r >= 0 && p.r <= 100) || !Number.isFinite(p.age) || !p.first) fail('person ' + JSON.stringify(p)); if (['lover', 'fiance', 'spouse', 'fling'].includes(p.rel) && p.alive && (L.age >= 18 && p.age < 16 || L.age < 18 && Math.abs(p.age - L.age) > 3)) fail('age gap ' + L.age + ' vs ' + p.age); if (['fiance', 'spouse', 'fling'].includes(p.rel) && (L.age < 18 || p.age < 18)) fail('minor in ' + p.rel); } for (const a of L.assets) if (!Number.isFinite(a.value)) fail('asset ' + JSON.stringify(a)); for (const v of L.ventures) if (!Number.isFinite(v.value) || !Number.isFinite(v.last)) fail('venture ' + JSON.stringify(v)); JSON.parse(JSON.stringify(L)); }
export function drain() { let n = 0; while ((Q.length || S.after) && n++ < 60) { if (!Q.length) { const f = S.after; S.after = null; f(); continue; } const c = Q.shift(); st.cards++; trail.push('[' + c.title + ']'); txt(c.title, 'card title'); txt(c.text, 'card ' + c.title); txt(c.cat, 'cat'); ic(c.icon, 'card ' + c.title); (c.facts || []).forEach(f => f.forEach(x => txt(x ?? undefined, 'fact ' + c.title))); if (c.person && !c.face && !S.L.people.some(p => p.id === c.person)) fail('card person missing ' + c.title); if (c.choices) { const ok = c.choices.filter(x => !x.off); c.choices.forEach(x => { txt(x.t, 'choice'); txt(x.off, 'choice off'); }); if (!ok.length) fail('no choices on ' + c.title); const x = pick(ok); trail.push(x.t); const r = x.f?.(c.input ? c.input.value : undefined); if (Array.isArray(r)) r.forEach(y => txt(y, 'outcome of ' + c.title + '/' + x.t)); else if (r && !r.back) { if (typeof r.then !== 'function') fail('odd outcome ' + JSON.stringify(r)); } } } if (n >= 60) fail('card loop'); }
function screen(s, depth) {
  txt(s.title, 'title'); txt(s.note, 'note ' + s.title); (s.facts || s.head?.facts || []).forEach(f => { txt(f[0], 'fact'); txt(f[1] ?? 'undefined', 'fact ' + s.title + '/' + f[0]); }); [...(s.bars || []), ...(s.head?.stats || [])].forEach(b => { if (!(b[1] >= 0 && b[1] <= 100)) fail('bar ' + s.title + ' ' + b); }); if (s.head) avatar(s.head.p); (s.grid || []).forEach(g => { ic(g.i, s.title); });
  const rows = s.sections.flatMap(x => { txt(x.h, 'section'); return x.rows; }); rows.forEach(r => { txt(r.t, 'row in ' + s.title); if (!r.t) fail('empty row in ' + s.title); txt(r.s, 'row sub ' + r.t); txt(r.val, 'row val ' + r.t); txt(r.off, 'off ' + r.t); ic(r.i, s.title); if (r.p) txt(avatar(r.p), 'avatar'); if (r.bar && !(r.bar[1] >= 0 && r.bar[1] <= 100)) fail('row bar ' + r.t + r.bar); }); if (depth > 6) return;
  const ok = rows.filter(r => !r.off && r.go && !/End this life|Erase/.test(r.t)); if (!ok.length) return; const r = pick(ok); trail.push(s.title + '/' + r.t); st.taps++; st.titles[s.title] = 1; handle(r.go(), s, depth);
}
function handle(x, s, depth) { if (!x) return; if (x.to) { const n = x.to(); if (n?.sections) { screen(n, depth + 1); if (chance(45) && !S.L.dead && !Q.length) screen(x.to(), depth + 1); } } else if (x.form) { const v = {}; x.form.fields.forEach(f => { txt(f.l, 'field'); if (f.k) v[f.k] = f.type === 'range' ? int(f.min, f.max) : f.type === 'select' ? pick(f.opts)[0] : f.type === 'toggle' ? chance(50) : f.v; if (f.type === 'range' && !(f.v >= f.min && f.v <= f.max)) fail('range default ' + x.form.title + ' ' + f.k + ' ' + f.v + ' ' + f.min); }); if (v.country) v.city = pick(COUNTRIES.find(c => c.code === v.country).cities.split?.('|') || COUNTRIES.find(c => c.code === v.country).cities); const r = x.form.save(v); if (!r?.start) handle(r, s, depth); } }
const t0 = Date.now(), godP = SEED % 3;
while (Date.now() - t0 < SECS * 1000) {
  trail = []; S.after = null; Q.length = 0; S.P.god = godP !== 0; for (const k in S.P.cheats) S.P.cheats[k] = godP === 2 && chance(25); S.P.set.events = int(1, 3); let o = {}; if (chance(30)) { const f = designForm().form, v = {}; f.fields.forEach(x => v[x.k] = x.type === 'range' ? int(x.min, x.max) : x.type === 'select' && x.k !== 'city' ? pick(x.opts)[0] : x.type === 'toggle' ? true : x.v); v.city = pick(COUNTRIES.find(c => c.code === v.country).cities); o = f.save(v).start; }
  if (chance(20)) o.challenge = pick(['quiet', 'crook', 'rocket', 'stage', 'soup', 'nomad', 'dyn', 'saint', 'night', 'vote']); newLife(o); st.lives++; const busy = pick([0, 1, 3, 6]);
  for (; ;) {
    if (S.L.dead) { st.ages.push(S.L.age); st.causes[S.L.dead.cause] = (st.causes[S.L.dead.cause] || 0) + 1; st.seals[S.L.seal] = (st.seals[S.L.seal] || 0) + 1; txt(S.P.cemetery[0].name + S.P.cemetery[0].worth, 'cemetery'); const h = heirs(); if (h.length && chance(50) && S.L.gen < 8) { continueAs(pick(h).id); sane(); drain(); continue; } break; }
    drain(); if (S.L.dead) continue; for (let i = 0; i < busy && !S.L.dead; i++) { screen(pick([work, assets, people, activities, activities, profile, ...(chance(8) ? [mainMenu] : [])])(), 0); drain(); sane(); } if (S.L.dead) continue;
    if (S.L.age > 260) { die('fuzz limit'); continue; } if (S.L.job) st.jobs.add(S.L.job.title); trail.push('age ' + (S.L.age + 1)); if (!ageUp()) fail('stuck'); st.years++; S.L.log.at(-1).lines.forEach(l => txt(l, 'log')); if (!S.L.dead) sane();
  }
}
const med = [...st.ages].sort((a, b) => a - b)[st.ages.length >> 1]; console.log(JSON.stringify({ seed: SEED, lives: st.lives, years: st.years, cards: st.cards, taps: st.taps, medianAge: med, jobs: st.jobs.size, screens: Object.keys(st.titles).length, seals: Object.keys(st.seals).length, ach: Object.keys(S.P.ach).length }));
