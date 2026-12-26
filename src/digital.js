// Digital logic, no screen code in here.
const parseNum = (s, b) => { s = s.replace(/[\s_]/g, '').toLowerCase().replace(b === 16 ? /^0x/ : b === 2 ? /^0b/ : b === 8 ? /^0o/ : /^$/, ''); const neg = b === 10 && /^[-−]/.test(s); if (neg) s = s.slice(1); if (!s || ![...s].every(c => parseInt(c, b) >= 0)) return null; const v = [...s].reduce((a, c) => a * BigInt(b) + BigInt(parseInt(c, b)), 0n); return neg ? -v : v }
const signed = (v, n) => v >= 1n << BigInt(n - 1) ? v - (1n << BigInt(n)) : v
const binOf = (v, n) => v.toString(2).padStart(n, '0'), group4 = s => s.replace(/\B(?=(.{4})+$)/g, ' ')
const GATES = { AND: [a => a.every(x => x), 'Y = A·B', '7408', 'On only when all inputs are on.'], OR: [a => a.some(x => x), 'Y = A + B', '7432', 'On when any input is on.'], NOT: [a => !a[0], "Y = A'", '7404', 'Always the opposite of the input.'], NAND: [a => !a.every(x => x), "Y = (A·B)'", '7400', 'Off only when all inputs are on. Any circuit can be built from NAND gates.'], NOR: [a => !a.some(x => x), "Y = (A + B)'", '7402', 'On only when all inputs are off.'], XOR: [a => a.filter(x => x).length % 2 === 1, 'Y = A ⊕ B', '7486', 'On when the inputs are different.'], XNOR: [a => a.filter(x => x).length % 2 === 0, "Y = (A ⊕ B)'", '74266', 'On when the inputs are the same.'], BUFFER: [a => !!a[0], 'Y = A', '7407', 'Copies the input, with more strength.'] }

// Reads things like A'B + C(A ⊕ B). Returns { vars, f } or an error message.
function parseBool(src) {
  const t = src.toUpperCase().replace(/\bNOT\b/g, '!').replace(/\bAND\b/g, '·').replace(/\bXOR\b/g, '⊕').replace(/\bOR\b/g, '+').replace(/[*.&∧]+/g, '·').replace(/[|∨]+/g, '+').replace(/\^/g, '⊕').replace(/[~¬]/g, '!').replace(/[’`´]/g, "'").replace(/\s+/g, '')
  const bad = t.match(/[^A-Z01·+⊕!'()]/); if (bad) return { err: `"${bad[0]}" is not understood here.` }; if (!t) return { err: 'Type an expression.' }
  const vars = [...new Set(t.match(/[A-Z]/g) || [])].sort(); if (vars.length > 6) return { err: 'Up to 6 letters, please.' }; if (!vars.length) return { err: 'Use at least one letter, such as A.' }
  let i = 0; const need = () => { throw i < t.length ? `Something is missing before "${t[i]}".` : 'Something is missing at the end.' }
  const or = () => { let a = xor(); while (t[i] === '+') { i++; const l = a, r = xor(); a = v => l(v) || r(v) } return a }, xor = () => { let a = and(); while (t[i] === '⊕') { i++; const l = a, r = and(); a = v => l(v) !== r(v) } return a }
  const and = () => { let a = un(); while (t[i] === '·' || (t[i] && /[A-Z01!(]/.test(t[i]))) { if (t[i] === '·') i++; const l = a, r = un(); a = v => l(v) && r(v) } return a }
  const un = () => { let a; if (t[i] === '!') { i++; const x = un(); return v => !x(v) } if (t[i] === '(') { i++; a = or(); if (t[i] !== ')') throw 'A closing bracket is missing.'; i++ } else if (/[A-Z]/.test(t[i] || '')) { const c = t[i++]; a = v => v[c] } else if (/[01]/.test(t[i] || '')) { const c = t[i++] === '1'; a = () => c } else need(); while (t[i] === "'") { i++; const x = a; a = v => !x(v) } return a }
  try { const f = or(); if (i < t.length) need(); return { vars, f } } catch (e) { if (typeof e === 'string') return { err: e }; throw e }
}
const table = (vars, f) => [...Array(2 ** vars.length).keys()].map(m => +!!f(Object.fromEntries(vars.map((c, i) => [c, !!(m >> (vars.length - 1 - i) & 1)]))))

// Smallest sum of products (Quine-McCluskey, then the cheapest cover). ones and dont are lists of row numbers.
function primes(n, on) { let cur = new Map(on.map(m => [m + ',0', [m, 0]])), out = []; while (cur.size) { const next = new Map(), used = new Set(), a = [...cur.values()]; for (const x of a) for (const y of a) { const d = x[0] ^ y[0]; if (x[1] === y[1] && x[0] < y[0] && !(d & (d - 1))) { used.add(x + ''); used.add(y + ''); next.set([x[0] & y[0], x[1] | d] + '', [x[0] & y[0], x[1] | d]) } } out.push(...a.filter(x => !used.has(x + ''))); cur = next } return out }
function cover(n, ones, dont = []) {
  if (!ones.length) return []; const P = primes(n, [...ones, ...dont]), hits = ([v, m], x) => (x & ~m) === v, lits = p => n - [...p[1].toString(2)].filter(c => c === '1').length
  let best = null, bc = Infinity; const go = (left, pick, cost) => { if (cost >= bc) return; if (!left.length) { best = pick; bc = cost; return } const r = left.map(x => P.filter(p => hits(p, x))).sort((a, b) => a.length - b.length)[0]; for (const p of r) go(left.filter(x => !hits(p, x)), [...pick, p], cost + 100 + lits(p)) }; go(ones, [], 0); return best
}
const term = (vars, [v, m], sum) => { const n = vars.length, a = vars.map((c, i) => { const b = n - 1 - i; return m >> b & 1 ? '' : c + ((v >> b & 1) ^ (sum ? 1 : 0) ? '' : "'") }).filter(Boolean); return a.length ? sum ? (a.length > 1 ? `(${a.join(' + ')})` : a[0]) : a.join('') : '1' }
function simplify(vars, ones, dont = []) {
  const n = vars.length, all = [...Array(2 ** n).keys()], zeros = all.filter(x => !ones.includes(x) && !dont.includes(x)); if (!ones.length) return { sop: '0', pos: '0', groups: [] }; if (!zeros.length) return { sop: '1', pos: '1', groups: [[0, 2 ** n - 1]] }
  const g = cover(n, ones, dont); return { sop: g.map(p => term(vars, p)).join(' + '), pos: cover(n, zeros, dont).map(p => term(vars, p, 1)).join(' · '), groups: g }
}
const FF = { D: [['D'], (q, i) => i.D, 'Q⁺ = D'], T: [['T'], (q, i) => q ^ i.T, 'Q⁺ = T ⊕ Q'], JK: [['J', 'K'], (q, i) => (i.J & !q) | (!i.K & q), "Q⁺ = JQ' + K'Q"], SR: [['S', 'R'], (q, i) => i.S && i.R ? null : i.S | (!i.R & q), "Q⁺ = S + R'Q"] }
function addBits(a, b, n) { let c = 0, s = '', cs = '0'; for (let i = n - 1; i >= 0; i--) { const t = +a[i] + +b[i] + c; s = t % 2 + s; c = t >> 1; cs = c + cs } return { s, c, cs } }
const gray = b => [...b].map((c, i) => i ? +c ^ +b[i - 1] : +c).join(''), ungray = g => { let p = 0; return [...g].map(c => p ^= +c).join('') }
// Hamming code, positions counted from 1 on the left, parity at 1, 2, 4, 8
const isP = x => !(x & (x - 1))
function hamEncode(d) { const w = []; let i = 0; for (let p = 1; i < d.length; p++) w[p] = isP(p) ? 0 : +d[i++]; let s = 0; w.forEach((b, p) => { if (b) s ^= p }); for (let p = 1; p < w.length; p *= 2) w[p] = s & p ? 1 : 0; return w.slice(1).join('') }
function hamCheck(c) { let s = 0;[...c].forEach((b, i) => { if (b === '1') s ^= i + 1 }); const ok = s <= c.length, f = [...c]; if (s && ok) f[s - 1] = f[s - 1] === '1' ? '0' : '1'; return { bad: s, ok, fixed: f.join(''), data: f.filter((_, i) => !isP(i + 1)).join('') } }
const float32 = x => { const d = new DataView(new ArrayBuffer(4)); d.setFloat32(0, x); return d.getUint32(0) }, unfloat = h => { const d = new DataView(new ArrayBuffer(4)); d.setUint32(0, h); return d.getFloat32(0) }
const SEG = [0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f, 0x77, 0x7c, 0x39, 0x5e, 0x79, 0x71] // bit 0 = segment a
if (typeof module !== 'undefined') module.exports = { parseNum, signed, binOf, group4, GATES, parseBool, table, simplify, cover, FF, addBits, gray, ungray, hamEncode, hamCheck, float32, unfloat, SEG }
