import { rnd, int, pick, chance, clamp, cap, uid, wpick, sample } from './util.js';
import * as D from './data.js';

export const S = { L: null, P: null };          // current life, player profile
export const Q = [];                             // cards waiting to be shown
export const ask = c => { Q.push(c); };
export const say = (title, text, o = {}) => Q.push({ title, text, ...o });
export const log = t => { const L = S.L; if (t && L) L.log[L.log.length - 1].lines.push(T(t)); };
export const tell = (title, text, o = {}) => { say(title, text, o); log(o.log || text); };

export const newProfile = () => ({ v: 1, seals: {}, ach: {}, careers: {}, treasures: {}, animals: {}, cemetery: [], cities: [], folks: [], teams: {}, favs: [], challenges: {}, god: true,
  set: { theme: 'passport', dark: 'auto', sound: true, motion: true, text: 1, events: 2 }, cheats: { immortal: false, jailproof: false, neverSick: false, hired: false, freeAct: false }, lives: 0 });

// ---- people ----------------------------------------------------------------
export const country = code => D.COUNTRIES.find(c => c.code === code) || D.COUNTRIES[0];
export const here = () => country(S.L.country);
export const fname = (g, code) => { const p = D.NAMES[country(code).pool]; return pick(g === 'm' ? p.m : g === 'f' ? p.f : p.m.concat(p.f)); };
export const lname = code => pick(D.NAMES[country(code).pool].l);
const TONE = { nordic: [0, 1], german: [0, 1], slavic: [0, 1], french: [0, 3], anglo: [0, 4], italian: [1, 2], spanish: [1, 3], luso: [1, 5], turkish: [1, 3], arabic: [2, 4], japanese: [0, 2], chinese: [0, 2], korean: [0, 1], seasian: [2, 4], indian: [2, 5], african: [4, 6] };
export function newFace(g, code, a, b) {
  const [lo, hi] = TONE[country(code).pool], dark = !['nordic', 'german', 'slavic', 'anglo', 'french'].includes(country(code).pool);
  const skin = a && b ? clamp(Math.round((a.skin + b.skin) / 2) + (chance(30) ? pick([-1, 1]) : 0), 0, 6) : int(lo, hi);
  return { skin, hair: g === 'm' ? pick([1, 1, 2, 2, 3, 8, 9, 12, 11]) : g === 'f' ? pick([3, 4, 5, 5, 6, 11, 12, 13]) : int(1, 13), hc: a && b && chance(80) ? pick([a.hc, b.hc]) : dark ? int(0, 1) : int(0, 5), eyes: a && b ? pick([a.eyes, b.eyes]) : dark ? pick([0, 0, 4]) : int(0, 4), brow: int(0, 2), nose: int(0, 3), shape: int(0, 2), fac: 0, glass: chance(12) ? int(1, 2) : 0, hat: 0, freck: chance(15) };
}
export function person(rel, o = {}) {
  const L = S.L, code = o.country || L.country, g = o.g || (chance(2) ? 'x' : pick(['m', 'f'])), age = o.age ?? L.age;
  const p = { id: uid(), rel, g, first: o.first || fname(g, code), last: o.last || lname(code), age, face: o.face || newFace(g, code), r: o.r ?? int(35, 75), happy: int(35, 95), health: int(60, 100), smart: int(10, 100), looks: int(10, 100), wealth: int(5, 95), wild: int(0, 100), alive: true, job: '' };
  if (!o.first) for (let i = 0; i < 6 && (p.first === L.first || L.people.some(q => q.first === p.first)); i++) p.first = fname(g, code);
  if (g !== 'f' && age > 24 && chance(35)) p.face.fac = int(1, 4);
  if (S.P.folks.length && ['classmate', 'coworker', 'friend', 'date'].includes(rel) && !o.first && chance(35)) { const f = pick(S.P.folks); if (!L.people.some(q => q.first === f.first && q.last === f.last) && (!o.g || o.g === f.g)) Object.assign(p, { first: f.first, last: f.last, g: f.g, face: f.face }); }
  for (const k in o) if (o[k] === undefined) delete o[k];
  Object.assign(p, o); p.job = o.job ?? npcJob(p); return p;
}
export const npcJob = p => p.age < 5 ? '' : p.age < 18 ? 'Student' : p.age > 66 ? 'Retired' : pick(pick(D.JOBS.filter(j => j.pay < 40000 + p.smart * 900 && (p.age > 25 || !j.req.startsWith('grad')) && (p.age > 21 || !j.req.startsWith('deg')))).ranks.slice(0, p.age < 30 ? 1 : p.age < 42 ? 2 : 3));
export const add = p => { S.L.people.push(p); return p; };
export const by = (...rels) => S.L.people.filter(p => p.alive && rels.includes(p.rel));
export const one = (...rels) => by(...rels)[0];
export const partner = () => one('spouse', 'fiance', 'lover');
export const KID = ['child'], FAM = ['mother', 'father', 'sibling', 'child', 'spouse', 'grandchild'];
export const full = p => p.last ? p.first + ' ' + p.last : p.first;
const G = (g, m, f, x) => g === 'm' ? m : g === 'f' ? f : x;
export function relWord(p) {
  const g = p.g, L = S.L;
  switch (p.rel) {
    case 'mother': return 'mother'; case 'father': return 'father';
    case 'sibling': return (p.half ? 'half-' : '') + G(g, 'brother', 'sister', 'sibling');
    case 'child': return (p.adopted ? 'adopted ' : '') + G(g, 'son', 'daughter', 'child');
    case 'grandchild': return G(g, 'grandson', 'granddaughter', 'grandchild');
    case 'spouse': return G(g, 'husband', 'wife', 'spouse'); case 'fiance': return g === 'f' ? 'fiancée' : 'fiancé';
    case 'lover': return L.age < 18 ? 'sweetheart' : G(g, 'boyfriend', 'girlfriend', 'partner');
    case 'ex': return 'ex'; case 'friend': return p.r > 88 ? 'best friend' : 'friend'; case 'classmate': return 'classmate';
    case 'teacher': return 'teacher'; case 'coworker': return 'co-worker'; case 'boss': return 'boss'; case 'enemy': return 'enemy';
    case 'fling': return 'fling'; case 'inmate': return 'cellmate'; case 'tenant': return 'tenant'; case 'follower': return 'follower'; case 'pet': return (p.kind || 'pet').toLowerCase();
    default: return p.rel;
  }
}
// Text templating. {n} first name, {N} full name, {rel} relation, pronouns from the person in context.
export function T(s, p) {
  const L = S.L; if (typeof s === 'function') s = s(p);
  return String(s).replace(/\{(\w+)\}/g, (m, k) => {
    if (p) { const g = p.g, r = { n: p.first, N: full(p), rel: relWord(p), he: G(g, 'he', 'she', 'they'), him: G(g, 'him', 'her', 'them'), his: G(g, 'his', 'her', 'their'), was: g === 'x' ? 'were' : 'was', is: g === 'x' ? 'are' : 'is', has: g === 'x' ? 'have' : 'has' }; if (k in r) return r[k]; const lk = k[0].toLowerCase() + k.slice(1); if (lk in r) return cap(r[lk]); }
    if (k === 'city') return L.city; if (k === 'country') return here().name; if (k === 'school') return L.edu.name || 'school'; if (k === 'work') return L.job?.co || 'work'; if (k === 'me') return L.first;
    return m;
  });
}

// ---- money -----------------------------------------------------------------
export function money(v, short) {
  const c = here(); let n = Math.round(v * c.rate); const neg = n < 0; n = Math.abs(n);
  let s; if (short && n >= 1e4 || n >= 1e9) { const u = [[1e15, 'Q'], [1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'k']].find(u => n >= u[0]); s = (n / u[0]).toFixed(n / u[0] < 10 ? 2 : n / u[0] < 100 ? 1 : 0).replace(/\.0+$/, '') + u[1]; } else s = n.toLocaleString('en-US');
  return (neg ? '−' : '') + c.sym + s;
}
export const cost = v => Math.round(v * here().col);
export const afford = v => v <= 0 || S.L.money >= v;
export const pay = v => { S.L.money -= v; };
export const need = v => afford(v) ? false : 'You need ' + money(v) + '.';

// ---- effects ---------------------------------------------------------------
export function fx(o, p) {
  const L = S.L; if (!o || !L) return;
  for (const k in o) {
    const v = o[k];
    if (k === 'happy' || k === 'health' || k === 'smart' || k === 'looks') L.st[k] = clamp(L.st[k] + v);
    else if (k === 'karma' && v > 0 && L.hid.karma > 60) L.hid.karma = clamp(L.hid.karma + v * (100 - L.hid.karma) / 90); // goodness gets harder
    else if (k === 'karma' || k === 'will' || k === 'fert' || k === 'ath' || k === 'act' || k === 'music' || k === 'street') L.hid[k] = clamp(L.hid[k] + v);
    else if (k === 'money') L.money += v;
    else if (k === 'fame') L.fame = clamp(L.fame + v);
    else if (k === 'rel') { if (p) p.r = clamp(p.r + v); }
    else if (k === 'phappy') { if (p) p.happy = clamp(p.happy + v); }
    else if (k === 'grades') { if (L.edu.grades != null) L.edu.grades = clamp(L.edu.grades + v); }
    else if (k === 'pop') L.edu.pop = clamp((L.edu.pop ?? 50) + v);
    else if (k === 'perf') { if (L.job) L.job.perf = clamp(L.job.perf + v); }
    else if (k === 'stress') { if (L.job) L.job.stress = clamp(L.job.stress + v); }
    else if (k === 'ill') sick(v); else if (k === 'addict') hook(v); else if (k === 'police') arrest(v); else if (k === 'fam') FAMs().forEach(q => q.r = clamp(q.r + v));
    else if (k === 'f') v(p);
  }
}
const FAMs = () => by('mother', 'father', 'sibling');
export const uses = k => S.L.used[k] || 0;
export const use = k => S.L.used[k] = uses(k) + 1;
export const unlimited = () => S.P.god && S.P.cheats.freeAct;
export const spent = (k, max = 1) => !unlimited() && uses(k) >= max ? 'You’ve done that enough this year.' : false;
export const first = (k, o, p) => { if (use(k) <= 1 || unlimited()) fx(o, p); };   // stat gains only count once a year
export const kiddo = min => S.L.age < min ? 'Available from age ' + min + '.' : false;
export const free = () => S.L.prison ? 'You can’t do that from prison.' : false;

export function sick(name) {
  const L = S.L; if (L.ills.includes(name) || S.P.cheats.neverSick && S.P.god || L.vamp) return; L.ills.push(name); log('You came down with ' + name + '.');
  say('Diagnosis pending', 'You are suffering from ' + name + '.', { cat: 'Health', icon: 'pill' });
}
export function hook(a) { const L = S.L; if (L.age < 16 || L.addict.includes(a) || chance(L.hid.will * .8)) return; L.addict.push(a); tell('It has a hold on you', 'You have developed a problem with ' + a + '. Rehab may help.', { cat: 'Addiction', icon: 'pill' }); }

// ---- crime & prison --------------------------------------------------------
export function arrest(charge, years) {
  const L = S.L; if (L.dead) return; if (S.P.god && S.P.cheats.jailproof) return tell('Case dismissed', 'The charge of ' + charge + ' was mysteriously lost in the post.');
  if (L.royal && !L.royal.exiled && L.royal.respect > 30 && chance(70)) { L.royal.respect -= 18; return tell('Royal immunity', 'You could not be charged with ' + charge + ', but the newspapers were less forgiving.'); }
  years = years ?? ({ 'shoplifting': 1, 'pickpocketing': 1, 'burglary': 4, 'vehicle theft': 3, 'armed robbery': 11, 'murder': 32, 'assault': 3, 'embezzlement': 6, 'fraud': 5, 'smuggling': 7, 'racketeering': 12, 'dangerous driving': 2, 'escape': 3, 'trespassing': 1, 'arson': 6, 'espionage': 14 }[charge] || 2);
  const kid = L.age < 16;
  if (kid) { L.record.push(charge); fx({ happy: -12, fam: -10, karma: -4 }); return tell('A stern warning', 'You were picked up for ' + charge + '. You’re too young for prison, so the police drove you home. Your family did not say a word all evening.', { cat: 'Police', icon: 'badge' }); }
  const go = (lawyer, odds) => { if (chance(odds)) { fx({ happy: 8 }); log('You were acquitted of ' + charge + '.'); return ['Not guilty', 'The jury believed ' + lawyer + '. You walk free.']; } return convict(charge, Math.max(1, Math.round(years * (1 - odds / 180)))); };
  const fee = cost(4000 + years * 2500);
  ask({ cat: 'Police', icon: 'badge', title: 'You’ve been arrested', text: 'You are charged with ' + charge + '. How will you defend yourself?', facts: [['Possible sentence', years + (years > 1 ? ' years' : ' year')], ['Private lawyer', money(fee)]], choices: [
    { t: 'Hire a private lawyer', off: need(fee), f: () => { pay(fee); return go('your expensive lawyer', 58); } }, { t: 'Use a public defender', f: () => go('your exhausted public defender', 26) }, { t: 'Represent myself', f: () => go('your surprisingly moving speech', 8 + L.st.smart / 4) }, { t: 'Plead guilty', f: () => convict(charge, Math.max(1, Math.ceil(years * .6))) }] });
}
export function convict(charge, years) {
  const L = S.L; L.record.push(charge); fx({ happy: -30, karma: -5 });
  if (L.prison) { L.prison.years += years; log('Another ' + years + ' years were added to your sentence for ' + charge + '.'); return ['Longer inside', years + (years > 1 ? ' years were' : ' year was') + ' added to your sentence.']; }
  L.prison = { charge, years, served: 0, respect: 20, behave: 60, sec: years > 15 ? 'maximum' : years > 4 ? 'medium' : 'minimum', gang: null }; L.stats.jail++;
  if (L.job) { quitJob(); } if (['uni', 'grad', 'hs'].includes(L.edu.stage)) { L.edu.stage = 'none'; L.edu.name = ''; } L.sp = L.sp && L.sp.k === 'mob' ? L.sp : null; L.part = null;
  L.people = L.people.filter(p => !['coworker', 'boss', 'classmate', 'teacher'].includes(p.rel)); add(person('inmate', { age: int(19, 64), g: L.g }));
  log('You were convicted of ' + charge + ' and sentenced to ' + years + (years > 1 ? ' years' : ' year') + ' in a ' + L.prison.sec + '-security prison.');
  return ['Guilty', 'You were sentenced to ' + years + (years > 1 ? ' years' : ' year') + ' in a ' + L.prison.sec + '-security prison.'];
}
export function release(why) { const L = S.L; L.prison = null; L.people = L.people.filter(p => p.rel !== 'inmate'); fx({ happy: 25 }); tell('Free again', why || 'You served your sentence and walked out with a paper bag of belongings.', { cat: 'Prison', icon: 'key' }); }

// ---- work helpers ----------------------------------------------------------
export function setJob(def, rank = 0, co) {
  const L = S.L; quitJob(true); const c = co || pick(D.COMPANIES);
  L.job = { id: def.id, title: def.ranks[rank], rank, co: c, pay: Math.round(cost(def.pay) * (1 + rank * .42) * (.9 + rnd() * .25)), perf: int(45, 65), stress: int(20, 45), years: 0, hours: 40 };
  add(person('boss', { age: int(30, 62), r: int(35, 65) })); for (let i = 0; i < 3; i++) add(person('coworker', { age: int(20, 62), r: int(20, 60) }));
  collect('careers', L.job.title); log('You started work as ' + (/^[aeiou]/i.test(L.job.title) ? 'an ' : 'a ') + L.job.title + ' at ' + c + '.'); fx({ happy: 8 });
}
export function quitJob() {
  const L = S.L, j = L.job; if (!j) return; const h = { t: j.title, y: j.years, id: j.id }; if (j.years) L.hist.push(h); L.job = null; L.people = L.people.filter(p => !['coworker', 'boss'].includes(p.rel));
}
export const occupation = () => {
  const L = S.L; if (L.dead) return 'Deceased'; if (L.prison) return 'Inmate'; if (L.royal && !L.royal.exiled) return L.royal.title; if (L.sp) return spTitle(L.sp); if (L.job) return L.job.title;
  if (L.age < 5) return L.age < 1 ? 'Newborn' : 'Toddler'; const e = { prim: 'Primary school pupil', hs: 'Secondary school pupil', uni: 'University student', grad: 'Postgraduate' }[L.edu.stage]; if (e) return e;
  if (L.ventures.length) return 'Business owner'; if (L.part) return L.part.t; if (L.retired) return 'Retired'; return 'Unemployed';
};
let spTitle = () => ''; export const bindSpecial = f => { spTitle = f; };

// ---- collections -----------------------------------------------------------
export const collect = (kind, name) => { const P = S.P; if (S.L.noCollect) return false; const isNew = !P[kind][name]; P[kind][name] = (P[kind][name] || 0) + 1; return isNew; };

export const netWorth = () => { const L = S.L; return Math.round(L.money + L.assets.reduce((s, a) => s + a.value - (a.debt || 0), 0) + L.ventures.reduce((s, v) => s + v.value, 0) + Object.entries(L.inv).reduce((s, [k, n]) => s + n * (L.mkt[k] || 0), 0) - L.loans.reduce((s, l) => s + l.left, 0)); };
export const pack = (o, p) => ({ ...o, p });
export { sample, wpick };
