// Genera landing.html y en/landing.html: node brand/landing.js
const fs = require('node:fs'), vm = require('node:vm');
const CC = vm.runInNewContext(fs.readFileSync(__dirname + '/sistema.js', 'utf8') + ';CC'), I = CC.icon;
const L = {
  es: { search: 'Web de Costa Clean, lavandería a domicilio en Málaga. Explica cómo funciona la recogida en bici, los aromas, los precios por bolsa y los días por barrio, y tiene un formulario que prepara el pedido para WhatsApp. Amarilla y verde mar, con símbolos de etiqueta de ropa tachados.',
    nav: ['Cómo funciona', 'Precios', 'Barrios', 'Preguntas'], pedir: 'Pedir recogida', lead: 'Pasamos en bici, la lavamos con el aroma que elijas y vuelve lista para el armario.', wa: 'Escribir por WhatsApp',
    how: 'Escribe, deja la bolsa y listo.', steps: [['chat', 'Escribe', 'Dinos qué bolsa necesitas, el aroma y una franja de dos horas.'], ['bag', 'Deja la bolsa', 'Pasamos en bici y la pesamos delante de ti. No hace falta separar colores.'], ['pack', 'Listo', 'Vuelve planchada, doblada y al vacío. Pagas al recibirla, con tarjeta o Bizum.']],
    vac: 'Vuelve al vacío.', vact: 'Camisas y pantalones planchados a vapor, lo demás doblado a mano. Después lo envasamos: sin polvo, sin humedad y en mucho menos sitio. Perfecto para los nórdicos y la ropa de temporada.', arom: 'Elige cómo huele tu ropa',
    precio: 'Un precio por bolsa. La recogida y la entrega van dentro.', bags: [['S', 'hasta 5 kg', '22,90 €', 'Una persona, una semana'], ['M', 'hasta 10 kg', '36,90 €', 'Una pareja o dos semanas'], ['L', 'hasta 15 kg', '49,90 €', 'Una familia o ropa de cama']],
    inc: 'Todas incluyen lavado, secado, plancha básica, aroma, vacío e IVA. Si pesa menos de lo que pediste, te cobramos la bolsa menor.', ext: [['Planchado completo', '+12 € (S), +20 € (M), +28 € (L)'], ['Nórdico o edredón', '19,90 €'], ['Cuatro bolsas M al mes', '129 €'], ['El Palo y Teatinos', '+2,90 € por pedido']],
    zon: 'Tu calle tiene su día.', days: [['Todos los días', 'Centro, Soho y La Malagueta'], ['Lunes y jueves', 'Huelin, Carretera de Cádiz y Cruz de Humilladero'], ['Martes y viernes', 'Pedregalejo y El Palo'], ['Miércoles y sábado', 'Ciudad Jardín y Teatinos']], slots: 'Franjas: 9-11 h, 13-15 h, 17-19 h y 19-21 h. Si recogemos por la mañana, vuelve en 24 h; si es por la tarde, en 48 h.',
    faqt: 'Antes de escribirnos', faq: [['¿Tengo que separar la ropa o estar en casa?', 'No. Mételo todo en una bolsa cerrada y nosotros separamos por color y tejido. Solo hace falta que alguien abra en tu franja, o un portero o vecino de confianza.'], ['¿El vacío arruga la ropa planchada?', 'Hacemos un vacío parcial y doblamos con separadores de papel. Las camisas van arriba. Si prefieres que no la envasemos, dínoslo al pedir.'], ['¿Qué no laváis?', 'Prendas de solo tintorería, cuero, ante, trajes y vestidos de ceremonia. Si hay algo así en la bolsa, te lo devolvemos sin lavar y sin cobrar.'], ['¿Y si una prenda se estropea?', 'Fotografiamos cada bolsa al recibirla y respondemos por el valor de la prenda según nuestras condiciones.'], ['¿Cómo pago?', 'Con tarjeta o Bizum cuando te entregamos la ropa. Las suscripciones, a principio de mes.']],
    form: 'Prepara tu pedido', formt: 'Rellénalo y te dejamos el mensaje escrito para WhatsApp. También puedes escribir directamente al', lab: ['Bolsa', 'Aroma', 'Planchado', 'Barrio', 'Dirección', 'Franja de recogida', 'Tu nombre'], pl: ['Plancha básica (incluida)', 'Planchado completo', 'Sin plancha'], fr: ['9-11 h', '13-15 h', '17-19 h', '19-21 h'], ph: ['Calle, número, piso y puerta', 'Para saber a quién llamamos'], est: 'Total estimado, IVA incluido', prep: 'Preparar mensaje', yours: 'Tu mensaje', open: 'Abrir WhatsApp', copy: 'Copiar mensaje', copied: 'Mensaje copiado', sel: 'Selecciona y copia el texto',
    m: ['Hola Costa Clean, quiero pedir una recogida.', 'Bolsa', 'aroma', 'Dirección', 'Franja', 'Nombre', 'Total estimado', '(pendiente)'], hola: 'Hola, quiero pedir una recogida.', foot: ['Lavandería a domicilio en Málaga', 'Lunes a sábado, de 9 a 21 h'], tel: '711 290 803', aria: 'Costa Clean, inicio' },
  en: { search: 'Website of Costa Clean, laundry pickup and delivery in Málaga. It explains bike pickup, scents, prices per bag and the days for each neighbourhood, and has a form that prepares the order for WhatsApp. Yellow and deep teal, with crossed-out care-label symbols.',
    nav: ['How it works', 'Prices', 'Areas', 'Questions'], pedir: 'Book a pickup', lead: 'We come by bike, wash it with the scent you choose and bring it back ready for the wardrobe.', wa: 'Message us on WhatsApp',
    how: 'Message us, leave the bag, done.', steps: [['chat', 'Message us', 'Tell us the bag you need, your scent and a two-hour slot.'], ['bag', 'Leave the bag', 'We come by bike and weigh it in front of you. No need to sort colours.'], ['pack', 'Done', 'Back pressed, folded and vacuum-packed. Pay on delivery, by card or Bizum.']],
    vac: 'Back vacuum-packed.', vact: 'Shirts and trousers steam-pressed, everything else folded by hand. Then we pack it: no dust, no damp and far less space. Perfect for duvets and seasonal clothes.', arom: 'Choose how your clothes smell',
    precio: 'One price per bag. Pickup and delivery are in it.', bags: [['S', 'up to 5 kg', '€22.90', 'One person, one week'], ['M', 'up to 10 kg', '€36.90', 'A couple, or two weeks'], ['L', 'up to 15 kg', '€49.90', 'A family, or bed linen']],
    inc: 'All include washing, drying, basic pressing, scent, vacuum packing and VAT. If it weighs less than you booked, we charge the smaller bag.', ext: [['Full ironing', '+€12 (S), +€20 (M), +€28 (L)'], ['Duvet', '€19.90'], ['Four M bags a month', '€129'], ['El Palo and Teatinos', '+€2.90 per order']],
    zon: 'Your street has its day.', days: [['Every day', 'Centro, Soho and La Malagueta'], ['Monday and Thursday', 'Huelin, Carretera de Cádiz and Cruz de Humilladero'], ['Tuesday and Friday', 'Pedregalejo and El Palo'], ['Wednesday and Saturday', 'Ciudad Jardín and Teatinos']], slots: 'Slots: 9-11 am, 1-3 pm, 5-7 pm and 7-9 pm. Morning pickups are back in 24 h, afternoon ones in 48 h.',
    faqt: 'Before you message us', faq: [['Do I have to sort my clothes or be at home?', 'No. Put everything in a closed bag and we sort by colour and fabric. We just need someone to open the door in your slot, or a doorman or neighbour you trust.'], ['Does vacuum-packing crease pressed clothes?', 'We use a partial vacuum and fold with paper separators. Shirts go on top. If you would rather skip the packing, tell us when you order.'], ['What don’t you wash?', 'Dry-clean-only garments, leather, suede, suits and formal dresses. If there is something like that in the bag, we return it unwashed and free of charge.'], ['What if a garment gets damaged?', 'We photograph every bag on arrival and cover the value of the garment under our terms.'], ['How do I pay?', 'By card or Bizum when we deliver. Subscriptions, at the start of the month.']],
    form: 'Prepare your order', formt: 'Fill this in and we write the WhatsApp message for you. Or message us directly on', lab: ['Bag', 'Scent', 'Pressing', 'Neighbourhood', 'Address', 'Pickup slot', 'Your name'], pl: ['Basic pressing (included)', 'Full ironing', 'No pressing'], fr: ['9-11 am', '1-3 pm', '5-7 pm', '7-9 pm'], ph: ['Street, number, floor and door', 'So we know who to call'], est: 'Estimated total, VAT included', prep: 'Prepare message', yours: 'Your message', open: 'Open WhatsApp', copy: 'Copy message', copied: 'Message copied', sel: 'Select and copy the text',
    m: ['Hi Costa Clean, I’d like to book a pickup.', 'Bag', 'scent', 'Address', 'Slot', 'Name', 'Estimated total', '(to confirm)'], hola: 'Hi, I’d like to book a pickup.', foot: ['Laundry pickup and delivery in Málaga', 'Monday to Saturday, 9 am to 9 pm'], tel: '+34 711 290 803', aria: 'Costa Clean, home' },
};
const BARRIOS = ['Centro', 'Soho', 'La Malagueta', 'Huelin', 'Carretera de Cádiz', 'Cruz de Humilladero', 'Pedregalejo', 'Ciudad Jardín', 'El Palo', 'Teatinos'];
const HOT = fs.readFileSync(__dirname + '/landing-hot.html', 'utf8').trim();
const css = `:root{color-scheme:light dark;--bg:light-dark(#fff,#0E1A1E);--ink:light-dark(#1D2A30,#F3EEE4);--soft:light-dark(#F6EFE4,#16272D);--head:light-dark(#075B67,#F6C66B);--line:light-dark(#DCD3C2,#33474F);--sol:#F6C66B;--maro:#075B67}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}html{scroll-padding-top:76px;scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 "Nunito Sans","Segoe UI",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,b,.f,summary,label,.btn,nav{font-family:Outfit,"Segoe UI",system-ui,sans-serif}
.band{padding-block:clamp(48px,7vw,96px);padding-inline:max(16px,calc((100vw - 1160px)/2))}
h2{font-size:clamp(32px,5vw,52px);font-weight:800;line-height:1.04;letter-spacing:-.025em;margin:0;color:var(--head);text-wrap:balance;max-width:16em}
p{margin:0;max-width:62ch}a{color:inherit}:focus-visible{outline:3px solid #D9472A;outline-offset:3px}
header{position:sticky;top:0;z-index:5;background:var(--sol);color:var(--maro);display:flex;align-items:center;gap:24px;padding-block:10px;padding-inline:max(16px,calc((100vw - 1160px)/2))}
.lg{display:flex;align-items:center;gap:12px;font:700 18px/1 Outfit,sans-serif;letter-spacing:.08em;text-decoration:none;margin-right:auto;white-space:nowrap}.lg svg{width:46px;height:35px;flex:none}
nav{display:flex;gap:22px;font-weight:600;font-size:16px}nav a{text-decoration:none;padding:12px 0}nav a:hover{text-decoration:underline;text-underline-offset:5px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 24px;border:2px solid var(--maro);border-radius:6px;background:var(--maro);color:#fff;font-size:18px;font-weight:700;text-decoration:none;cursor:pointer}.btn:hover{background:#04434C}.btn.o{background:transparent;color:inherit;border-color:currentColor}.btn.o:hover{background:rgba(7,91,103,.12)}header .btn{min-height:44px;padding:8px 16px;font-size:16px}
.hero{background:var(--sol);color:var(--maro);position:relative;padding-block:clamp(20px,3vw,40px) clamp(40px,5vw,64px)}
h1{margin:0;font-size:clamp(46px,8.8vw,92px);font-weight:800;line-height:1;letter-spacing:-.035em}h1 span{display:grid;grid-template-columns:clamp(84px,15vw,146px) 1fr;gap:clamp(18px,3.5vw,48px);align-items:center;padding-block:clamp(4px,.7vw,10px);white-space:nowrap}h1 svg{display:block;width:100%}
.hero hr{border:0;border-top:3px dashed var(--maro);opacity:.55;margin:clamp(20px,3vw,36px) calc(50% - 50vw)}
.hero .in{display:grid;grid-template-columns:1.25fr auto;gap:24px 56px;align-items:end}.hero .f{font-size:clamp(22px,2.7vw,32px);font-weight:700;line-height:1.18;letter-spacing:-.015em;max-width:24em}.hero .in p+p{margin-top:10px;font-size:18px}.go{display:flex;gap:12px;flex-wrap:wrap}
.st{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(24px,4vw,56px);margin-top:clamp(28px,4vw,48px)}.st svg{width:104px;color:var(--head);display:block;margin-left:-4px}h3{font-size:25px;font-weight:700;line-height:1.15;margin:16px 0 6px;color:var(--head)}
.vac{background:var(--maro);color:#fff;overflow:hidden}.vac .in{display:grid;grid-template-columns:1fr minmax(220px,420px);gap:clamp(24px,6vw,96px);align-items:center}.vac h2{color:var(--sol);font-size:clamp(40px,6.4vw,76px)}.vac p{margin-top:20px;font-size:19px}.vac svg{width:100%;color:var(--sol);display:block}
.ar{background:var(--soft);padding-bottom:0}.sw{display:grid;grid-template-columns:repeat(6,1fr);margin:clamp(24px,3vw,40px) calc(50% - 50vw) 0}.sw div{min-height:clamp(130px,15vw,210px);padding:16px;display:flex;align-items:flex-end;font:700 19px/1.1 Outfit,sans-serif;color:#1D2A30}
.pr{display:grid;grid-template-columns:repeat(3,1fr);margin:clamp(28px,4vw,48px) 0 24px}.pr div{padding:4px clamp(16px,2.5vw,32px) 8px;border-left:2px solid var(--line)}.pr div:first-child{padding-left:0;border:0}.pr svg{color:var(--head);display:block;height:auto;margin-left:-4px}.pr .ic{height:112px;display:flex;align-items:flex-end;padding:0;border:0}.pr .ic svg{flex:none}.pr b{display:block;font-size:clamp(36px,4.6vw,56px);font-weight:800;letter-spacing:-.03em;line-height:1.1;color:var(--head);white-space:nowrap}.pr strong{font:700 20px/1.3 Outfit,sans-serif;display:block;margin-top:14px}
dl{margin:28px 0 0}dl div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:16px;border-top:2px solid var(--line);padding:12px 0}dt{font:700 18px/1.4 Outfit,sans-serif}dd{margin:0}
.zo{background:var(--sol);color:var(--maro)}.zo h2{color:var(--maro)}.zo dl{max-width:none}.zo dl div{border-color:rgba(7,91,103,.35);padding:16px 0}.zo dt{font-size:clamp(20px,2.6vw,28px);line-height:1.2}.zo dd{font-size:18px}.zo p{margin-top:20px;font-weight:600}
.fq{display:grid;grid-template-columns:.8fr 1.4fr;gap:24px 64px;align-items:start}details{border-top:2px solid var(--line)}details:last-child{border-bottom:2px solid var(--line)}summary{cursor:pointer;font-weight:700;font-size:19px;padding:15px 0;line-height:1.3}details p{padding-bottom:18px}
.or{background:var(--soft);display:grid;grid-template-columns:.8fr 1.4fr;gap:28px 64px;align-items:start}.or>div p{margin-top:16px}.num{font:700 1.05em Outfit,sans-serif;white-space:nowrap;user-select:all}
form{display:grid;grid-template-columns:1fr 1fr;gap:16px}label{display:grid;gap:6px;font-weight:600;font-size:16px}input,select{font:16px "Nunito Sans",system-ui,sans-serif;width:100%;height:50px;padding:0 14px;border:2px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}.w{grid-column:1/-1}
.tt{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}.tt b{display:block;font-size:40px;font-weight:800;line-height:1.1;letter-spacing:-.02em;color:var(--head)}.ms{background:var(--bg);border:2px solid var(--line);border-radius:6px;padding:18px}.ms pre{white-space:pre-wrap;overflow-wrap:anywhere;font:16px/1.5 "Nunito Sans",system-ui,sans-serif;margin:8px 0 16px}.ms .btn{font-size:16px;min-height:46px}
:root[data-theme=dark] .or .btn:not(.o),.or .btn:not(.o){background:var(--sol);border-color:var(--sol);color:#063F48}
footer{background:var(--maro);color:#fff;display:flex;flex-wrap:wrap;gap:16px 48px;justify-content:space-between;align-items:center;padding-block:32px;padding-inline:max(16px,calc((100vw - 1160px)/2))}footer .lg{color:var(--sol);margin:0}
#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1D2A30;color:#fff;padding:12px 20px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .2s}#toast.on{opacity:1}
@media(max-width:900px){nav{display:none}.sw{grid-template-columns:repeat(3,1fr)}.hero .in,.fq,.or{grid-template-columns:1fr}}
@media(max-width:680px){.st{grid-template-columns:1fr}.vac .in{grid-template-columns:1fr}.vac svg{max-width:230px}.sw{grid-template-columns:repeat(3,1fr)}.sw div{min-height:112px;padding:12px;font-size:16px}.pr{grid-template-columns:1fr;margin-bottom:16px}.pr>div,.pr>div:first-child{display:grid;grid-template-columns:76px 1fr;column-gap:16px;border:0;border-top:2px solid var(--line);padding:16px 0}.pr .ic{grid-row:1/5;height:auto;align-items:center}.pr .ic svg{max-width:72px}.pr strong{margin:0}form{grid-template-columns:1fr}.go .btn{width:100%}.lg{font-size:16px;gap:8px}.lg svg{width:36px}header{gap:10px}}
@media(max-width:480px){dl div{grid-template-columns:1fr;gap:0}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}#toast{transition:none}}`;
const opt = (a, sel, val) => a.map((x, i) => `<option${val ? ` value="${val[i]}"` : ''}${i === sel ? ' selected' : ''}>${x}</option>`).join('');
for (const l in L) {
  const t = L[l], C = CC.T[l], wa = 'https://wa.me/34711290803?text=' + encodeURIComponent(t.hola);
  const lg = `<a class="lg" href="#inicio" aria-label="${t.aria}">${CC.mark()}COSTA CLEAN</a>`;
  const js = `{const l=${JSON.stringify(l)},P={S:22.9,M:36.9,L:49.9},X={S:12,M:20,L:28},M=${JSON.stringify(t.m)},$=i=>document.getElementById(i);
const eur=n=>l==='en'?'€'+n.toFixed(2):n.toFixed(2).replace('.',',')+' €';
const total=()=>P[$('bolsa').value]+($('plancha').value==='completo'?X[$('bolsa').value]:0)+(/^(El Palo|Teatinos)$/.test($('barrio').value)?2.9:0);
const paint=()=>{$('total').textContent=eur(total())};
['bolsa','plancha','barrio'].forEach(i=>$(i).addEventListener('change',paint));
$('f').addEventListener('submit',e=>{e.preventDefault();const p=$('plancha');
const s=[M[0],M[1]+' '+$('bolsa').value+', '+M[2]+' '+$('aroma').value+', '+p.options[p.selectedIndex].text.replace(/ \\(.*\\)/,''),M[3]+': '+($('dir').value||M[7])+', '+$('barrio').value,M[4]+': '+$('franja').value,M[5]+': '+($('nombre').value||M[7]),M[6]+': '+eur(total())].join('\\n');
$('txt').textContent=s;$('wa').href='https://wa.me/34711290803?text='+encodeURIComponent(s);$('msg').hidden=false;$('msg').scrollIntoView({block:'nearest'})});
let tm;const toast=m=>{const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2200)};
const sel=()=>{const r=document.createRange();r.selectNodeContents($('txt'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast(${JSON.stringify(t.sel)})};
$('copiar').addEventListener('click',()=>{try{navigator.clipboard.writeText($('txt').textContent).then(()=>toast(${JSON.stringify(t.copied)}),sel)}catch{sel()}});paint()}`;
  const html = `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${l === 'en' ? 'Costa Clean English' : 'Costa Clean'}</title>
<meta name="claude:search" content="${t.search}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' width='64' height='64'><rect width='64' height='64' rx='14' fill='%23F6C66B'/><g transform='translate(7 8) scale(0.25)' fill='none' stroke='%23075B67' stroke-width='14' stroke-linecap='round' stroke-linejoin='round'> <path d='M100 80 V68 A13 13 0 1 1 113 60'/> <path d='M100 80 L26 134 C45 134 45 118 63 118 S82 134 100 134 S118 150 137 150 S156 134 174 134 Z'/> </g></svg>"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Nunito+Sans:wght@400;600;700&display=swap">
<style>
${css}
</style></head><body>
<header>${lg}<nav>${['como', 'precios', 'barrios', 'preguntas'].map((h, i) => `<a href="#${h}">${t.nav[i]}</a>`).join('')}</nav><a class="btn" href="#pedir">${t.pedir}</a></header>
<section class="band hero" id="inicio">
<h1>${CC.S.map((s, i) => `<span>${I(s, { cross: true })}${C.no[i]}</span>`).join('')}</h1><hr>
<div class="in"><div><p class="f">${C.claim}</p><p>${t.lead}</p></div><div class="go"><a class="btn" href="${wa}">${t.wa}</a><a class="btn o" href="#precios">${t.nav[1]}</a></div></div>
</section>
<section class="band" id="como"><h2>${t.how}</h2><div class="st">${t.steps.map(s => `<div>${I(s[0], { w: 3.8 })}<h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('')}</div></section>
<section class="band vac"><div class="in"><div><h2>${t.vac}</h2><p>${t.vact}</p></div>${I('pack', { w: 2.6 })}</div></section>
<section class="band ar"><h2>${t.arom}</h2><div class="sw">${C.aromas.map(a => `<div style="background:${a[1]}">${a[0]}</div>`).join('')}</div></section>
<section class="band" id="precios"><h2>${t.precio}</h2>
<div class="pr">${t.bags.map((b, i) => `<div><div class="ic"><div style="width:${[72, 98, 126][i]}px;padding:0;border:0">${I('bag', { w: [6, 4.4, 3.4][i] })}</div></div><strong>${b[0]}, ${b[1]}</strong><b>${b[2]}</b><span>${b[3]}</span></div>`).join('')}</div>
<p>${t.inc}</p><dl>${t.ext.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></section>
<section class="band zo" id="barrios"><h2>${t.zon}</h2><dl>${t.days.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><p>${t.slots}</p></section>
<section class="band fq" id="preguntas"><h2>${t.faqt}</h2><div>${t.faq.map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></section>
<section class="band or" id="pedir"><div><h2>${t.form}</h2><p>${t.formt} <span class="num">${t.tel}</span>.</p></div>
<form id="f">
<label>${t.lab[0]}<select id="bolsa">${opt(t.bags.map(b => `${b[0]}, ${b[1]}, ${b[2]}`), 1, ['S', 'M', 'L'])}</select></label>
<label>${t.lab[1]}<select id="aroma">${opt(C.aromas.map(a => a[0]), 0)}</select></label>
<label>${t.lab[2]}<select id="plancha">${opt(t.pl, 0, ['basico', 'completo', 'ninguno'])}</select></label>
<label>${t.lab[3]}<select id="barrio">${opt(BARRIOS, 0)}</select></label>
<label class="w">${t.lab[4]}<input id="dir" placeholder="${t.ph[0]}" autocomplete="street-address"></label>
<label>${t.lab[5]}<select id="franja">${opt(t.fr, 2)}</select></label>
<label>${t.lab[6]}<input id="nombre" placeholder="${t.ph[1]}" autocomplete="name"></label>
<div class="w tt"><div>${t.est}<b id="total">${t.bags[1][2]}</b></div><button class="btn" type="submit">${t.prep}</button></div>
<div class="w ms" id="msg" hidden><b>${t.yours}</b><pre id="txt"></pre><div class="go"><a class="btn" id="wa" href="${wa}">${t.open}</a><button class="btn o" type="button" id="copiar">${t.copy}</button></div></div>
</form></section>
<footer>${lg}<div>${t.foot[0]}<br>WhatsApp <span class="num">${t.tel}</span></div><div>${t.foot[1]}</div></footer>
<div id="toast" role="status"></div>
<script>
${js}
</script>
${HOT}
</body></html>
`;
  fs.writeFileSync(__dirname + (l === 'en' ? '/en' : '') + '/landing.html', html);
}
