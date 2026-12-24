// Sistema gráfico de Costa Clean: símbolos de etiqueta de ropa, logo y tarjetas. Lo usan todas las piezas.
const CC = (() => {
  const P = {
    tub: '<path d="M3 11 L11 52 H57 L65 11"/><path d="M6 21 q7 -8 14 0 t14 0 t14 0 t14 0"/>',
    iron: '<path d="M4 49 H64 L56 12 H22"/><path d="M4 49 Q7 27 28 27 H59"/>',
    clock: '<circle cx="34" cy="30" r="25.5"/><path d="M34 15 V30 H46"/>',
    pack: '<rect x="8" y="3" width="52" height="52" rx="4"/><path d="M8 12 H60"/><path d="M26 20 L16 25 V48 H52 V25 L42 20"/><path d="M26 20 L34 29 L42 20 Z"/><path d="M34 36 V36.1 M34 42.500 V42.600"/>',
    bag: '<path d="M22 17 C6 28 3 54 20 54 H48 C65 54 62 28 46 17 Z"/><path d="M22 17 L17 5 H51 L46 17"/>',
    bike: '<circle cx="14" cy="43" r="11"/><circle cx="54" cy="43" r="11"/><path d="M14 43 L25 21 H45 L54 43"/><path d="M25 21 L33 43 H14"/><path d="M33 43 L45 21 L42 10 H50"/><path d="M19 13 H29"/><path d="M22.500 13 L25 21"/>',
    chat: '<path d="M10 6 H58 Q63 6 63 11 V38 Q63 43 58 43 H30 L17 54 V43 H10 Q5 43 5 38 V11 Q5 6 10 6 Z"/><path d="M18 20 H50 M18 30 H38"/>',
    bed: '<path d="M4 53 V12"/><path d="M4 42 H64 V53"/><path d="M64 42 V32 Q64 25 57 25 H28 V42"/><rect x="10" y="29" width="12" height="8" rx="3"/>',
  };
  const X = 'M2 3 L66 57 M66 3 L2 57';
  // cross: tachado; bg: color de fondo, para separar el aspa del símbolo
  const icon = (n, { cross = false, bg = '#F6C66B', w = 4.6 } = {}) => `<svg class="i" viewBox="-2 -2 72 64" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${P[n]}${cross ? `<path d="${X}" stroke="${bg}" stroke-width="${w + 1.2}"/><path d="${X}" stroke="#D9472A" stroke-width="${w * .7}"/>` : ''}</svg>`;
  const mark = (c = 'currentColor') => `<svg class="mk" viewBox="14 32 172 130" aria-hidden="true"><g fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M100 80 V68 A13 13 0 1 1 113 60"/><path d="M100 80 L26 134 C45 134 45 118 63 118 S82 134 100 134 S118 150 137 150 S156 134 174 134 Z"/></g></svg>`;
  const T = {
    es: { no: ['No laves', 'No planches', 'No esperes'], si: ['Lavada', 'Planchada', 'Aquí'], wa: '711 290 803',
      claim: 'Recogemos tu ropa y te la devolvemos planchada y al vacío en 24-48 h.', pide: 'Pide tu recogida por WhatsApp',
      puntos: ['Lavada, planchada y doblada', 'Envasada al vacío con tu aroma', 'Recogida y entrega en bici'],
      horas: ['Lunes a sábado', 'de 9 a 21 h'], scan: 'Escanea y se abre<br>el chat para pedir', atiende: 'Te atiende',
      aromas: [['Brisa marina', '#6FB7C4'], ['Lavanda', '#9A8CC9'], ['Algodón limpio', '#D9D4C7'], ['Cítrico mediterráneo', '#F2B33D'], ['Jazmín de Málaga', '#E8A6B8'], ['Sin perfume', '#FFFFFF']] },
    en: { no: ['Don’t wash', 'Don’t iron', 'Don’t wait'], si: ['Washed', 'Pressed', 'Here'], wa: '+34 711 290 803',
      claim: 'Your laundry picked up, pressed and back vacuum-packed in 24-48 h.', pide: 'Book a pickup on WhatsApp',
      puntos: ['Washed, pressed and folded', 'Vacuum-packed, your scent', 'Pickup and delivery by bike'],
      horas: ['Mon to Sat', '9 am to 9 pm'], scan: 'Scan to open<br>the chat and order', atiende: 'Your contact',
      aromas: [['Sea breeze', '#6FB7C4'], ['Lavender', '#9A8CC9'], ['Clean cotton', '#D9D4C7'], ['Mediterranean citrus', '#F2B33D'], ['Málaga jasmine', '#E8A6B8'], ['Fragrance-free', '#FFFFFF']] },
  };
  const S = ['tub', 'iron', 'clock'];
  const care = (l = 'es', o = { cross: true }) => `<div class="care">${S.map((s, i) => `<div>${icon(s, o)}${T[l][o.cross ? 'no' : 'si'][i]}</div>`).join('')}</div>`;
  const front = (l, base) => `<div class="card front">${care(l)}<div class="seam"></div><h1>${T[l].claim}</h1><img class="logo" src="${base}"></div>`;
  const back = (l, qr) => `<div class="card back ${l}"><h2>${T[l].pide}</h2><div class="wa">${T[l].wa}</div><ul>${T[l].puntos.map(p => `<li>${p}</li>`).join('')}</ul><div class="offer"><b>${T[l].horas[0]}</b><span>${T[l].horas[1]}</span></div><div class="qr"><img src="${qr}"></div><div class="qrt">${T[l].scan}</div><div class="calle">${T[l].atiende} <i></i></div></div>`;
  return { icon, mark, care, front, back, T, S };
})();
