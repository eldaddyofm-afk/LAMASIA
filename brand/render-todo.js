// Regenera los PDF e imágenes de marca a partir de sus HTML: node brand/lanzamiento/render.js && node brand/render-todo.js && python3 brand/unir-pdf.py
const { chromium } = require('playwright');
const B = __dirname, L = B + '/lanzamiento', P = process.env.PARTS || require('node:os').tmpdir();
const zero = { top: 0, right: 0, bottom: 0, left: 0 };
(async () => {
  const b = await chromium.launch();
  const open = async (f, vp = { width: 1200, height: 1700 }, s = 2) => { const p = await b.newPage({ viewport: vp, deviceScaleFactor: s }); await p.goto('file://' + f, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); return p; };
  const whole = async (src, out) => { const p = await open(src); await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true }); await p.close(); };
  const sheets = async (src, jobs) => { const p = await open(src); for (const [ids, out, w, h] of jobs) { await p.evaluate(ids => { document.querySelectorAll('.sheet').forEach(e => { e.style.display = ids.includes(e.id) ? '' : 'none'; e.style.pageBreakAfter = 'always'; }); document.body.style.background = '#fff'; }, ids); await p.pdf({ path: out, width: w, height: h, printBackground: true, margin: zero }); } await p.close(); };
  const shot = async (src, sel, out, vp, s) => { const p = await open(src, vp, s); await p.locator(sel).first().screenshot({ path: out, omitBackground: out.endsWith('avatar.png') || out.endsWith('favicon.png') }); await p.close(); };
  const A = ['210mm', '297mm'], H = ['297mm', '210mm'];
  const tasks = [
    () => whole(B + '/kit-marca.html', B + '/kit-marca.pdf'), () => whole(B + '/en/brand-kit.html', B + '/en/brand-kit.pdf'),
    () => whole(B + '/tarjetas.html', B + '/tarjetas-visita.pdf'), () => whole(B + '/tarjetas.html?en', B + '/en/business-cards.pdf'),
    () => whole(B + '/portada-dossier.html', P + '/portada.pdf'), () => whole(B + '/en/cover-dossier.html', P + '/cover.pdf'),
    () => whole(L + '/portada-disenos.html', P + '/portada-disenos.pdf'), () => whole(L + '/costes-200.html', L + '/costes-200-tandas.pdf'),
    () => sheets(L + '/gracias.html', [[['a4-color'], P + '/g1.pdf', ...A], [['a5-x2'], P + '/g2.pdf', ...H], [['a4-ink'], P + '/g3.pdf', ...A], [['a5-x2-ink'], P + '/g4.pdf', ...H], [['dos-color', 'dos-ink'], L + '/gracias-2-por-folio.pdf', ...H]]),
    ...[['', '/instagram'], ['?en', '/en/instagram']].map(([q, d]) => async () => { const p = await open(B + '/instagram/plantillas.html' + q, { width: 1080, height: 1920 }, 1); for (let i = 1; i < 13; i++) await p.locator(i < 10 ? '#p' + i : '#s' + (i - 9)).screenshot({ path: `${B}${d}/${i < 10 ? 'post' : 'story'}-0${i < 10 ? i : i - 9}.png` }); await p.close(); }),
    () => shot(B + '/avatar.svg', 'svg', B + '/avatar.png', { width: 400, height: 400 }, 4), () => shot(B + '/favicon.svg', 'svg', B + '/favicon.png', { width: 64, height: 64 }, 8),
  ];
  // primero lo que otros documentos incrustan: tarjetas y capturas de la web
  await shot(L + '/gracias.html', '#a4-color', L + '/prev-gracias.png');
  await Promise.all([['', '', 'tarjeta-anverso', 'tarjeta-reverso'], ['?en', '/en', 'card-front', 'card-back']].map(async ([q, d, a, r]) => {
    const p = await open(B + '/tarjetas.html' + q, undefined, 4); for (const [s, n] of [['#f', a], ['#b', r]]) await p.locator(s + ' .t').nth(2).screenshot({ path: `${B}${d}/${n}.png` }); await p.close();
    for (const [n, w, h] of [['desktop', 1280, 1860], ['movil', 390, 844]]) { const w1 = await open(B + d + '/landing.html', { width: w, height: h }); await w1.screenshot({ path: `${B}${d}/landing-${n}.png` }); await w1.close(); }
  }));
  await Promise.all([0, 1, 2, 3].map(async () => { while (tasks.length) await tasks.shift()(); }));
  await b.close(); console.log('ok');
})();
