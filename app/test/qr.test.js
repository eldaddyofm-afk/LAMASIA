const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

process.env.COSTACLEAN_DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'cc-qr-'));
process.env.PUBLIC_URL = 'https://costaclean.es';
process.env.ADMIN_KEY = 'secreta';
const app = require('../server/index');
const { cleanTarget } = require('../server/qr');

let server, base;
test.before(async () => { server = app.listen(0); await new Promise((r) => server.once('listening', r)); base = `http://127.0.0.1:${server.address().port}`; });
test.after(() => server.close());

const put = (code, body, key = 'secreta') => fetch(`${base}/api/qr/${code}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Admin-Key': key }, body: JSON.stringify(body) });

test('destinos válidos e inválidos', () => {
  assert.equal(cleanTarget('/landing?origen=buzon'), '/landing?origen=buzon');
  assert.equal(cleanTarget('https://wa.me/34711290803'), 'https://wa.me/34711290803');
  for (const bad of ['javascript:alert(1)', '//evil.com', '/\\evil.com', 'ftp://x', '', null]) assert.equal(cleanTarget(bad), null, String(bad));
});

test('el QR de la tarjeta de buzones existe y redirige con 302 sin caché', async () => {
  const list = await (await fetch(`${base}/api/qr`)).json();
  const buzon = list.codes.find((q) => q.code === 'buzon');
  assert.equal(buzon.url, 'https://costaclean.es/q/buzon');
  const r = await fetch(`${base}/q/buzon`, { redirect: 'manual' });
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), '/landing?origen=buzon');
  assert.equal(r.headers.get('cache-control'), 'no-store');
});

test('cambiar el destino necesita la clave y se aplica al momento; cuenta escaneos', async () => {
  assert.equal((await put('buzon', { target: 'https://instagram.com/costaclean.malaga' }, 'mala')).status, 401);
  assert.equal((await put('buzon', { target: 'javascript:alert(1)' })).status, 400);
  const ok = await put('buzon', { target: 'https://instagram.com/costaclean.malaga' });
  assert.equal(ok.status, 200);
  const r = await fetch(`${base}/q/BUZON`, { redirect: 'manual' });
  assert.equal(r.headers.get('location'), 'https://instagram.com/costaclean.malaga');
  const q = (await (await fetch(`${base}/api/qr`)).json()).codes.find((c) => c.code === 'buzon');
  assert.ok(q.scans >= 2);
});

test('un código desconocido va a la landing y el SVG codifica la dirección corta', async () => {
  const r = await fetch(`${base}/q/no-existe`, { redirect: 'manual' });
  assert.equal(r.headers.get('location'), '/landing');
  const svg = await (await fetch(`${base}/api/qr/buzon.svg`)).text();
  assert.match(svg, /^<svg/);
  const c = await fetch(`${base}/api/qr`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Key': 'secreta' }, body: JSON.stringify({ code: 'cartel-teatinos', name: 'Cartel', target: '/pedido' }) });
  assert.equal(c.status, 201);
});
