// Regenera los PDF e imágenes de marca a partir de sus HTML: node brand/render-todo.js && python3 brand/unir-pdf.py
const { chromium } = require('playwright');
const B = __dirname, L = B + '/lanzamiento', P = process.env.PARTS || require('node:os').tmpdir();
const zero = { top: 0, right: 0, bottom: 0, left: 0 };
(async () => {
  const b = await chromium.launch();
  const open = async (f, vp = { width: 1200, height: 1700 }, s = 2) => { const p = await b.newPage({ viewport: vp, deviceScaleFactor: s }); await p.goto('file://' + f, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); return p; };
  const whole = async (src, out) => { const p = await open(src); await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true }); await p.close(); };
  const sheets = async (src, jobs) => { const p = await open(src); for (const [ids, out, w, h] of jobs) { await p.evaluate(ids => { document.querySelectorAll('.sheet').forEach(e => { e.style.display = ids.includes(e.id) ? '' : 'none'; e.style.pageBreakAfter = 'always'; }); document.body.style.background = '#fff'; }, ids); await p.pdf({ path: out, width: w, height: h, printBackground: true, margin: zero }); } await p.close(); };
  const shot = async (src, sel, out, vp, s) => { const p = await open(src, vp, s); await p.locator(sel).first().screenshot({ path: out }); await p.close(); };
  const A = ['210mm', '297mm'], H = ['297mm', '210mm'];
  const tasks = [
    () => whole(B + '/kit-marca.html', B + '/kit-marca.pdf'), () => whole(B + '/en/brand-kit.html', B + '/en/brand-kit.pdf'),
    () => whole(B + '/tarjetas.html', B + '/tarjetas-visita.pdf'), () => whole(B + '/en/business-cards.html', B + '/en/business-cards.pdf'),
    () => whole(B + '/portada-dossier.html', P + '/portada.pdf'), () => whole(B + '/en/cover-dossier.html', P + '/cover.pdf'),
    () => whole(L + '/portada-disenos.html', P + '/portada-disenos.pdf'), () => whole(L + '/costes-200.html', L + '/costes-200-tandas.pdf'),
    () => sheets(L + '/gracias.html', [[['a4-color'], P + '/g1.pdf', ...A], [['a5-x2'], P + '/g2.pdf', ...H], [['a4-ink'], P + '/g3.pdf', ...A], [['a5-x2-ink'], P + '/g4.pdf', ...H], [['dos-color', 'dos-ink'], L + '/gracias-2-por-folio.pdf', ...H]]),
    () => shot(B + '/instagram/plantillas.html', '#s1', B + '/instagram/story-01.png', { width: 1080, height: 1920 }, 1),
    () => shot(B + '/en/instagram/templates.html', '#s1', B + '/en/instagram/story-01.png', { width: 1080, height: 1920 }, 1),
  ];
  await Promise.all([0, 1, 2, 3].map(async () => { while (tasks.length) await tasks.shift()(); }));
  await b.close(); console.log('ok');
})();
