// Numbers with units, and the small circuit drawings.
const PRE = { p: 1e-12, n: 1e-9, 'µ': 1e-6, m: 1e-3, '': 1, k: 1e3, M: 1e6, G: 1e9, T: 1e12 }
// Which prefixes each unit offers. A unit not listed here has no prefixes.
const SI = { 'Ω': 'm,,k,M', F: 'p,n,µ,m,', H: 'n,µ,m,', V: 'µ,m,,k', A: 'n,µ,m,', W: 'n,µ,m,,k,M', Hz: ',k,M,G', s: 'n,µ,m,', m: 'n,µ,m,,k', J: 'µ,m,,k', C: 'p,n,µ,m,', S: 'µ,m,', 'bit/s': ',k,M,G' }
const base = u => Object.keys(SI).sort((a, b) => b.length - a.length).find(b => u === b || (u.endsWith(b) && u.length === b.length + 1 && u[0] in PRE && SI[b].split(',').includes(u[0]))) || u
const units = u => SI[base(u)] ? SI[base(u)].split(',').map(p => p + base(u)) : [u]
const mult = u => SI[base(u)] ? PRE[u.slice(0, u.length - base(u).length)] : 1
const plain = (x, d = 4) => { if (!Number.isFinite(x)) return '—'; if (x === 0) return '0'; const a = Math.abs(x); return (a >= 1e7 || a < 1e-4 ? x.toExponential(d - 1).replace(/\.?0+e/, 'e').replace(/e\+?(-?)(\d+)/, (_, s, n) => ' × 10' + [...(s + n)].map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')) : String(+x.toPrecision(a >= 1e3 ? Math.max(d, Math.floor(Math.log10(a)) + 1) : d))).replace('-', '−') }
function fmt(x, u = '') {
  if (typeof x === 'string') return x
  if (!Number.isFinite(x)) return '—'
  if (!SI[u] || x === 0) return plain(x) + (u ? (u === '%' || u === '°' ? '' : ' ') + u : '')
  const ps = SI[u].split(','), a = Math.abs(x) * (1 + 1e-9)
  let p = ps[0]; for (const q of ps) if (a >= PRE[q]) p = q
  return plain(x / PRE[p]) + ' ' + p + u
}

// Drawings: each part is 40 long, starting at x,y. 'h' goes right, 'v' goes down. Labels sit beside it.
const SHAPE = {
  r: 'M0 0l3.3-7 6.7 14 6.7-14 6.6 14 6.7-14 6.7 14 3.3-7', c: 'M0 0h17M17-10v20M23-10v20M23 0h17', l: 'M0 0h4a4 5 0 0 1 8 0a4 5 0 0 1 8 0a4 5 0 0 1 8 0a4 5 0 0 1 8 0h4',
  d: 'M0 0h12M12-9v18l16-9zM28-9v18M28 0h12', z: 'M0 0h12M12-9v18l16-9zM24-12l4 3v18l4 3M28 0h12', e: 'M0 0h12M12-9v18l16-9zM28-9v18M28 0h12M20-13l5-8M27-13l5-8', s: 'M0 0h10l18-11M30 0h10M10 0h.1', b: 'M0 0h17M17-6v12M23-12v24M23 0h17', w: 'M0 0h40'
}
function draw(w, h, src) {
  let p = '', t = ''
  const txt = (x, y, s, a = 'middle') => t += `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`
  for (const line of src.trim().split(/\s*;\s*/)) {
    const [k, ...a] = line.split(/\s+/), n = a.map(Number)
    if (k === 'P') { p += `<path d="M${n[0]} ${n[1]}${a.slice(2).reduce((s, _, i) => i % 2 ? s : s + `L${n[i + 2]} ${n[i + 3]}`, '')}"/>` }
    else if (k === 't') txt(n[0], n[1], a.slice(2).join(' '))
    else if (k === 'n') p += `<circle cx="${n[0]}" cy="${n[1]}" r="3" fill="currentColor"/>`
    else if (k === 'g') p += `<path d="M${n[0]} ${n[1]}v8m-12 0h24m-19 5h14m-9 5h4"/>`
    else if (k === 'V' || k === 'I') { p += `<circle cx="${n[0]}" cy="${n[1] + 20}" r="14"/><path d="M${n[0]} ${n[1]}v6m0 28v6${k === 'V' ? '' : 'm0-12v-16m-4 5l4-5 4 5'}"/>`; if (k === 'V') { p += `<path d="M${n[0] - 4} ${n[1] + 14}h8m-4-4v8m-4 9h8" stroke-width="1.6"/>` } txt(n[0] - 19, n[1] + 25, a.slice(2).join(' '), 'end') }
    else if (k === 'O') { p += `<path d="M${n[0]} ${n[1]}v56l50-28zM${n[0] + 6} ${n[1] + 16}h8M${n[0] + 6} ${n[1] + 40}h8m-4-4v8" stroke-width="1.8"/>` } // op-amp: minus at +16, plus at +40, output at 50,28
    else if (k === 'O+') { p += `<path d="M${n[0]} ${n[1]}v56l50-28zM${n[0] + 6} ${n[1] + 40}h8M${n[0] + 6} ${n[1] + 16}h8m-4-4v8" stroke-width="1.8"/>` }
    else if (k === 'Q') p += `<path d="M${n[0]} ${n[1]}h14m0-14v28m0-20l16-10v-8m-16 30l16 10v8m-8-9l8 1-3-7"/>`
    else if (k === 'M') p += `<path d="M${n[0]} ${n[1]}h12m0-12v24m5-28v8m0 4v8m0 4v8m0-28h13v-12m-13 24h13v24m0-12h-13m6-16l-6 4 6 4"/>`
    else if (k === 'MP') p += `<circle cx="${n[0] + 9}" cy="${n[1]}" r="3"/><path d="M${n[0]} ${n[1]}h6m6-12v24m5-28v8m0 4v8m0 4v8m0-4h13v12m-13-24h13v-24m0 12h-13m7 8l6 4-6 4"/>` // P type: source on top
    else if (k === 'X') p += `<path d="M${n[0]} ${n[1]}a6 7 0 0 1 0 14a6 7 0 0 1 0 14a6 7 0 0 1 0 14M${n[0] + 28} ${n[1]}a6 7 0 0 0 0 14a6 7 0 0 0 0 14a6 7 0 0 0 0 14M${n[0] + 11} ${n[1]}v42m6-42v42"/>`
    else if (k === 'B') { p += `<rect x="${n[0]}" y="${n[1]}" width="${n[2]}" height="${n[3]}" rx="6"/>`; txt(n[0] + n[2] / 2, n[1] + n[3] / 2 + 5, a.slice(4).join(' ')) }
    else if (k === 'a') p += `<path d="M${n[0]} ${n[1]}h${n[2]}m-7-5l7 5-7 5"/>`
    else if (SHAPE[k]) { const v = 'vu'.includes(a[2]), u = a[2] === 'u'; p += `<g transform="translate(${n[0]} ${n[1]})${v ? ` rotate(${u ? -90 : 90})` : a[2] === 'l' ? ' rotate(180)' : ''}"><path d="${SHAPE[k]}"/></g>`; const s = a.slice(3).join(' '); if (s) v ? txt(n[0] + (k === 'e' ? 28 : 15), n[1] + (u ? -15 : 25), s, 'start') : txt(n[0] + 20, n[1] - 13 - (k === 'e' ? 10 : 0), s) }
    else throw Error('drawing: ' + line)
  }
  return `<svg class="cir" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.15)}px" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${p}<g fill="currentColor" stroke="none">${t}</g></svg>`
}

// Resistor bands
const COL = { black: '#1b1b1b', brown: '#7a4320', red: '#c8281e', orange: '#ee7a1b', yellow: '#f2c81d', green: '#2c8a45', blue: '#2459b5', violet: '#7b3fa0', grey: '#8b8f92', white: '#fafaf8', gold: '#a67c1e', silver: '#b9bec2' }, CN = Object.keys(COL)
const TOL = { brown: 1, red: 2, green: .5, blue: .25, violet: .1, gold: 5, silver: 10 }, TC = { brown: 100, red: 50, orange: 15, yellow: 25, blue: 10, violet: 5 }
const bandValue = b => { const nd = b.length === 4 ? 2 : 3, e = CN.indexOf(b[nd]); return +(b.slice(0, nd).reduce((s, c) => s * 10 + CN.indexOf(c), 0) * (e > 9 ? 10 ** (9 - e) : 10 ** e)).toPrecision(6) }
function valueBands(r, n, tol, tc) { // null when that many bands cannot show the value exactly enough
  const nd = n === 4 ? 2 : 3; if (!(r > 0)) return null
  let e = Math.floor(Math.log10(r) + 1e-9) - nd + 1, m = Math.round(r / 10 ** e); if (m >= 10 ** nd) { m /= 10; e++ }
  if (e < -2 || e > 9) return null
  const b = [...String(m)].map(d => CN[d]); b.push(e < 0 ? CN[9 - e] : CN[e]); b.push(CN.find(c => TOL[c] === tol)); if (n === 6) b.push(CN.find(c => TC[c] === tc)); return b
}
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82], E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91], E96 = [...Array(96).keys()].map(i => Math.round(100 * 10 ** (i / 96)) / 10)
const series = (E, r) => { const d = 10 ** Math.floor(Math.log10(r) + 1e-12), all = [...E.map(x => x / 100 * d), ...E.map(x => x / 10 * d), ...E.map(x => x * d)].map(x => +x.toPrecision(6)); return { down: Math.max(...all.filter(x => x <= r * (1 + 1e-9))), up: Math.min(...all.filter(x => x >= r * (1 - 1e-9))) } }
const nearest = (E, r) => { const { down, up } = series(E, r); return r - down <= up - r ? down : up }
function smd(s) {
  s = s.trim().toUpperCase(); let m
  if (/^0+$/.test(s)) return [0, 'A zero ohm link, used like a wire']
  if (/^\d*[RKM]\d*$/.test(s) && /\d/.test(s)) { const l = s.match(/[RKM]/)[0]; return [parseFloat(s.replace(l, '.')) * { R: 1, K: 1e3, M: 1e6 }[l], `${l} marks the decimal point`] }
  if (m = s.match(/^(\d{2})([ZYRXSABHCDEF])$/)) { const i = +m[1]; if (i < 1 || i > 96) return null; return [+(E96[i - 1] * 10 * { Z: .001, Y: .01, R: .01, X: .1, S: .1, A: 1, B: 10, H: 10, C: 100, D: 1e3, E: 1e4, F: 1e5 }[m[2]]).toPrecision(6), `EIA-96 code, used on 1% parts`] }
  if (m = s.match(/^(\d{2,3})(\d)$/)) return [m[1] * 10 ** m[2], `${m[1]}, then ${m[2]} zero${m[2] === '1' ? '' : 's'}`]
  return null
}
const CTOL = { B: '±0.1 pF', C: '±0.25 pF', D: '±0.5 pF', F: 1, G: 2, J: 5, K: 10, M: 20, Z: '−20% to +80%' }
function capCode(s) { // farads, explanation, tolerance letter
  const m = s.trim().toUpperCase().match(/^(?:(\d{2})(\d)|(\d{1,2})|(\d*)R(\d+))([BCDFGJKMZ])?$/); if (!m) return null
  if (m[1]) { const e = +m[2]; if (e === 7) return null; const pf = m[1] * (e === 8 ? .01 : e === 9 ? .1 : 10 ** e); return [pf * 1e-12, e > 7 ? `${m[1]} × ${e === 8 ? '0.01' : '0.1'} pF` : `${m[1]}, then ${e} zero${e === 1 ? '' : 's'}, in pF`, m[6]] }
  return [(m[3] ? +m[3] : parseFloat(m[4] + '.' + m[5])) * 1e-12, m[3] ? 'The number is already in pF' : 'R marks the decimal point', m[6]]
}
if (typeof module !== 'undefined') module.exports = { fmt, plain, units, mult, base, draw, bandValue, valueBands, series, nearest, smd, capCode, E12, E24, E96, CN }
