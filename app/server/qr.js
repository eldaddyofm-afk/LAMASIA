// QR editables: el QR impreso lleva siempre a /q/<codigo> y desde el panel se cambia a dónde redirige.
// Así se puede cambiar el destino (landing, pedido, WhatsApp, una oferta...) sin reimprimir nada,
// y cada escaneo queda contado para saber qué impreso funciona.
const QRCode = require('qrcode');

const CODE_RE = /^[a-z0-9-]{2,32}$/;
const SEED = [
  ['buzon', 'Tarjeta para buzones', '/landing?origen=buzon'],
  ['flyer', 'Flyer A5 buzoneo', '/landing?origen=flyer'],
  ['pegatina', 'Pegatina de la bolsa', '/pedido?origen=pegatina'],
  ['gracias', 'Hoja de gracias', '/pedido?origen=gracias'],
];

// Destino válido: una dirección web http(s) o una ruta de la propia web ("/landing").
function cleanTarget(t) {
  if (typeof t !== 'string') return null;
  t = t.trim();
  if (!t || t.length > 2000) return null;
  if (t.startsWith('/')) return t.startsWith('//') || t.startsWith('/\\') ? null : t;
  try {
    const u = new URL(t);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null;
  } catch { return null; }
}

function setupQr(app, db, opts = {}) {
  // Sin PUBLIC_URL se usa la dirección desde la que se abre la app: nunca un dominio que no sea vuestro.
  const fixedUrl = (opts.publicUrl || process.env.PUBLIC_URL || '').replace(/\/+$/, '');
  const baseUrl = (req) => fixedUrl || `${req.protocol}://${req.get('host')}`;
  const adminKey = opts.adminKey ?? process.env.ADMIN_KEY ?? '';

  db.exec(`
    CREATE TABLE IF NOT EXISTS qr_codes (
      code TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      target TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS qr_scans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL,
      at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS qr_scans_code ON qr_scans(code, at);
  `);
  const ins = db.prepare('INSERT OR IGNORE INTO qr_codes (code, name, target) VALUES (?, ?, ?)');
  for (const s of SEED) ins.run(...s);

  const shortUrl = (req, code) => `${baseUrl(req)}/q/${code}`;
  const LIST = `
    SELECT q.*,
      (SELECT COUNT(*) FROM qr_scans s WHERE s.code = q.code) AS scans,
      (SELECT COUNT(*) FROM qr_scans s WHERE s.code = q.code AND s.at >= datetime('now', '-7 days')) AS scans_7d,
      (SELECT MAX(at) FROM qr_scans s WHERE s.code = q.code) AS last_scan
    FROM qr_codes q`;
  const withUrl = (req, r) => r && { ...r, url: shortUrl(req, r.code) };

  // Cambiar destinos solo con la clave de administración, si está configurada (ADMIN_KEY).
  const guard = (req, res, next) => {
    if (!adminKey || req.get('x-admin-key') === adminKey) return next();
    res.status(401).json({ error: 'Falta la clave de administración' });
  };

  // La redirección: 302 y sin caché, para que el cambio de destino se note al momento.
  app.get('/q/:code', (req, res) => {
    const code = String(req.params.code).toLowerCase();
    const q = db.prepare('SELECT target FROM qr_codes WHERE code = ?').get(code);
    res.set('Cache-Control', 'no-store');
    if (!q) return res.redirect(302, '/landing');
    db.prepare('INSERT INTO qr_scans (code) VALUES (?)').run(code);
    res.redirect(302, q.target);
  });

  app.get('/api/qr', (req, res) => {
    res.json({ publicUrl: baseUrl(req), fixed: !!fixedUrl, protected: !!adminKey, codes: db.prepare(LIST + ' ORDER BY q.created_at, q.code').all().map((r) => withUrl(req, r)) });
  });

  app.post('/api/qr', guard, (req, res) => {
    const code = String(req.body?.code || '').trim().toLowerCase();
    const name = String(req.body?.name || '').trim() || code;
    const target = cleanTarget(req.body?.target);
    if (!CODE_RE.test(code)) return res.status(400).json({ error: 'El código usa de 2 a 32 letras minúsculas, números o guiones' });
    if (!target) return res.status(400).json({ error: 'El destino tiene que ser una web (https://…) o una ruta como /landing' });
    if (db.prepare('SELECT 1 FROM qr_codes WHERE code = ?').get(code)) return res.status(409).json({ error: 'Ese código ya existe' });
    db.prepare('INSERT INTO qr_codes (code, name, target) VALUES (?, ?, ?)').run(code, name.slice(0, 80), target);
    res.status(201).json(withUrl(req, db.prepare(LIST + ' WHERE q.code = ?').get(code)));
  });

  app.put('/api/qr/:code', guard, (req, res) => {
    const code = String(req.params.code).toLowerCase();
    const cur = db.prepare('SELECT * FROM qr_codes WHERE code = ?').get(code);
    if (!cur) return res.status(404).json({ error: 'No existe ese QR' });
    const target = req.body?.target === undefined ? cur.target : cleanTarget(req.body.target);
    if (!target) return res.status(400).json({ error: 'El destino tiene que ser una web (https://…) o una ruta como /landing' });
    const name = req.body?.name === undefined ? cur.name : (String(req.body.name).trim().slice(0, 80) || cur.name);
    db.prepare("UPDATE qr_codes SET target = ?, name = ?, updated_at = datetime('now') WHERE code = ?").run(target, name, code);
    res.json(withUrl(req, db.prepare(LIST + ' WHERE q.code = ?').get(code)));
  });

  // Imagen del QR (siempre codifica la dirección corta, nunca el destino).
  const qrOpts = (req) => ({
    errorCorrectionLevel: 'M',
    margin: 2,
    color: { dark: /^[0-9a-f]{6}$/i.test(req.query.color || '') ? '#' + req.query.color : '#075B67', light: '#ffffff' },
  });
  app.get('/api/qr/:code.svg', async (req, res) => {
    const code = String(req.params.code).toLowerCase();
    if (!db.prepare('SELECT 1 FROM qr_codes WHERE code = ?').get(code)) return res.status(404).end();
    const svg = await QRCode.toString(shortUrl(req, code), { ...qrOpts(req), type: 'svg' });
    res.type('image/svg+xml');
    if (req.query.download) res.attachment(`qr-${code}.svg`);
    res.send(svg);
  });
  app.get('/api/qr/:code.png', async (req, res) => {
    const code = String(req.params.code).toLowerCase();
    if (!db.prepare('SELECT 1 FROM qr_codes WHERE code = ?').get(code)) return res.status(404).end();
    const png = await QRCode.toBuffer(shortUrl(req, code), { ...qrOpts(req), type: 'png', width: 1200 });
    res.type('png');
    if (req.query.download) res.attachment(`qr-${code}.png`);
    res.send(png);
  });
}

module.exports = { setupQr, cleanTarget };
