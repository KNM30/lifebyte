// Randomness is routed through RNG so tests can seed it.
export const RNG = { next: Math.random };
export const seed = n => { let a = n >>> 0; RNG.next = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const rnd = () => RNG.next();
export const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
export const pick = a => a[Math.floor(rnd() * a.length)];
export const chance = p => rnd() * 100 < p;
export const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
export const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
export const uid = () => Math.floor(rnd() * 1e12).toString(36);
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const sample = (a, n) => shuffle(a).slice(0, n);
export const wpick = (a, w) => { let s = 0; for (const x of a) s += w(x); let r = rnd() * s; for (const x of a) { r -= w(x); if (r <= 0) return x; } return a[a.length - 1]; };
export const an = s => (/^[aeiou]/i.test(s) && !/^(uni|eu|one)/i.test(s) ? 'an ' : 'a ') + s;
export const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
