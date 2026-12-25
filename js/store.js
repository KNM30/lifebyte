import { S, Q, newProfile } from './core.js';
import { toasts } from './goals.js';
const mem = {}; let broken = false;
const LS = { get: k => { try { return localStorage.getItem(k); } catch { return mem[k] ?? null; } }, set: (k, v) => { try { localStorage.setItem(k, v); broken = false; } catch { mem[k] = v; if (!broken) { broken = true; toasts.push('Storage is full or blocked, so this game may not be saved'); } } }, del: k => { delete mem[k]; try { localStorage.removeItem(k); } catch { } }, keys: () => { try { return Object.keys(localStorage); } catch { return Object.keys(mem); } } };
const parse = s => { try { return JSON.parse(s); } catch { return null; } };
export function loadProfile() { const d = newProfile(), p = parse(LS.get('lb.profile')) || {}; S.P = { ...d, ...p, set: { ...d.set, ...p.set }, cheats: { ...d.cheats, ...p.cheats } }; }
export function save() { LS.set('lb.profile', JSON.stringify(S.P)); if (S.L && !Q.length) { LS.set('lb.life.' + S.L.id, JSON.stringify(S.L)); LS.set('lb.cur', S.L.id); } }
export const lives = () => LS.keys().filter(k => k.startsWith('lb.life.')).map(k => parse(LS.get(k))).filter(l => l && l.people && l.log);
export function loadLife(id) { const l = parse(LS.get('lb.life.' + (id || LS.get('lb.cur')))); if (l && l.people && l.log) { S.L = l; S.snaps = parse(LS.get('lb.snaps')) || []; if (S.snaps[0] && parse(S.snaps[0])?.id !== l.id) S.snaps = []; LS.set('lb.cur', l.id); return true; } return false; }
export const dropLife = id => LS.del('lb.life.' + id);
S.snaps = [];
export function snap() { S.snaps.unshift(JSON.stringify(S.L)); S.snaps.length = Math.min(S.snaps.length, 5); LS.set('lb.snaps', JSON.stringify(S.snaps)); }
export function rewind(n) { const s = S.snaps[n - 1]; if (!s) return false; S.L = JSON.parse(s); S.L.rewound = true; S.snaps.splice(0, n); LS.set('lb.snaps', JSON.stringify(S.snaps)); Q.length = 0; S.after = null; save(); return true; }
export const exportAll = () => JSON.stringify({ app: 'lifebyte', v: 1, profile: S.P, lives: lives() });
export function importAll(txt) { const d = parse(txt); if (!d || d.app !== 'lifebyte' || !d.profile) return false; for (const l of d.lives || []) if (l?.id && l.people && l.log) LS.set('lb.life.' + String(l.id).replace(/\W/g, ''), JSON.stringify(l)); LS.set('lb.profile', JSON.stringify(d.profile)); if (d.lives?.[0]) LS.set('lb.cur', String(d.lives[0].id).replace(/\W/g, '')); return true; }
export function eraseAll() { LS.keys().filter(k => k.startsWith('lb.')).forEach(LS.del); }
