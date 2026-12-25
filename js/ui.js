import { esc, cap, pick, int, uid } from './util.js';
import * as D from './data.js';
import { S, Q, money, here, occupation, full, newFace, relWord } from './core.js';
import { newLife, ageUp, heirs, continueAs } from './life.js';
import { SEALS, toasts, checkAch, CHALLENGES } from './goals.js';
import { work } from './menu-work.js';
import { assets, activities, profile } from './menu-life.js';
import { people } from './menu-people.js';
import { mainMenu } from './menu-meta.js';
import { loadProfile, loadLife, save, snap, rewind, dropLife, exportAll, importAll, eraseAll } from './store.js';
import { icon } from './icons.js';
import { avatar } from './avatar.js';
import { GAMES } from './games.js';
const $ = s => document.querySelector(s), main = $('#main'), page = $('#page'), veil = $('#veil');
let stack = [], card = null, fresh = false, certShown = null;

// ---- sound: three tiny synthesised effects
let ac; function sfx(n) { if (!S.P.set.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime, tone = (f, d, at, g = .12, ty = 'sine', to) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t + at); if (to) o.frequency.exponentialRampToValueAtTime(to, t + at + d); v.gain.setValueAtTime(g, t + at); v.gain.exponentialRampToValueAtTime(.001, t + at + d); o.connect(v).connect(ac.destination); o.start(t + at); o.stop(t + at + d); }; if (n === 'stamp') { tone(150, .13, 0, .4, 'sine', 48); tone(900, .02, 0, .05, 'square'); } else if (n === 'win') [523, 659, 784].forEach((f, i) => tone(f, .16, i * .07)); else if (n === 'lose') tone(220, .22, 0, .1, 'triangle', 110); else if (n === 'bell') { tone(880, .5, 0, .1); tone(1320, .4, .06, .06); } else tone(700, .03, 0, .04, 'square'); } catch { } }

// ---- small pieces
const byte = v => { v = Math.max(0, Math.min(100, v)); const b = v / 12.5; return `<span class="byte ${v < 20 ? 'low' : v < 45 ? 'mid' : ''}" role="img" aria-label="${Math.round(v)} percent">${Array.from({ length: 8 }, (_, i) => `<i style="--f:${Math.max(0, Math.min(1, b - i)).toFixed(2)}"></i>`).join('')}</span>`; };
const invByte = v => byte(v).replace(/byte (low|mid)?/, 'byte ' + (v > 75 ? 'low' : v > 50 ? 'mid' : ''));
const stat = ([l, v, inv]) => `<div class="st"><span>${esc(l)}<b>${Math.round(v)}</b></span>${inv ? invByte(v) : byte(v)}</div>`;
const photo = (p, m) => `<span class="photo">${avatar(p, m)}</span>`;
const facts = f => f?.length ? `<dl class="facts">${f.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : '';
function rosette(id) { // every life gets its own banknote-style pattern
  let h = 7; for (const c of String(id)) h = h * 31 + c.charCodeAt(0) >>> 0; const a = 7 + h % 8, b = a * (2 + (h >> 4) % 2), band = (R, A, B, N) => { let o = ''; for (let k = 0; k < N; k++) { const ph = k / N * Math.PI * 2; let d = ''; for (let i = 0; i <= 540; i++) { const t = i / 540 * Math.PI * 2, r = R + A * Math.sin(a * t + ph) + B * Math.sin(b * t - ph); d += (i ? 'L' : 'M') + (100 + r * Math.cos(t)).toFixed(1) + ' ' + (100 + r * Math.sin(t)).toFixed(1); } o += `<path d="${d}Z"/>`; } return o; };
  const out = band(82, 9, 0, 10) + band(58, 9, 0, 10) + band(34, 9, 0, 8) + band(14, 7, 0, 6); return `<svg class="rosette" viewBox="0 0 200 200" aria-hidden="true">${out}</svg>`;
}
function applySettings() { const s = S.P.set, r = document.documentElement; r.dataset.theme = s.theme; const dk = s.dark === 'dark' || s.dark === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches; if (dk) r.dataset.dark = ''; else delete r.dataset.dark; r.style.setProperty('--fs', s.text); r.classList.toggle('still', !s.motion); $('meta[name=theme-color]').content = getComputedStyle(r).getPropertyValue('--sheet').trim(); }
function toast(t, i) { const e = document.createElement('div'); e.className = 'toast'; e.innerHTML = (i ? icon(i) : '') + esc(t); const box = $('#toasts'); while (box.children.length > 2) box.firstChild.remove(); box.append(e); setTimeout(() => e.remove(), 2600); }

// ---- main desk
function drawMain() {
  const L = S.L, me = { ...L, happy: L.st.happy }, tag = L.prison ? 'Prison' : ['prim', 'hs'].includes(L.edu.stage) ? 'School' : 'Work', num = String(L.age + 1), stats = [['Happiness', L.st.happy], ['Health', L.st.health], ['Smarts', L.st.smart], ['Looks', L.st.looks]];
  main.innerHTML = `<header class="id"><button class="who" data-a="profile" aria-label="Open profile">${photo(me)}<span><b>${esc(L.first)} ${esc(L.last)}</b><small>${esc(occupation())}, ${esc(L.city)}</small></span></button><button class="cash" data-a="assets" aria-label="Bank balance"><b class="${L.money < 0 ? 'neg' : ''}">${esc(money(L.money, L.money > 999999 || here().rate > 100))}</b><small>${esc(here().code)}</small></button><button class="tapb" data-a="menu" aria-label="Registry menu">${icon('menu')}</button></header>
  <div class="desk">${rosette(L.id)}<div class="log" tabindex="0" aria-label="Life so far">${L.log.map((y, i) => `<div class="yr ${fresh && i === L.log.length - 1 ? 'new' : ''}"><div class="pm" style="--r:${(y.age * 37 % 17) - 8}deg" aria-label="Age ${y.age}">${y.age}</div><div>${y.lines.map(l => `<p>${esc(l)}</p>`).join('')}</div></div>`).join('')}</div></div>
  ${L.dead ? `<div class="end"><button class="btn stampy" data-a="cert">See the certificate</button><button class="btn" data-a="fresh">Start a new life</button></div>` : `<div class="stats">${stats.map(stat).join('')}</div>
  <nav class="nav"><button data-a="work">${icon(L.prison ? 'key' : tag === 'School' ? 'cap' : 'case')}${tag}</button><button data-a="assets">${icon('coin')}Assets</button><button class="age" data-a="age" aria-label="Age up to ${num}"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="arc" d="M50 50m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0"/></defs><circle cx="50" cy="50" r="46" stroke-width="2.5"/><circle cx="50" cy="50" r="27" stroke-width="1.5"/><text><textPath href="#arc" textLength="205">AGE UP ✦ AGE UP ✦ AGE UP ✦ </textPath></text></svg><b>${num}</b></button><button data-a="people">${icon('people')}People</button><button data-a="activities">${icon('spark')}Activities</button></nav>`}`;
  const lg = main.querySelector('.log'); lg.scrollTop = lg.scrollHeight; fresh = false;
}
const ACT = {
  profile: () => open(profile), assets: () => S.L.dead ? 0 : open(assets), work: () => open(work), people: () => open(people), activities: () => open(activities), menu: () => open(mainMenu), cert: () => certificate(), fresh: () => begin({}),
  age: () => { if (card || Q.length) return; snap(); sfx('stamp'); if (ageUp()) fresh = true; settle(); },
};
main.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) ACT[b.dataset.a](); });

// ---- pages
let live = null;
function open(f) { stack.push({ f }); drawPage(true); }
function back(n = 1) { const top = stack.at(-1); if (top?.view) GAMES[top.view].leave(); while (n-- > 0 && stack.length) stack.pop(); if (!stack.length) { page.hidden = true; page.innerHTML = ''; live = null; settle(); } else { drawPage(); settle(true); } }
const closeAll = () => { stack = []; page.hidden = true; page.innerHTML = ''; live = null; };
const shell = (title, body) => `<div class="bar"><button class="tapb" data-back aria-label="Back">${icon('back')}</button><h1>${esc(title)}</h1><span>${S.L && !S.L.dead ? esc(money(S.L.money, 1)) : ''}</span></div><div class="scroll">${body}</div>`;
function rowHtml(r, n) {
  const lead = r.p ? photo(r.p) : r.code ? `<span class="code">${esc(r.code)}</span>` : icon(r.i || 'file'), dis = !!r.off;
  const b = `<button class="row ${r.tone || ''} ${r.chk ? 'chk' : ''}" data-r="${n}" ${dis ? 'aria-disabled="true"' : ''}>${lead}<span class="tx"><b>${esc(r.t)}</b>${r.s ? `<small>${esc(r.s)}</small>` : ''}${r.bar ? `<span class="mini">${esc(r.bar[0])}${byte(r.bar[1])}</span>` : ''}</span>${r.val || r.val === 0 ? `<span class="v">${esc(r.val)}</span>` : ''}${r.chk ? icon('check', 'mark') : !dis && !r.val && r.val !== 0 && !r.tone && !r.del ? icon('next', 'chev') : ''}</button>`;
  return r.del ? `<div class="rowx">${b}<button class="tapb" data-del="${n}" aria-label="Remove ${esc(r.t)}">${icon('close')}</button></div>` : b;
}
function drawPage(anim) {
  const top = stack.at(-1); if (!top) return closeAll(); const old = page.querySelector('.scroll'), y = anim ? 0 : top.y ?? old?.scrollTop ?? 0; page.hidden = false;
  if (top.form) return drawForm(top, anim);
  if (top.view) { if (!anim && live === top) return; live = top; page.innerHTML = shell(GAMES[top.view].title, '<div class="game"></div>'); GAMES[top.view].mount(page.querySelector('.game'), { sfx, close: () => back(), redraw: () => { const s = page.querySelector('.bar span'); if (s) s.textContent = money(S.L.money, 1); } }); return; }
  const s = top.f(); if (s.gone && !s.note) { stack.pop(); return stack.length ? drawPage() : closeAll(); } live = top; const rows = top.rows = []; const add = r => (rows.push(r), rowHtml(r, rows.length - 1)); let h = '';
  if (s.head) { const p = s.head.p; h += `<div class="dossier">${photo(p)}<div style="flex:1;min-width:0"><h2>${esc((p.first || '') + (p.last ? ' ' + p.last : ''))}</h2><p style="color:var(--mut);margin-bottom:10px">${esc(p.rel === 'you' ? (S.L.vamp ? 'Vampire' : 'You') : p.rel ? cap(relWord(p)) : 'Rest in peace')}</p><div class="bars">${s.head.stats.map(stat).join('')}</div></div></div>${facts(s.head.facts)}`; }
  if (s.note) h += `<p class="note">${esc(s.note)}</p>`; if (s.bars?.length) h += `<div class="bars">${s.bars.map(stat).join('')}</div>`; h += facts(s.facts); if (s.prose) h += `<div class="prose">${s.prose.map(p => `<p>${esc(p)}</p>`).join('')}</div>`;
  if (s.grid) h += `<div class="grid">${s.grid.map(g => `<div class="${g.on ? 'on' : ''}"><span class="seal">${icon(g.i)}</span><b>${esc(g.t)}</b>${esc(g.s)}${g.on > 1 ? ' (×' + g.on + ')' : ''}</div>`).join('')}</div>`;
  h += s.sections.map(x => (x.h ? `<h2 class="sec">${esc(x.h)}</h2>` : '<div style="height:12px"></div>') + x.rows.map(add).join('')).join('');
  page.innerHTML = shell(s.title, h); page.querySelector('.scroll').scrollTop = y; top.y = null; flash(anim);
}
const flash = anim => { page.classList.remove('in'); if (anim) { void page.offsetWidth; page.classList.add('in'); } };
page.addEventListener('click', e => {
  if (e.target.closest('[data-back]')) return back(); const top = stack.at(-1), d = e.target.closest('[data-del]'), b = e.target.closest('[data-r]'); if (!top) return;
  if (d) { const r = top.rows[+d.dataset.del].del(); return handle(r); } if (!b || !top.rows) return; const r = top.rows[+b.dataset.r]; if (r.off) return toast(r.off); if (!r.go) return; top.y = page.querySelector('.scroll').scrollTop; handle(r.go());
});
function handle(x) {
  if (x?.to) { settleQuiet(); return open(x.to); } if (x?.form) { stack.push(x); return drawPage(true); } if (x?.view) { stack.push(x); return drawPage(true); } if (x?.back) return back(x.back);
  if (x?.start) return begin(x.start); if (x?.swap) return confirmCard('Live as ' + S.L.people.find(p => p.id === x.swap).first + '?', 'You’ll leave this life where it is and step into theirs.', 'Switch lives', () => { save(); S.snaps = []; continueAs(x.swap); closeAll(); });
  if (x?.rewind) { const n = x.rewind; if (rewind(n)) { closeAll(); sfx('stamp'); toast('You’re ' + S.L.age + ' again', 'clock'); } return settle(); }
  if (x?.load) { save(); if (loadLife(x.load)) { certShown = S.L.dead ? S.L.id : null; closeAll(); } return settle(); }
  if (x?.drop) return confirmCard('Remove this life?', x.name + '’s saved life will be deleted. This can’t be undone.', 'Delete ' + x.name, () => { dropLife(x.drop); if (x.drop === S.L.id) { S.L = null; closeAll(); if (!loadAny()) begin({}); } });
  if (x?.backup) return doBackup(); if (x?.restore) return doRestore(); if (x?.erase) return confirmCard('Erase everything?', 'All lives, collections and settings on this device will be deleted. This can’t be undone.', 'Erase everything', () => { eraseAll(); location.reload(); });
  applySettings(); settle(true);
}
const confirmCard = (title, text, yes, f) => show({ cat: 'Registry', icon: 'file', title, text, choices: [{ t: yes, f }, { t: 'Cancel', f: () => { } }] });
function begin(o) { const had = S.L && !S.L.dead && S.L.first; save(); S.snaps = []; Q.length = 0; S.after = null; if (S.L?.dead) dropLife(S.L.id); newLife(o); certShown = null; closeAll(); fresh = true; sfx('stamp'); if (had) toast(had + '’s life is saved in the registry', 'save'); settle(); }

// ---- forms
const PARTS = [['skin', 'Skin', D.SKIN.length], ['hair', 'Hair', D.HAIR.length], ['hc', 'Hair colour', D.HAIRC.length], ['eyes', 'Eyes', D.EYEC.length], ['brow', 'Brows', 3], ['nose', 'Nose', 4], ['shape', 'Face', 3], ['fac', 'Facial hair', D.FACIAL.length], ['glass', 'Glasses', D.GLASS.length], ['hat', 'Hats', D.HATS.length]];
function drawForm(top, anim) {
  const F = top.form, v = top.v = top.v || Object.fromEntries(F.fields.filter(f => f.type !== 'head').map(f => [f.k, f.type === 'face' ? { ...f.v } : f.v])); live = top;
  const opt = (o, sel) => o.map(([a, b]) => `<option value="${esc(a)}" ${String(a) === String(sel) ? 'selected' : ''}>${esc(b)}</option>`).join('');
  page.innerHTML = shell(F.title, `<div class="form">${F.fields.map((f, i) => { const id = 'f' + i; if (f.type === 'head') return `<h2>${esc(f.l)}</h2>`; if (f.type === 'face') return `<div class="facer" data-face="${i}"></div>`; if (f.type === 'toggle') return `<button class="tog" role="switch" aria-checked="${!!v[f.k]}" data-tog="${f.k}"><span>${esc(f.l)}${f.hint ? `<small style="display:block;font-weight:400;color:var(--mut)">${esc(f.hint)}</small>` : ''}</span><i></i></button>`; if (f.type === 'range') return `<div class="f"><label for="${id}">${esc(f.l)}<output>${v[f.k]}${f.unit || ''}</output></label><input type="range" id="${id}" data-k="${f.k}" min="${f.min}" max="${f.max}" value="${v[f.k]}"></div>`; if (f.type === 'select') return `<div class="f"><label for="${id}">${esc(f.l)}</label><select id="${id}" data-k="${f.k}">${opt(f.opts, v[f.k])}</select></div>`; return `<div class="f"><label for="${id}">${esc(f.l)}</label><input type="${f.type}" ${f.type === 'number' ? 'inputmode="decimal"' : 'maxlength="32" autocapitalize="words"'} autocomplete="off" autocorrect="off" id="${id}" data-k="${f.k}" value="${esc(v[f.k])}"></div>`; }).join('')}</div><div class="stick"><button class="btn go" data-save>${esc(F.submit || 'Save changes')}</button></div>`).replace('</div><div class="stick">', '</div></div><div class="stick">').replace(/<\/div>$/, ''); flash(anim);
  page.querySelectorAll('[data-face]').forEach(el => { const f = F.fields[+el.dataset.face], who = { age: Math.max(18, Math.min(60, F.title === 'Design a life' || !S.L ? 26 : S.L.age)), happy: 75 }; const draw = () => { const fc = v[f.k]; el.innerHTML = `<div class="pv">${photo({ ...who, face: fc })}${f.limit ? '' : `<button class="btn" style="width:auto" data-sh>Shuffle</button>`}</div><div class="steps">${PARTS.filter(p => !f.limit || ['hair', 'hc', 'fac', 'glass', 'hat'].includes(p[0])).map(([k, l, n]) => `<div><button class="tapb" data-p="${k}" data-d="-1" aria-label="Previous ${l}">${icon('back')}</button><span>${l}</span><button class="tapb" data-p="${k}" data-d="1" aria-label="Next ${l}">${icon('next')}</button></div>`).join('')}</div>`; }; draw(); el.onclick = e => { const b = e.target.closest('[data-p]'), fc = v[f.k]; if (b) { const n = PARTS.find(p => p[0] === b.dataset.p)[2]; fc[b.dataset.p] = ((fc[b.dataset.p] || 0) + +b.dataset.d + n) % n; const sel = `[data-p="${b.dataset.p}"][data-d="${b.dataset.d}"]`; draw(); el.querySelector(sel).focus({ preventScroll: true }); } else if (e.target.closest('[data-sh]')) { v[f.k] = { ...newFace(v.g || 'x', v.country || S.L?.country || 'USA'), skin: int(0, 6) }; draw(); } }; });
  page.querySelectorAll('[data-k]').forEach(el => el.oninput = () => { const f = F.fields.find(x => x.k === el.dataset.k); v[f.k] = f.type === 'range' ? +el.value : el.value; if (f.type === 'range') el.parentNode.querySelector('output').textContent = el.value + (f.unit || ''); F.fields.filter(x => x.dep === f.k).forEach(x => { const s = page.querySelector(`[data-k="${x.k}"]`), o = x.from(v[f.k]); v[x.k] = o[0][0]; s.innerHTML = opt(o, v[x.k]); }); });
  page.querySelectorAll('[data-tog]').forEach(el => el.onclick = () => { v[el.dataset.tog] = !v[el.dataset.tog]; el.setAttribute('aria-checked', v[el.dataset.tog]); });
  page.querySelector('[data-save]').onclick = () => { const r = F.save(v); stack.pop(); if (r?.start) return begin(r.start); if (r?.back) { stack.length = Math.max(0, stack.length - r.back); } if (stack.length) drawPage(); else closeAll(); settle(true); };
}

// ---- cards
function show(c) {
  card = c; const p = c.face || c.person && S.L.people.find(x => x.id === c.person), ch = c.choices, out = !ch;
  veil.innerHTML = `<div class="card ${out ? 'out' : ''}" role="dialog" aria-modal="true" aria-labelledby="ct"><div class="cat"><span>${esc(c.cat || (out ? 'What happened' : 'Decision'))}</span>${c.icon ? icon(c.icon) : ''}</div><div class="top">${p ? photo(p) : ''}<h2 id="ct" tabindex="-1">${esc(c.title)}</h2></div><p class="body">${esc(c.text || '')}</p>${facts(c.facts)}${c.input ? `<input type="text" id="ci" maxlength="24" aria-label="Name" autocomplete="off" value="${esc(c.input.value)}">` : ''}<div class="acts">${ch ? ch.map((x, i) => `<button class="btn ${ch.length === 1 ? 'go' : ''}" data-c="${i}" ${x.off ? 'aria-disabled="true"' : ''}>${esc(x.t)}</button>`).join('') + (c.dice ? `<button class="link" data-dice>${icon('dice')}Surprise me</button>` : '') : '<button class="btn stampy" data-ok>Continue</button>'}</div></div>`;
  veil.hidden = false; veil.scrollTop = 0; veil.querySelector('h2').focus({ preventScroll: true });
}
veil.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !card) return; const c = card; if (c.cert) return c.cert(b);
  if (b.dataset.ok != null) return hide(); const x = b.dataset.dice != null ? pick(c.choices.filter(x => !x.off)) : c.choices?.[+b.dataset.c]; if (!x) return; if (x.off) return toast(x.off);
  const r = x.f?.(veil.querySelector('#ci')?.value); sfx('tick'); card = null; veil.hidden = true; if (x.go) { closeAll(); settle(); if (!card) ACT.work(); return; } if (Array.isArray(r)) return show({ cat: c.cat, icon: c.icon, title: r[0], text: r[1], person: c.person, face: c.face }); settle(true);
});
const hide = () => { card = null; veil.hidden = true; settle(true); };

function certificate() {
  const L = S.L, seal = SEALS.find(s => s.id === L.seal), h = heirs(); certShown = L.id; sfx('bell');
  show({ cat: 'Certificate of death', icon: 'dove', title: L.first + ' ' + L.last, text: '', choices: [] }); card.cert = b => { const a = b.dataset.x; if (a === 'new') { card = null; veil.hidden = true; begin({}); } else if (a === 'close') { card = null; veil.hidden = true; drawMain(); } else if (a) { const old = S.L.id; card = null; veil.hidden = true; S.snaps = []; continueAs(a); dropLife(old); fresh = true; sfx('stamp'); settle(); } };
  veil.querySelector('.top').insertAdjacentHTML('afterbegin', photo({ ...L, happy: 60 })); veil.querySelector('.body').remove(); const jobs = [...new Set(L.hist.map(x => x.t))];
  veil.querySelector('.acts').insertAdjacentHTML('beforebegin', facts([['Died of', L.dead.cause], ['At age', L.dead.age], ['Last known as', L.dead.occ], ...(jobs.length ? [['Also worked as', jobs.slice(-3).join(', ')]] : []), ['Children', L.stats.kids], ['Net worth', money(L.worth)], ['Resting in', L.city + ', ' + here().name]]) + `<div class="certseal"><span class="seal big">${icon(seal.icon)}</span><span><small>Your life has been given the seal</small><b>${esc(seal.name)}</b><small>${esc(seal.desc)}</small></span></div>`);
  veil.querySelector('.acts').innerHTML = h.sort((a, b) => b.r - a.r).slice(0, 4).map(k => `<button class="btn" data-x="${k.id}">Continue as ${esc(k.first)}<small>Your ${esc(relWord(k))}, age ${k.age}</small></button>`).join('') + '<button class="btn stampy" data-x="new">Start a new life</button><button class="link" data-x="close">Look back over this life</button>';
}

// ---- the loop: show the next card, or tidy up and save
const settleQuiet = () => { while (toasts.length) toast(toasts.shift(), 'horn'); };
function settle(keep) {
  if (card) return; const top = stack.at(-1); if (Q.length) { if (S.L) { drawMainSafe(); if (stack.length && !top?.view && !top?.form) drawPage(); } return show(Q.shift()); }
  if (S.after) { const f = S.after; S.after = null; f(); return settle(keep); }
  if (!S.L) return; checkAch(); if (S.L.dead) closeAll(); drawMainSafe(); if (stack.length && !top?.view && !top?.form) drawPage(); settleQuiet(); save(); if (S.L.dead && certShown !== S.L.id) certificate();
}
const drawMainSafe = () => drawMain();

// ---- backup
async function doBackup() { const f = new File([exportAll()], 'lifebyte-backup.json', { type: 'application/json' }); try { if (navigator.canShare?.({ files: [f] }) && /iP(hone|ad)|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) return await navigator.share({ files: [f] }); } catch (e) { if (e.name === 'AbortError') return; } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Backup saved', 'save'); }
function doRestore() { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = async () => { const t = await i.files[0]?.text(); if (t && importAll(t)) location.reload(); else toast('That file isn’t a LifeByte backup'); }; i.click(); }

function loadAny() { if (loadLife()) return true; const k = (() => { try { return Object.keys(localStorage).find(k => k.startsWith('lb.life.')); } catch { } })(); return k ? loadLife(k.slice(8)) : false; }
addEventListener('keydown', e => { if (e.key === 'Escape' && !card && stack.length) back(); });
addEventListener('pagehide', () => save()); document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
matchMedia('(prefers-color-scheme:dark)').addEventListener?.('change', applySettings);
loadProfile(); applySettings(); if (loadAny()) { certShown = S.L.dead ? S.L.id : null; settle(); } else begin({});
navigator.storage?.persist?.(); if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
