// node render-buzon.js [enlace del QR]  · por defecto abre el chat de WhatsApp con el código VECINO
const { chromium } = require('playwright');
const fs = require('node:fs'), path = require('node:path');
const QR = require(path.join(__dirname, '../../app/node_modules/qrcode'));
const D = __dirname, S = process.env.SHOTS || require('node:os').tmpdir();
const LINK = process.argv[2] || 'https://wa.me/34711290803?text=' + encodeURIComponent('Hola, quiero pedir una recogida. Código VECINO');
(async () => {
  fs.writeFileSync(D + '/qr-whatsapp.svg', await QR.toString(LINK, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#075B67', light: '#ffffff' } }));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1000, height: 1300 }, deviceScaleFactor: 3 });
  await p.goto('file://' + D + '/tarjeta-buzon.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const chk = await p.evaluate(() => { const out = [];
    for (const c of document.querySelectorAll('#single-front .card, #single-back .card')) { const r = c.getBoundingClientRect(), mm = r.width / 91;
      const box = [...c.children].filter(e => !e.matches('.seam,.offer')).concat([...c.querySelectorAll('.offer>*')]).map(e => { const g = document.createRange(); g.selectNodeContents(e); const q = e.tagName === 'IMG' ? e.getBoundingClientRect() : g.getBoundingClientRect(); return { n: e.className || e.tagName, l: (q.left - r.left) / mm, t: (q.top - r.top) / mm, r: (q.right - r.left) / mm, b: (q.bottom - r.top) / mm }; });
      for (const x of box) if (Math.min(x.l, x.t, 91 - x.r, 61 - x.b) < 6.7) out.push('margen ' + JSON.stringify(x));
      box.forEach((x, i) => box.slice(i + 1).forEach(y => { if (x.l < y.r - .1 && y.l < x.r - .1 && x.t < y.b - .1 && y.t < x.b - .1) out.push('solape ' + x.n + ' / ' + y.n); })); }
    const pg = document.querySelector('#p-intro'); if (pg.scrollHeight > pg.clientHeight) out.push('intro desborda'); return out; });
  console.log('avisos:', chk.length ? chk.join('\n') : 'ninguno');
  for (const k of ['front', 'back']) await p.locator('#single-' + k + ' .card').screenshot({ path: `${S}/buzon-${k}.png` });
  const out = async (ids, o) => { await p.evaluate(ids => document.querySelectorAll('body>div').forEach(e => { e.style.display = ids.includes(e.id) ? '' : 'none'; e.style.breakAfter = e.id === ids.at(-1) ? 'auto' : 'page'; }), ids); await p.pdf({ printBackground: true, ...o }); };
  await out(['p-intro', 'a4-front', 'a4-back'], { path: D + '/tarjeta-buzon.pdf', format: 'A4' });
  await out(['single-front', 'single-back'], { path: D + '/tarjeta-buzon-imprenta.pdf', width: '91mm', height: '61mm' });
  await b.close();
})();
