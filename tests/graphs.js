// node tests/graphs.js   Reads the finished drawings back into numbers, using only the printed axis labels, and compares them with textbook facts.
const fs = require('fs'), vm = require('vm'), assert = require('assert'), ctx = { module: undefined, console }; vm.createContext(ctx)
vm.runInContext(['core', 'calc', 'graphs'].map(f => fs.readFileSync(__dirname + `/../src/${f}.js`, 'utf8')).join('\n') + '\n;this.X={TOOLS,mult,GRAPHS,graphSvg,PRE,fmt}', ctx); const { TOOLS, mult, GRAPHS, graphSvg, PRE, fmt } = ctx.X, bad = new Set(), log = Math.log10
const defs = (t, o = {}) => Object.fromEntries(t.inputs.map(i => { const x = i.k in o ? o[i.k] : i.def; return [i.k, i.choices ? +x : i.list ? String(x).split(/[\s,]+/).map(Number) : x === '' ? NaN : i.k in o ? x : +x * mult(i.unit)] }))
const val = s => { s = s.replace(/−/g, '-'); const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹'; s = s.replace(/^(-?)10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, '$11 × 10$2').replace(/ × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/, (_, p) => 'e' + [...p].map(c => c === '⁻' ? '-' : sup.indexOf(c)).join('')); const m = s.match(/^(-?[\d.]+(?:e-?\d+)?) ?([pnµmkMGT]?)$/); return m ? m[1] * PRE[m[2]] : NaN }
function read(g, name) { // the drawing -> axis scales from the labels, then real numbers for every point
  const svg = graphSvg(g); if (!svg) return null; if (/NaN|undefined|Infinity|—/.test(svg)) bad.add(name + ': bad text ' + svg.match(/.{30}(NaN|undefined|Infinity|—).{10}/)?.[0])
  const lab = (c, k) => [...svg.matchAll(new RegExp(`<text x="([-\\d.]+)" y="([-\\d.]+)" text-anchor="\\w+" class="${c}">([^<]*)`, 'g'))].map(m => [+m[k], m[3]])
  const an = [...svg.matchAll(/class="an">([^<]*)/g)].map(m => m[1]), scale = (l, isLog, u, title, off, w) => {
    if (l.length < 2) { bad.add(`${name}: only ${l.length} label on ${w}`); return null } if (new Set(l.map(x => x[1])).size < l.length) bad.add(`${name}: the same label twice on ${w}: ${l.map(x => x[1])}`)
    const pre = !isLog && u && title.match(/\(([^()]*)\)$/)?.[1], k = pre && pre !== u ? PRE[pre.slice(0, -u.length)] : 1, v = l.map(x => val(x[1]) * k).map(x => isLog ? log(x) : x), n = l.length - 1, m = (v[n] - v[0]) / (l[n][0] - l[0][0]), f = p => v[0] + (p + off - l[0][0]) * m
    l.forEach((x, i) => { if (!(Math.abs(f(x[0] - off) - v[i]) <= Math.abs(m) * .35)) bad.add(`${name}: ${w} label ${x[1]} is in the wrong place`) }); return { f, m: Math.abs(m) } }
  const X = lab('ax', 1), Y = lab('ay', 2), sx = scale(X, g.log, g.xu, an[1], 0, 'x'), sy = scale(Y, g.ylog, g.yu, an[0], 4, 'y'); if (!sx || !sy) return null
  for (const [l, u, isLog] of [[X, g.xu, g.log], [Y, g.yu, g.ylog]]) if (u === 'm' && isLog && l.some(x => /m$/.test(x[1]))) bad.add(name + ': milli looks like metres')
  for (let i = 1; i < X.length; i++) if (X[i][0] - X[i - 1][0] < (X[i][1].length + X[i - 1][1].length) * 3.1 + 3) bad.add(`${name}: x labels touch: ${X[i - 1][1]} ${X[i][1]}`)
  for (const [x, s] of X) if (x + s.length * 3 > 322) bad.add(name + ': x label leaves the picture ' + s); for (const s of an) if (s.length * 5.9 > 312) bad.add(name + ': long axis name ' + s)
  const pt = (x, y) => [sx.f(+x), sy.f(+y)], cv = [...svg.matchAll(/class="cv" d="([^"]*)"/g)].reverse().map(m => [...m[1].matchAll(/([ML])([-\d.]+) ([-\d.]+)/g)].map(q => [...pt(q[2], q[3]), q[1]])), pts = [...svg.matchAll(/class="pt" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => pt(m[1], m[2])), now = [...svg.matchAll(/class="now" cx="([-\d.]+)" cy="([-\d.]+)"/g)].map(m => pt(m[1], m[2]))
  return { svg, sx, sy, cv, pts, now, g, name }
}
let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647
let graphs = 0, points = 0, worst = 0, loose = []
for (const t of TOOLS) for (const c of (t.inputs.find(i => i.choices)?.choices || [0]).keys()) {
  const k = t.inputs.find(i => i.choices), v0 = defs(t, k ? { [k.k]: c } : {}); for (let turn = 0; turn < 9; turn++) { const first = !turn, v = { ...v0 }; if (turn) for (const i of t.inputs) if (!i.choices && !i.list && Number.isFinite(v[i.k])) { const w = i.unit === '%' || i.unit === '°' || +i.def <= 1 || Number.isInteger(+i.def) && +i.def < 65 ? [.5, 1, 1.5] : [.013, .1, .37, 1, 2.6, 10, 47]; v[i.k] *= w[Math.floor(rnd() * w.length)]; if (Number.isInteger(+i.def) && +i.def < 65 && !i.unit) v[i.k] = Math.max(1, Math.round(v[i.k])) }
  const rows = t.fn(v); if (!rows.length || !first && !Number.isFinite(typeof rows[0][1] === 'number' ? rows[0][1] : 1)) continue; let list = []; try { list = GRAPHS(t, v) } catch (e) { bad.add(`${t.id}/${c}: ${e.message}`); continue } if (first && !list.length) bad.add(`${t.id}/${c}: no graph`)
  list.forEach((g, gi) => {
    const name = `${t.id}/${c} "${g.t}"`, r = read(g, name); if (!r) { if (first) bad.add(name + ': not drawn'); return } graphs++
        // every drawn line, also between its corners, against the formula
    const fs = g.c.filter(x => typeof x[1] === 'function' || (!x[1].stem && !x[1].dots)); fs.forEach(([, f], i) => { if (typeof f !== 'function') return; const p = r.cv[i], cx = u => g.log ? 10 ** u : u, cy = y => g.ylog ? log(y) : y; let off = 0, tot = 0
      for (let j = 1; j < p.length; j++) { if (p[j][2] === 'M' || p[j][0] - p[j - 1][0] < 2 * r.sx.m) continue; const lo = r.sy.f(172), hi = r.sy.f(24); for (const q of [.31, .5, .77]) { const u = p[j - 1][0] + (p[j][0] - p[j - 1][0]) * q, y = p[j - 1][1] + (p[j][1] - p[j - 1][1]) * q, w = cy(f(cx(u))); if (!Number.isFinite(w) || w < lo || w > hi) continue; const slope = Math.abs(p[j][1] - p[j - 1][1]) / r.sy.m / ((p[j][0] - p[j - 1][0]) / r.sx.m); const d = Math.abs(w - y) / r.sy.m / Math.hypot(1, slope); tot++; points++; if (d > .4) off++; else worst = Math.max(worst, d) } }
      if (off > tot * (g.join ? .02 : 0)) bad.add(`${name}: line ${i} (${first ? 'start' : JSON.stringify(v)}) is off at ${off} of ${tot} places`) })
    // the dot must be one of the answers printed above
    if (!first) return; if (g.at === g.at && g.at !== undefined && !r.now.length) loose.push(name + ' no dot'); r.now.forEach((n, i) => { const y = g.ylog ? 10 ** n[1] : n[1], tol = r.sy.m * (g.ylog ? 2.4 * y : 1) * .6; if (!rows.some(x => { const z = typeof x[1] === 'number' ? x[1] : val(String(x[1]).replace(/ (ps|τ|ms|µs)$/, '')); return Math.abs(z - y) <= tol + Math.abs(y) * .002 })) loose.push(`${name} dot ${y.toPrecision(4)}`) })
  }) }
}
// facts from textbooks, read off the finished drawing
let facts = 0; const at = (id, o, n, line, x) => { const t = TOOLS.find(t => t.id === id), g = GRAPHS(t, defs(t, o))[n], r = read(g, id), p = r.cv[line], u = g.log ? log(x) : x, j = p.findIndex((q, i) => i && q[0] >= u - r.sx.m * .02 && p[i - 1][0] <= u + r.sx.m * .02), a = p[j - 1], b = p[j], y = b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); return [g.ylog ? 10 ** y : y, r.sy.m * (g.ylog ? 2.4 * 10 ** y : 1)] }
const fact = (id, o, n, line, x, want, px = 1) => { const [y, m] = at(id, o, n, line, x); facts++; if (!(Math.abs(y - want) <= px * m)) bad.add(`FACT ${id} graph ${n} at ${x}: drawn ${y}, should be ${want}`) }
const O = { V: 10, R: 100, I: '', P: '' }; fact('ohm', O, 0, 0, .1, 10); fact('ohm', O, 0, 0, .05, 5); fact('ohm', O, 1, 0, .05, .25); fact('ohm', O, 1, 0, .1, 1); fact('ohm', O, 1, 0, .2, 4); fact('ohm', O, 2, 0, 5, .25); fact('ohm', O, 2, 0, 20, 4)
const RC = { V: 5, R: 1000, C: 1e-6 }; fact('rc', RC, 0, 0, .001, 3.1606); fact('rc', RC, 0, 1, .001, 1.8394); fact('rc', RC, 0, 0, .003, 4.7511); fact('div', { V: 9, A: 1000, B: 2000, L: '' }, 0, 0, 9, 6)
const F = { m: 0, R: 1591.549, C: 1e-7, f: 1000 }; fact('filt1', F, 0, 0, 1000, -3.0103); fact('filt1', F, 0, 0, 1e4, -20.043); fact('filt1', F, 1, 0, 1000, -45); fact('filt1', { ...F, m: 1 }, 0, 0, 100, -20.043)
fact('sk', { m: 0, f: 1000 }, 0, 0, 1000, -3.0103); fact('sk', { m: 0, f: 1000 }, 0, 0, 1e5, -80); fact('sk', { m: 0, f: 1000 }, 1, 0, 1000, -90)
fact('ber', { m: 0, E: 9.6 }, 0, 0, 0, .0786); fact('ber', { m: 0, E: 9.6 }, 0, 0, 9.588, 1e-5, 2); fact('ber', { m: 2, E: 5 }, 0, 0, 10, 2.27e-5, 2)
fact('second', { z: .5, w: 10 }, 0, 0, .36276, 1.16303); fact('second', { z: 0, w: 10 }, 0, 0, .314159, 2); fact('mosid', { G: 3, D: 5, t: 1, k: 2, l: 0 }, 0, 0, 2, .004); fact('mosid', { G: 3, D: 5, t: 1, k: 2, l: 0 }, 0, 0, 1, .003); fact('mosid', { G: 3, D: 5, t: 1, k: 2, l: .1 }, 0, 0, 1.9999, .0048); fact('mosid', { G: 3, D: 5, t: 1, k: 2, l: .1 }, 0, 0, 2.0001, .0048)
fact('scr', { m: 0, V: 230, a: 0 }, 1, 0, 90, 51.77); fact('scr', { m: 1, V: 230, a: 0 }, 1, 0, 60, 103.5); fact('dipole', { f: 433e6 }, 1, 0, 90, 100); fact('dipole', { f: 433e6 }, 1, 0, 50.96, 70.71); fact('snell', { a: 1, b: 1.5, t: 30 }, 1, 1, 56.31, 0); fact('snell', { a: 1, b: 1.5, t: 30 }, 1, 0, .001, 4); fact('entropy', {}, 1, 0, .11, .4999); fact('array', { N: 8, d: .5, s: 0 }, 0, 0, 0, 0); fact('array', { N: 8, d: .5, s: 0 }, 0, 0, 6.4, -3.01, 2)
fact('erlang', { A: 10, C: 15 }, 0, 0, 10, 3.65); fact('butter', { p: 1000, s: 2000, A: 3.0103, S: 40 }, 0, 0, 1000, -3.0103); fact('butter', { p: 1000, s: 2000, A: 3.0103, S: 40 }, 0, 0, 2000, -42.14); fact('osc', { m: 0, R: 1591.549, C: 1e-7 }, 0, 0, 1000, 33.333); fact('osc', { m: 1, R: 649.747, C: 1e-7 }, 0, 0, 1000, 3.448); fact('guide', {}, 1, 0, 6.557e9 * Math.SQRT2, 2.99792 * Math.SQRT2)
module.exports = { read, TOOLS, GRAPHS, defs, bad }
if (process.argv[2] === 'loose') console.log(loose.join('\n'))
console.log(`${graphs} graphs, ${facts} textbook facts, ${points} places checked, worst ${worst.toFixed(2)} px`); if (bad.size) { console.log([...bad].slice(0, 70).join('\n')); process.exitCode = 1 }
