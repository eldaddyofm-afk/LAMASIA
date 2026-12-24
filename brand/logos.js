// Exporta cada logo SVG a PNG con fondo transparente, sin recortes: node brand/logos.js
const { chromium } = require('playwright'), fs = require('node:fs');
(async () => { const b = await chromium.launch();
  for (const d of [__dirname, __dirname + '/en']) for (const f of fs.readdirSync(d).filter(f => /^logo-.*\.svg$/.test(f))) {
    const s = fs.readFileSync(d + '/' + f, 'utf8'), [, , w, h] = s.match(/viewBox="([\d.\s-]+)"/)[1].split(/\s+/).map(Number), W = f.includes('horizontal') ? 2400 : 1200, H = Math.round(W * h / w);
    const p = await b.newPage({ viewport: { width: W, height: H } }); await p.setContent(`<body style="margin:0"><img style="display:block;width:${W}px;height:${H}px" src="data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}">`);
    await p.locator('img').evaluate(i => i.decode()); await p.screenshot({ path: d + '/' + f.replace('.svg', '.png'), omitBackground: true }); await p.close(); }
  await b.close(); })();
