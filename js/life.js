import { rnd, int, pick, chance, clamp, cap, uid, wpick, sample, an, list } from './util.js';
import * as D from './data.js';
import { S, Q, ask, say, log, tell, person, npcJob, add, by, one, partner, full, relWord, T, fx, money, cost, afford, pay, here, country, fname, lname, newFace, sick, hook, release, setJob, quitJob, occupation, netWorth, collect } from './core.js';
import { yearEvents } from './events.js';
import { specialYear, SPECIAL } from './special.js';
import { ventureYear } from './ventures.js';
import { royalYear, vampYear, magicYear, makeRoyal, becomeVampire, learnMagic } from './modes.js';
import { checkAch, pickSeal, checkChallenge } from './goals.js';

const cityList = code => country(code).cities.concat(S.P.cities.filter(c => c.country === code).map(c => c.name));
export { cityList };

// ---- birth -----------------------------------------------------------------
export function newLife(o = {}) {
  const P = S.P, code = o.country || pick(D.COUNTRIES).code, g = o.g || pick(['m', 'f']);
  const L = S.L = { v: 1, id: uid(), first: o.first || fname(g, code), last: o.last || lname(code), g, age: 0, country: code, city: o.city || pick(cityList(code)), born: null, birth: o.birth || (() => { const m = int(0, 11); return { m, d: int(1, D.DAYS[m]) }; })(),
    likes: o.likes || (chance(88) ? (g === 'm' ? 'f' : 'm') : pick(['any', g])), st: { happy: int(50, 100), health: int(65, 100), smart: int(5, 100), looks: int(5, 100) }, hid: { karma: 50, will: int(10, 90), fert: int(40, 95), ath: int(5, 95), act: int(5, 95), music: int(5, 95), street: int(5, 60) },
    talent: o.talent || (chance(22) ? pick(Object.keys(D.TALENTS).slice(1)) : 'none'), money: 0, people: [], log: [{ age: 0, lines: [] }], edu: { stage: 'none', grades: null, pop: 50, degrees: [] }, job: null, part: null, sp: null, hist: [], assets: [], inv: {}, mkt: Object.fromEntries(D.STOCKS.map(s => [s[0], s[1]])), loans: [], ills: [], addict: [], prison: null, record: [], lic: [], fame: 0, social: {}, ventures: [], royal: null, vamp: null, magic: null, will: null, used: {}, seen: {}, stats: { jail: 0, kids: 0, wed: 0, crimes: 0, kills: 0, trips: 0, won: 0, escapes: 0, countries: [code], love: 0 }, dead: null, challenge: o.challenge || null, gen: o.gen || 1, mode: o.mode || null };
  L.born = { city: L.city, country: code };
  Object.assign(L.st, o.st || {}); Object.assign(L.hid, o.hid || {}); const tk = { athletic: 'ath', acting: 'act', music: 'music', crime: 'street' }[L.talent]; if (tk) L.hid[tk] = Math.max(L.hid[tk], 88); if (L.talent === 'academic') L.st.smart = Math.max(L.st.smart, 85);
  const c = country(code), royal = o.royal && c.royal;
  const mum = add(person('mother', { g: 'f', age: int(18, 42), last: chance(80) ? L.last : lname(code), r: int(55, 100) }));
  const dad = add(person('father', { g: 'm', age: clamp(mum.age + int(-3, 12), 18, 65), last: L.last, r: int(40, 100) }));
  const split = !royal && chance(14);
  L.face = Object.assign(newFace(g, code, mum.face, dad.face), o.face || {});
  L.rich = royal ? 100 : Math.round((mum.wealth + dad.wealth) / 2);
  const line = [pick(['You were born in {city}, {country}.', 'You arrived in {city}, {country}, loudly.', 'You were delivered safely in {city}, {country}.'])];
  if (royal) { makeRoyal(L, mum, dad); line.push('You are ' + L.royal.title + ' ' + L.first + ', born into the royal house.'); } else line.push(pick(['Your parents had planned for this.', 'You were a surprise, and the good kind.', 'Your parents were still painting the nursery.', 'You were conceived during a power cut.', 'Your parents had been told they couldn’t have children.']));
  let bd = L.birth.d, z = D.ZOD[L.birth.m]; const sign = bd < z[0] ? z[1] : D.ZOD[L.birth.m + 1][1]; L.zod = sign;
  line.push('Your birthday is ' + D.MONTHS[L.birth.m] + ' ' + bd + ', which makes you ' + an(sign) + '.');
  line.push('Your mother is ' + full(mum) + (mum.job ? ', ' + an(mum.job.toLowerCase()) : '') + ', age ' + mum.age + '.', 'Your father is ' + full(dad) + (dad.job ? ', ' + an(dad.job.toLowerCase()) : '') + ', age ' + dad.age + '.');
  if (split) { L.split = true; line.push('Your parents live apart and communicate by fridge note.'); }
  for (let i = 0, n = wpick([0, 1, 2, 3], x => [45, 32, 16, 7][x]); i < n; i++) if (mum.age - 18 - i * 2 > 1) { const a = int(1, mum.age - 17); const s = add(person('sibling', { age: a, last: L.last, r: int(40, 85), face: newFace('x', code, mum.face, dad.face) })); s.face.hair = newFace(s.g, code).hair; line.push('You have an older ' + relWord(s) + ' named ' + s.first + ', age ' + s.age + '.'); }
  if (chance(35)) { const p = addPet(pick(['Dog', 'Cat', 'Rabbit', 'Tortoise'])); line.push('The family has ' + an(p.breed.toLowerCase()) + ' called ' + p.first + '.'); }
  if (L.talent !== 'none') line.push('The midwife noticed a natural gift for ' + D.TALENTS[L.talent].toLowerCase() + '.');
  if (L.mode === 'vampire') line.push('You cast no reflection in the incubator glass. Nobody mentioned it.');
  line.forEach(log); P.lives++;
  return L;
}
export const addPet = (kind, o = {}) => add({ id: uid(), rel: 'pet', kind, breed: pick(D.PETS[kind]), first: pick(D.PETN), last: '', g: pick(['m', 'f']), age: int(0, 5), r: int(50, 80), health: int(60, 100), happy: int(50, 95), smart: int(5, 90), looks: int(30, 100), wild: int(0, 100), alive: true, job: '', span: { Dog: 13, Cat: 15, Rabbit: 9, Parrot: 45, Tortoise: 90, Horse: 27, Hedgehog: 6, Snake: 18, Goat: 15, Otter: 14 }[kind], ...o });

export function baby(o = {}) {
  const L = S.L, p = o.with || partner(), g = o.g || (chance(1) ? 'x' : pick(['m', 'f'])), n = o.twins ?? chance(3) ? 2 : 1;
  for (let i = 0; i < n; i++) {
    const gg = i ? pick(['m', 'f']) : g, f = o.adopted ? newFace(gg, L.country) : newFace(gg, L.country, L.face, p?.face), k = add(person('child', { g: gg, age: 0, last: L.last, r: int(75, 95), adopted: !!o.adopted, face: f, smart: o.adopted || !p ? int(20, 95) : clamp((L.st.smart + p.smart) / 2 + int(-20, 20)), looks: o.adopted || !p ? int(20, 95) : clamp((L.st.looks + p.looks) / 2 + int(-20, 20)) })); L.stats.kids++;
    log((o.adopted ? 'You adopted ' : 'You welcomed ') + (gg === 'm' ? 'a baby boy' : gg === 'f' ? 'a baby girl' : 'a baby') + ' named ' + k.first + '.'); fx({ happy: 14 });
    ask({ cat: 'New arrival', icon: 'cradle', person: k.id, title: n > 1 ? 'Twins! Baby ' + (i + 1) + ' of 2' : 'It’s ' + (gg === 'm' ? 'a boy' : gg === 'f' ? 'a girl' : 'a baby'), text: 'What will you name your ' + relWord(k) + '?', input: { k: 'name', value: k.first }, choices: [{ t: 'Sign the birth certificate', f: v => { if (v?.trim()) { const old = k.first; k.first = v.trim().slice(0, 24); const l = L.log.at(-1).lines, ix = l.findLastIndex(s => s.includes('named ' + old)); if (ix >= 0) l[ix] = l[ix].replace(old, k.first); } } }] });
  }
}

// ---- school ----------------------------------------------------------------
const roster = (min, max) => { const L = S.L; L.people = L.people.filter(p => !['classmate', 'teacher'].includes(p.rel)); for (let i = 0; i < 7; i++) add(person('classmate', { age: L.age + (chance(20) ? 1 : 0), r: int(20, 60), pop: int(5, 100) })); add(person('teacher', { age: int(26, 63), r: int(35, 65), job: 'Teacher' })); };
export function enrol(stage, o = {}) {
  const L = S.L, e = L.edu; e.stage = stage; e.name = o.name || pick(D.SCHOOLN) + { prim: ' Primary School', hs: ' Secondary School', uni: ' University', grad: ' ' + (o.major || 'Graduate School') }[stage]; e.priv = L.rich > 72 && ['prim', 'hs'].includes(stage);
  e.grades = clamp(Math.round(L.st.smart * .7 + int(5, 35))); e.left = { prim: 6, hs: 7, uni: 4 }[stage] || o.years; e.major = o.major || null; e.club = null; e.clique = null; e.pop = clamp(Math.round((L.st.looks + (e.pop ?? 50)) / 2 + int(-10, 10))); roster();
  log('You started at ' + e.name + (stage === 'uni' ? ' to study ' + e.major : '') + '.');
  if (stage !== 'grad') say(stage === 'uni' ? 'Welcome, fresher' : 'First day', 'You are starting ' + (stage === 'prim' ? 'primary school' : stage === 'hs' ? 'secondary school' : 'university') + '.', { cat: 'Education', icon: 'cap', facts: [['School', e.name], stage === 'uni' ? ['Subject', e.major] : ['Type', e.priv ? 'Private' : 'State'], ['Years', e.left]] });
}
export function leaveSchool() { const L = S.L; by('classmate').forEach(p => { if (p.r > 78) p.rel = 'friend'; }); L.people = L.people.filter(p => !['classmate', 'teacher'].includes(p.rel)); Object.assign(L.edu, { stage: 'none', grades: null, club: null, clique: null, left: 0 }); }
function schoolYear() {
  const L = S.L, e = L.edu;
  if (L.age === 5 && e.stage === 'none') return enrol('prim');
  if (e.stage === 'none') return;
  const aim = L.st.smart * .75 + 18 + (L.talent === 'academic' ? 12 : 0); e.grades = clamp(Math.round(e.grades + (aim - e.grades) * .3 + int(-7, 7))); L.st.smart = clamp(L.st.smart + (e.grades > 60 ? 1 : 0)); e.left--;
  if (e.left > 0) { if (e.stage !== 'prim' && e.grades < 12 && chance(50)) { log('You were expelled for failing grades.'); say('Expelled', e.name + ' has asked you to clear out your locker.', { cat: 'Education', icon: 'cap' }); leaveSchool(); fx({ happy: -15, fam: -10 }); } return; }
  const st = e.stage, gr = e.grades, nm = e.name, mj = e.major; leaveSchool();
  if (st === 'prim') return enrol('hs');
  if (st === 'hs') { e.hs = true; e.hsGrade = gr; fx({ happy: 8 }); log('You graduated from ' + nm + '.'); ask({ cat: 'Education', icon: 'cap', title: 'School’s out', text: 'You graduated from ' + nm + ' with ' + (gr > 80 ? 'top marks' : gr > 50 ? 'decent marks' : 'marks') + '. What now?', choices: [{ t: 'Apply to university', go: 'uni' }, { t: 'Look for a job', go: 'work' }, { t: 'Take a gap year', f: () => { fx({ happy: 10, smart: 2 }); log('You took a gap year and came back with a bracelet collection.'); return ['Bon voyage', 'You spent the year sleeping in hostels and learning six ways to say “no onions”.']; } }, { t: 'Work it out later', f: () => { } }] }); return; }
  const deg = st === 'uni' ? mj : mj; e.degrees.push(deg); fx({ happy: 12, smart: 5 }); tell('Graduation day', 'You graduated from ' + nm + ' with a qualification in ' + deg + '.', { cat: 'Education', icon: 'cap' });
}

// ---- ageing ----------------------------------------------------------------
const mortality = a => a < 40 ? .12 : a < 60 ? .5 : a < 70 ? 1.6 : a < 80 ? 4.5 : a < 90 ? 11 : a < 100 ? 24 : 42;
const CAUSES = ['heart failure', 'a stroke', 'pneumonia', 'old age', 'a fall down the stairs', 'an unlucky sneeze while driving', 'a sudden illness', 'complications from surgery'];
function peopleYear() {
  const L = S.L;
  for (const p of [...L.people]) {
    if (!p.alive) continue; p.age++;
    if (p.rel === 'pet') { p.r = clamp(p.r + int(-6, 3)); if (p.age > p.span * .75 && chance(18 + (p.age - p.span) * 8)) { p.alive = false; fx({ happy: -8 }); const pt = p; tell('Goodbye, ' + p.first, 'Your ' + p.breed.toLowerCase() + ' ' + p.first + ' died at age ' + p.age + '.', { cat: 'Pets', icon: 'paw' }); } continue; }
    const fam = ['mother', 'father', 'sibling', 'child', 'spouse', 'fiance', 'lover', 'grandchild'].includes(p.rel);
    p.r = clamp(p.r + int(p.rel === 'child' || p.rel === 'mother' ? -4 : -6, 2)); p.happy = clamp(p.happy + int(-6, 6)); if (p.age > 50) p.health = clamp(p.health - int(0, 4)); if (p.age > 45) p.looks = clamp(p.looks - 1);
    if (p.vamp) continue;
    if (chance(mortality(p.age) * (1.5 - p.health / 100))) { npcDeath(p); continue; }
    if (p.age === 5 && fam) { p.job = 'Student'; if (p.rel !== 'grandchild') log('Your ' + relWord(p) + ' {n} started school.'.replace('{n}', p.first)); }
    if (p.age === 18 || p.age === 22 && p.job === 'Student') { p.job = npcJob(p); if (fam && p.rel !== 'grandchild') log('Your ' + relWord(p) + ' ' + p.first + ' found work as ' + an(p.job.toLowerCase()) + '.'); }
    if (p.age === 67 && p.job && p.job !== 'Retired') { p.job = 'Retired'; if (fam) log('Your ' + relWord(p) + ' ' + p.first + ' retired.'); }
    if (p.rel === 'child' && p.age > 22 && p.age < 44 && chance(6) && by('grandchild').length < 12) { const k = add(person('grandchild', { age: 0, last: p.last, r: int(60, 90), parent: p.id })); fx({ happy: 8 }); tell('You’re a grandparent', p.first + ' had a baby named ' + k.first + '.', { cat: 'Family', icon: 'cradle', person: k.id }); }
    if (['friend', 'fling', 'coworker'].includes(p.rel) && p.r < 6) { if (p.rel === 'friend') log('You and ' + p.first + ' drifted apart.'); L.people.splice(L.people.indexOf(p), 1); }
    if (['lover', 'fiance', 'spouse'].includes(p.rel) && p.r < 14 && chance(45)) { const w = relWord(p), was = p.rel; p.rel = 'ex'; fx({ happy: -18 }); let extra = ''; if (was === 'spouse') { extra = splitAssets(p); } tell(was === 'spouse' ? 'Divorce papers' : 'It’s over', 'Your ' + w + ' ' + p.first + (was === 'spouse' ? ' filed for divorce.' : ' broke up with you.') + extra, { cat: 'Love', icon: 'heart', person: p.id }); }
  }
  const mum = one('mother'), dad = one('father'); if (mum && dad && !L.split && L.age < 14 && mum.age < 44 && chance(7)) { const s = add(person('sibling', { age: 0, last: L.last, r: int(45, 75), face: newFace('x', L.country, mum.face, dad.face) })); s.face.hair = newFace(s.g, L.country).hair; tell('A new arrival', 'Your parents had a baby named ' + s.first + '. You are now an older sibling.', { cat: 'Family', icon: 'cradle', person: s.id }); }
}
export function splitAssets(p) { const L = S.L; if (p.prenup) return ' The prenup held, and you kept everything.'; const n = Math.max(0, Math.round(L.money * .5)); L.money -= n; return n ? ' The settlement cost you ' + money(n) + '.' : ''; }
export function npcDeath(p, cause) {
  const L = S.L; p.alive = false; p.diedAt = p.age; if (p.rel === 'pet') return; const fam = ['mother', 'father', 'sibling', 'child', 'spouse', 'fiance', 'lover', 'grandchild'].includes(p.rel); if (!fam && p.rel !== 'friend') return;
  cause = cause || (p.age > 78 ? pick(['old age', 'heart failure', 'a stroke']) : pick(CAUSES)); const w = relWord(p); log('Your ' + w + ' ' + p.first + ' died of ' + cause + ' at age ' + p.age + '.'); fx({ happy: -Math.round(p.r / 5) });
  let inh = 0; if (['mother', 'father', 'spouse'].includes(p.rel) && p.r > 35) { const heirs = 1 + by('sibling').length; inh = Math.round(cost(Math.pow(p.wealth / 100, 3) * 900000 * (p.age > 40 ? 1 : .3)) / (p.rel === 'spouse' ? 1 : heirs)); }
  if (L.royal && !L.royal.exiled && p.id === L.royal.parent) L.royal.crownDue = true;
  const funeral = (t, eff, txt) => ({ t, off: L.prison && t !== 'Send flowers' ? 'You’re in prison.' : false, f: () => { fx(eff); if (inh) { L.money += inh; log('You inherited ' + money(inh) + '.'); } return ['The service', txt + (inh ? ' You inherited ' + money(inh) + '.' : '')]; } });
  ask({ cat: 'Funeral', icon: 'dove', person: p.id, title: full(p), text: 'Your ' + w + ' died of ' + cause + ' at age ' + p.age + '. How will you say goodbye?', choices: [funeral('Give the eulogy', { happy: 3, fam: 6, karma: 3 }, 'You spoke for eleven minutes and made everybody laugh once.'), funeral('Attend quietly', { fam: 2 }, 'You stood at the back and held somebody’s umbrella.'), funeral('Send flowers', { fam: -3 }, 'Your lilies arrived a day late.'), funeral('Skip it', { fam: -14, karma: -5 }, 'Your absence was discussed at length over the sandwiches.')] });
}
function bodyYear() {
  const L = S.L, a = L.age, s = L.st;
  s.happy = clamp(s.happy + Math.round((62 - s.happy) * .12) + int(-4, 4)); s.health = clamp(s.health + (a < 35 ? int(-1, 3) : a < 55 ? int(-2, 2) : a < 75 ? int(-3, 2) : int(-5, 2)) + (s.health < 45 && a < 80 ? 2 : 0)); if (a < 18) s.looks = clamp(s.looks + int(-3, 3)); else if (a > 38) s.looks = clamp(s.looks - int(0, 2)); if (a > 72) s.smart = clamp(s.smart - int(0, 2)); if (a > 48) L.hid.fert = clamp(L.hid.fert - 8);
  if (s.happy < 12 && chance(25)) sick('depression');
  for (const i of [...L.ills]) { const d = D.ILLS[i]; if (!d) continue; if (chance(d[2] * .6)) { L.ills.splice(L.ills.indexOf(i), 1); log('You recovered from ' + i + '.'); continue; } s.health = clamp(s.health - Math.ceil(d[0] * .6)); s.happy = clamp(s.happy - 2); if (chance(d[1] * .55 * (1.4 - s.health / 100))) L.fate = i; }
  for (const x of [...L.addict]) { s.health = clamp(s.health - 3); L.money -= Math.min(Math.max(L.money, 0), cost({ gambling: 4000, shopping: 3500 }[x] || 1200)); if (x === 'shopping' || x === 'gambling') s.happy = clamp(s.happy - 3); }
  if (!L.vamp && !(S.P.god && S.P.cheats.neverSick) && chance(9 + (100 - s.health) * .12 + (a > 50 ? 6 : 0))) { const pool = Object.keys(D.ILLS).filter(k => D.ILLS[k][4] <= a && !L.ills.includes(k)); if (pool.length) sick(wpick(pool, k => D.ILLS[k][3])); }
}
function workYear() {
  const L = S.L, j = L.job; if (L.part && L.edu.stage !== 'prim') { const inc = Math.round(cost(L.part.pay * L.part.hrs * 48)); L.money += Math.round(inc * .92); L.part.y = (L.part.y || 0) + 1; }
  if (L.pension) L.money += L.pension; if (!j) return;
  j.years++; const tax = here().tax; L.money += Math.round(j.pay * (1 - tax) * .33 * (j.hours / 40)); // most net pay goes on everyday living
  j.stress = clamp(j.stress + Math.round((j.hours - 40) * .6) + int(-4, 5)); j.perf = clamp(j.perf + Math.round((L.st.smart - 50) * .06 + (j.hours - 40) * .5 + int(-6, 7) - (j.stress > 75 ? 5 : 0) + (L.talent === 'business' ? 3 : 0))); if (j.stress > 70) fx({ happy: -5, health: -2 });
  const def = D.JOBS.find(d => d.id === j.id), boss = one('boss'); if (def?.fame) fx({ fame: 1 + j.rank });
  if (j.perf < 14 && chance(55) || chance(j.id === 'mil' ? 0 : 1.6)) { const why = j.perf < 14 ? 'poor performance' : 'cost cutting', t = j.title, co = j.co; quitJob(); fx({ happy: -14 }); return tell('Let go', 'You lost your job as ' + t + ' at ' + co + ' because of ' + why + '.', { cat: 'Work', icon: 'case' }); }
  if (def && j.rank < def.ranks.length - 1 && j.years >= 2 + j.rank && j.perf + (boss ? (boss.r - 50) * .3 : 0) > 62 + j.rank * 5 && chance(45)) promote(); else j.pay = Math.round(j.pay * (1.01 + j.perf / 4000));
}
export function promote() { const j = S.L.job, d = D.JOBS.find(d => d.id === j.id); if (!d || j.rank >= d.ranks.length - 1) return false; j.rank++; j.title = d.ranks[j.rank]; j.pay = Math.round(j.pay * (1.22 + rnd() * .16)); j.perf = clamp(j.perf - 12); collect('careers', j.title); fx({ happy: 10 }); tell('Promoted', 'You were promoted to ' + j.title + '. Your salary is now ' + money(j.pay) + ' a year.', { cat: 'Work', icon: 'case' }); return true; }
function moneyYear() {
  const L = S.L;
  for (const a of [...L.assets]) {
    if (a.kind === 'house') { a.value = Math.round(a.value * (1.005 + rnd() * .05) * (a.cond < 30 ? .96 : 1)); a.cond = clamp(a.cond - int(1, 5)); L.money -= Math.round(a.value * .008); if (a.debt > 0) { const m = Math.min(a.debt, a.pay); L.money -= m; a.debt = Math.max(0, Math.round((a.debt - m) * 1.035)); if (a.debt < 100) a.debt = 0; if (!a.debt) tell('Mortgage paid', 'Your ' + a.name.toLowerCase() + ' is entirely yours.', { cat: 'Property', icon: 'house' }); }
      if (a.rent) { if (a.tenant) { const t = a.tenant; if (chance(t.bad ? 30 : 6)) { log('Your tenant ' + t.name + ' skipped a year of rent.'); t.bad = true; } else L.money += Math.round(a.rent * .85); if (chance(a.rent > a.value * .075 ? 45 : 14)) { log(t.name + ' moved out of your ' + a.name.toLowerCase() + '.'); a.tenant = null; } } } }
    else if (['Car', 'Motorbike', 'Boat', 'Plane'].includes(a.kind)) { a.value = Math.round(a.value * .88); a.cond = clamp(a.cond - int(3, 9)); L.money -= Math.round(a.value * .04); if (a.cond < 8 && chance(50)) { L.assets.splice(L.assets.indexOf(a), 1); log('Your ' + a.name + ' gave up for good and was towed away.'); } } else a.value = Math.round(a.value * (1 + rnd() * .06));
  }
  for (const l of [...L.loans]) { const p = Math.min(l.left, l.pay); L.money -= p; l.left = Math.round((l.left - p) * (1 + l.rate)); if (l.left < 50) { L.loans.splice(L.loans.indexOf(l), 1); log('You paid off your ' + l.name + '.'); } }
  for (const s of D.STOCKS) L.mkt[s[0]] = Math.max(.01, +(L.mkt[s[0]] * Math.exp(s[2] - s[3] * s[3] / 2 + s[3] * ((rnd() + rnd() + rnd()) * 2 - 3))).toFixed(3));
  if (L.age > 17 && !L.job && !L.sp && L.edu.stage === 'none' && !L.prison && !L.royal && !L.pension && !L.ventures.length) L.money -= Math.min(Math.max(0, L.money), cost(9000));
  if (L.money < -cost(30000) && L.age > 18) { L.brk = (L.brk || 0) + 1; if (L.brk > 2) { L.brk = 0; L.assets = L.assets.filter(a => a.kind === 'heirloom'); L.ventures = []; L.loans = []; L.inv = {}; L.money = 0; L.stats.bankrupt = true; fx({ happy: -30 }); tell('Bankrupt', 'The court wiped your debts and took your property, businesses and investments.', { cat: 'Money', icon: 'coin' }); } else tell('Final notice', 'You owe more than you can handle. Raise cash soon or you’ll be declared bankrupt.', { cat: 'Money', icon: 'coin' }); } else L.brk = 0;
}
function prisonYear() { const L = S.L, p = L.prison; if (!p) return; p.served++; p.years--; fx({ happy: -5, health: chance(30) ? -4 : 0 }); if (p.years <= 0) return release(); if (p.behave > 78 && p.served >= 3 && p.years < p.served && chance(30)) release('You were released early for good behaviour.'); }
function loveYear() {
  const L = S.L; if (L.preg) { const w = L.preg; L.preg = null; if (chance(4)) { log('The pregnancy ended early. It was a quiet year.'); fx({ happy: -22 }); } else baby({ with: L.people.find(p => p.id === w) }); }
}

export function ageUp() {
  const L = S.L; if (L.dead || Q.length) return false;
  L.age++; L.used = {}; L.log.push({ age: L.age, lines: [] });
  bodyYear(); peopleYear(); loveYear(); if (!L.prison) { schoolYear(); workYear(); specialYear(); ventureYear(); } prisonYear(); moneyYear(); royalYear(); vampYear(); magicYear();
  for (const k in L.social) { const s = L.social[k]; s.f = Math.round(s.f * (1 + (rnd() * .16 - .04)) + L.fame * L.fame * 6); if (s.ads) L.money += Math.round(s.f * .02); } L.fame = clamp(L.fame - (L.sp ? 0 : 2));
  if (L.mode === 'vampire' && L.age === 18) becomeVampire('On your eighteenth birthday the thirst finally arrived. You will no longer age, but you must feed.'); if (L.mode === 'magic' && L.age === 8) learnMagic();
  const danger = deathCheck(); if (danger) return die(danger), true;
  yearEvents(); if (!L.log.at(-1).lines.length) L.log.at(-1).lines.push(pick(L.age < 4 ? D.FLAVOUR.baby : L.age < 13 ? D.FLAVOUR.child : L.age < 20 ? D.FLAVOUR.teen : L.age < 65 ? D.FLAVOUR.adult : D.FLAVOUR.old));
  checkAch(); checkChallenge(); return true;
}
function deathCheck() {
  const L = S.L, fate = L.fate; L.fate = null; if (S.P.god && S.P.cheats.immortal) { if (L.st.health < 5) L.st.health = 5; return null; } if (L.vamp) return L.st.health <= 0 ? 'a wooden stake' : null;
  if (fate) return fate; if (L.st.health <= 0) return L.ills[0] || 'poor health'; if (chance(mortality(L.age) * (1.35 - L.st.health / 100) * .9 + (L.age > 118 ? 60 : 0))) return L.age > 74 ? pick(['old age', 'heart failure', 'a stroke', 'old age, mid-sentence']) : pick(CAUSES); return null;
}
export function die(cause) {
  const L = S.L; if (L.dead) return; Q.length = 0; L.worth = netWorth(); const occ = occupation(); checkAch(); checkChallenge(); const tax = L.worth > 2e6 ? .3 : .1; L.estate = Math.max(0, Math.round(L.worth * (1 - tax)));
  L.dead = { age: L.age, cause, occ }; L.log.at(-1).lines.push('You died of ' + cause + ' at age ' + L.age + '.');
  const seal = pickSeal(); L.seal = seal.id; S.P.seals[seal.id] = (S.P.seals[seal.id] || 0) + 1;
  S.P.cemetery.unshift({ id: L.id, name: L.first + ' ' + L.last, face: L.face, g: L.g, age: L.age, cause, occ, worth: money(L.worth, 1), place: L.city + ', ' + here().name, seal: seal.id, kids: L.stats.kids, gen: L.gen, lines: L.log.length }); S.P.cemetery.length = Math.min(S.P.cemetery.length, 200); checkAch(true);
  Q.length = 0;
}
export function heirs() { return S.L.people.filter(p => p.alive && (p.rel === 'child' || p.rel === 'grandchild')); }
export function continueAs(pid) { // carry on as a child, alive or after death
  const O = S.L, k = O.people.find(p => p.id === pid), alive = !O.dead, share = alive ? 0 : O.will ? (O.will === pid ? 1 : O.will === 'split' ? 1 / Math.max(1, by('child').length) : 0) : 1 / Math.max(1, by('child', 'spouse').length);
  const ppl = O.people, old = { first: O.first, last: O.last, g: O.g, age: O.age, face: O.face, st: O.st, id: O.id, occ: alive ? occupation() : O.dead.occ }, estate = Math.round((O.estate || 0) * share), heir = O.royal && !O.royal.exiled ? O.royal : null, heirlooms = alive ? [] : O.assets.filter(a => a.kind === 'heirloom');
  const L = newLife({ first: k.first, last: k.last, g: k.g, country: O.country, city: O.city, gen: O.gen + 1, face: k.face, st: { happy: Math.round(k.happy), health: Math.round(k.health), smart: Math.round(k.smart), looks: Math.round(k.looks) } });
  L.age = k.age; L.log = [{ age: k.age, lines: [] }]; L.people = []; L.mkt = O.mkt; L.money = estate; L.assets = heirlooms;
  const mk = (rel, o) => add(person(rel, o)); const pr = old.g === 'm' ? 'father' : 'mother';
  if (k.rel === 'child') { mk(pr, { first: old.first, last: old.last, g: old.g, age: old.age, face: old.face, alive, happy: old.st.happy, health: old.st.health, smart: old.st.smart, looks: old.st.looks, job: old.occ, r: k.r }); const sp = ppl.find(p => ['spouse', 'lover', 'fiance'].includes(p.rel) && p.alive); if (sp) mk(pr === 'father' ? 'mother' : 'father', { ...sp, rel: undefined, id: uid(), r: int(45, 90) }).rel = pr === 'father' ? 'mother' : 'father'; ppl.filter(p => p.rel === 'child' && p.id !== k.id && p.alive).forEach(p => L.people.push({ ...p, rel: 'sibling', r: int(30, 85) })); ppl.filter(p => p.rel === 'grandchild' && p.parent === k.id && p.alive).forEach(p => { L.people.push({ ...p, rel: 'child' }); L.stats.kids++; }); }
  else { const par = ppl.find(p => p.id === k.parent); if (par) L.people.push({ ...par, rel: par.g === 'm' ? 'father' : 'mother' }); }
  if (heir && k.rel === 'child') { makeRoyal(L, null, null); L.royal.parent = null; if (!alive && heir.rank === 0) { L.royal.crownDue = true; } else L.royal.parent = L.people[0]?.id; }
  if (k.age >= 18) { L.edu.hs = true; L.edu.hsGrade = k.smart; if (k.smart > 65 && k.age > 22) L.edu.degrees.push(pick(D.MAJORS)); L.lic = chance(70) ? ['Driving'] : []; if (k.age > 22 && !L.royal) { const ds = D.JOBS.filter(j => j.req === 'none' || j.req === 'hs' && !j.lic); setJob(pick(ds), 0); } }
  L.log[0].lines = [alive ? 'You stepped into the life of ' + full(k) + ', age ' + k.age + '.' : 'You carry on the family line as ' + full(k) + ', age ' + k.age + '.', ...(estate ? ['You inherited ' + money(estate) + '.'] : []), ...L.log[0].lines.filter(s => /started work/.test(s))];
  if (k.age >= 5 && k.age < 18) { enrol(k.age < 11 ? 'prim' : 'hs'); L.edu.left = (k.age < 11 ? 11 : 18) - k.age; Q.length = 0; }
  return L;
}
