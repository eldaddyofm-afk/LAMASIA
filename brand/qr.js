// QR de cada pieza. Todos abren el chat de WhatsApp con un mensaje distinto, para saber de dónde viene cada cliente.
// node brand/qr.js
const fs = require('node:fs'), QR = require('../app/node_modules/qrcode');
const M = {
  visita: 'Hola, quiero pedir una recogida.', buzon: 'Hola, quiero pedir una recogida. Código VECINO', flyer: 'Hola, quiero pedir una recogida. Código VECINO (folleto)',
  portero: 'Hola, he recibido vuestra carta en la portería.', pisos: 'Hola, quiero presupuesto para mis apartamentos.', negocio: 'Hola, quiero colaborar con Costa Clean.',
  gracias: 'SÍ, repetimos la semana que viene.', en: "Hi, I'd like to book a pickup.",
};
(async () => {
  fs.mkdirSync(__dirname + '/qr', { recursive: true });
  for (const k in M) {
    const url = 'https://wa.me/34711290803?text=' + encodeURIComponent(M[k]), color = { dark: '#075B67', light: '#ffffff' };
    fs.writeFileSync(`${__dirname}/qr/${k}.svg`, await QR.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color }));
    fs.writeFileSync(`${__dirname}/qr/${k}.png`, await QR.toBuffer(url, { margin: 4, width: 1200, errorCorrectionLevel: 'M', color }));
  }
})();
module.exports = M;
