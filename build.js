// node build.js  ->  dist/electronics.html, one file that works offline
const fs = require('fs'), r = f => fs.readFileSync(__dirname + '/src/' + f, 'utf8'), font = w => `@font-face{font-family:Barlow;font-weight:${w};src:url(data:font/woff;base64,${fs.readFileSync(__dirname + `/src/barlow-${w}.woff`).toString('base64')})}`
fs.mkdirSync(__dirname + '/dist', { recursive: true })
const js = ['core', 'calc', 'graphs', 'digital', 'boards', 'ref', 'ui'].map(f => r(f + '.js').replace(/^if \(typeof module.*$/m, '')).join('\n')
if (/<\/script/i.test(js)) throw Error('script end inside the code')
fs.writeFileSync(__dirname + '/dist/electronics.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#080d0b"><meta name="format-detection" content="telephone=no"><title>Electronics app</title>
<style>${font(500)}${font(600)}${r('style.css')}</style></head>
<body><div id="app"><main id="view"></main><div id="mini" class="glass" aria-hidden="true"></div><nav id="tabs" class="glass" aria-label="Pages"></nav><div id="shade"></div><section id="sheet" class="glass" role="dialog" aria-label="Details"><div class="shi"></div></section><div id="toast" class="glass" role="status"></div></div>
<script>${js}</script></body></html>`); fs.mkdirSync(__dirname + '/docs', { recursive: true }); fs.copyFileSync(__dirname + '/dist/electronics.html', __dirname + '/docs/index.html') // the live demo
console.log('built', Math.round(fs.statSync(__dirname + '/dist/electronics.html').size / 1024) + ' KB')
