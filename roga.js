/* Arandu Róga ("la casa de Arandu", en guaraní).
   Una casita en una esquina de la portada: Arandu prepara la próxima fecha especial,
   con la cuenta regresiva hasta ese día, y la fecha y la hora de hoy.
   Para probar otra fecha: agregar ?fecha=2027-02-20 a la dirección. */
(function () {
  var lugar = document.querySelector('[data-roga]'); if (!lugar) return;
  var guion = document.currentScript, BASE = guion.src.replace(/roga\.js(\?.*)?$/, '');
  var IMG = function (n) { return BASE + 'img/arandu/' + n + '.webp'; };
  var q = new URLSearchParams(location.search);
  // Con ?fecha= el reloj arranca ese día a las 10:00 y sigue andando.
  var desfase = 0;
  if (q.get('fecha')) { var f = new Date(q.get('fecha') + 'T10:00:00'); if (!isNaN(f)) desfase = f - new Date(); }
  var ahora = function () { return new Date(Date.now() + desfase); };

  function pascua(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mes - 1, dia); }
  function segundoDomingo(y, mes) { var d = new Date(y, mes - 1, 1); while (d.getDay() !== 0) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 7); return d; }

  /* Fechas: día y mes fijos, o una función que da la fecha de ese año.
     img: la pose de Arandu (o dos que se turnan); ico: el adorno; hace: lo que está preparando. */
  var FECHAS = [
    { n: 'Año Nuevo', f: [1, 1], ico: '🎆', img: ['hola-grande'], hace: 'Preparando los fuegos artificiales', hoy: '¡Feliz Año Nuevo!', c: 'FELIZ AÑO NUEVO' },
    { n: 'Día de Reyes', f: [1, 6], ico: '👑', img: ['robot-sentado'], hace: 'Dejando los zapatitos con pasto y agua', hoy: '¡Llegaron los Reyes Magos!', c: 'FELIZ DÍA DE REYES' },
    { n: 'San Valentín', f: [2, 14], ico: '💘', img: ['robot-saluda'], hace: 'Preparando corazones para los enamorados', hoy: '¡Feliz Día de los Enamorados!', c: 'FELIZ SAN VALENTÍN' },
    { n: 'Carnaval', f: function (y) { var d = pascua(y); d.setDate(d.getDate() - 47); return d; }, ico: '🎭', img: ['robot-pulgar'], hace: 'Preparando el disfraz para el Carnaval', hoy: '¡Feliz Carnaval!', c: 'FELIZ CARNAVAL' },
    { n: 'Día de la Mujer Paraguaya', f: [2, 24], ico: '💐', img: ['robot-saluda'], hace: 'Preparando flores para las mujeres paraguayas', hoy: '¡Feliz día, mujeres paraguayas!', c: 'FELIZ DÍA, MUJERES' },
    { n: 'Día Internacional de la Mujer', f: [3, 8], ico: '🌷', img: ['robot-saluda'], hace: 'Preparando un saludo para todas las mujeres', hoy: '¡Feliz Día de la Mujer!', c: 'FELIZ DÍA, MUJERES' },
    { n: 'Pascua', f: function (y) { return pascua(y); }, ico: '🥖', img: ['robot-pulgar'], hace: 'Ayudando a preparar la chipa', hoy: '¡Felices Pascuas!', c: 'FELICES PASCUAS' },
    { n: 'Día de la Tierra', f: [4, 22], ico: '🌎', img: ['robot-hoja'], hace: 'Plantando un arbolito para la Tierra', hoy: '¡Feliz Día de la Tierra!', c: 'DÍA DE LA TIERRA' },
    { n: 'Día del Libro', f: [4, 23], ico: '📚', img: ['arandu-lupa'], hace: 'Eligiendo un libro para leer', hoy: '¡Feliz Día del Libro!', c: 'DÍA DEL LIBRO' },
    { n: 'Día del Periodista', f: [4, 26], ico: '🎙️', img: ['arandu-auricular'], hace: 'Preparando un saludo para los periodistas', hoy: '¡Feliz día, periodistas!', c: 'FELIZ DÍA' },
    { n: 'Día del Maestro', f: [4, 30], ico: '🍎', img: ['arandu-profesor-pizarra'], hace: 'Preparando una manzana para los profes', hoy: '¡Feliz día, maestros!', c: 'FELIZ DÍA, PROFES' },
    { n: 'Día del Trabajador', f: [5, 1], ico: '🛠️', img: ['robot-pulgar'], hace: 'Preparando un saludo para todos los trabajadores', hoy: '¡Feliz Día del Trabajador!', c: 'FELIZ DÍA' },
    { n: 'Independencia y Día de la Madre', f: [5, 15], ico: '🇵🇾', img: ['orgulloso'], hace: 'Preparando la bandera y flores para mamá', hoy: '¡Felicidades, Paraguay, y feliz día, mamás!', c: 'FELIZ DÍA, PARAGUAY' },
    { n: 'Día del Padre', f: function (y) { return segundoDomingo(y, 6); }, ico: '👔', img: ['robot-saluda'], hace: 'Eligiendo una corbata para papá', hoy: '¡Feliz día, papás!', c: 'FELIZ DÍA, PAPÁS' },
    { n: 'Día del Medio Ambiente', f: [6, 5], ico: '🌱', img: ['robot-hoja'], hace: 'Cuidando las plantitas de su casa', hoy: '¡Feliz Día del Medio Ambiente!', c: 'MEDIO AMBIENTE' },
    { n: 'Paz del Chaco', f: [6, 12], ico: '🕊️', img: ['orgulloso'], hace: 'Recordando a los héroes del Chaco', hoy: 'Hoy recordamos la Paz del Chaco', c: 'PAZ DEL CHACO' },
    { n: 'San Juan', f: [6, 24], ico: '🔥', img: ['robot-pulgar'], hace: 'Preparando la pelota tata y el kambuchí', hoy: '¡Feliz San Juan!', c: 'FELIZ SAN JUAN' },
    { n: 'Día de la Amistad', f: [7, 30], ico: '🤝', img: ['robot-saluda'], hace: 'Preparando abrazos para los amigos', hoy: '¡Feliz Día de la Amistad!', c: 'FELIZ DÍA, AMIGOS' },
    { n: 'Día de la Bandera', f: [8, 14], ico: '🇵🇾', img: ['orgulloso'], hace: 'Planchando la bandera tricolor', hoy: '¡Feliz Día de la Bandera!', c: 'DÍA DE LA BANDERA' },
    { n: 'Fundación de Asunción', f: [8, 15], ico: '🏛️', img: ['orgulloso'], hace: 'Preparando el cumpleaños de Asunción', hoy: '¡Feliz cumpleaños, Asunción!', c: 'FELIZ DÍA, ASUNCIÓN' },
    { n: 'Día del Niño', f: [8, 16], ico: '🎈', img: ['robot-pulgar'], hace: 'Inflando globos para los chicos', hoy: '¡Feliz Día del Niño!', c: 'FELIZ DÍA DEL NIÑO' },
    { n: 'Día del Folklore', f: [8, 22], ico: '🎶', img: ['robot-pulgar'], hace: 'Practicando polca paraguaya', hoy: '¡Feliz Día del Folklore!', c: 'DÍA DEL FOLKLORE' },
    { n: 'Día del Idioma Guaraní', f: [8, 25], ico: '🗣️', img: ['arandu-maestro'], hace: 'Repasando palabras en guaraní', hoy: '¡Mba\'éichapa! Feliz Día del Idioma Guaraní', c: 'GUARANÍ ÑE\'Ẽ' },
    { n: 'Primavera y Día de la Juventud', f: [9, 21], ico: '🌸', img: ['robot-saluda'], hace: 'Juntando flores para la primavera', hoy: '¡Feliz primavera y Día de la Juventud!', c: 'FELIZ PRIMAVERA' },
    { n: 'Victoria de Boquerón', f: [9, 29], ico: '🎖️', img: ['orgulloso'], hace: 'Recordando la Victoria de Boquerón', hoy: 'Hoy recordamos la Victoria de Boquerón', c: 'BOQUERÓN' },
    { n: 'Día de la Diversidad Cultural', f: [10, 12], ico: '🌍', img: ['robot-saluda'], hace: 'Preparando un saludo para todas las culturas', hoy: '¡Feliz Día de la Diversidad Cultural!', c: 'DIVERSIDAD' },
    { n: 'Halloween', f: [10, 31], ico: '🎃', img: ['robot-piensa'], hace: 'Tallando una calabaza', hoy: '¡Feliz Halloween!', c: 'FELIZ HALLOWEEN' },
    { n: 'Todos los Santos', f: [11, 1], ico: '🕯️', img: ['robot-sentado'], hace: 'Recordando a los que ya no están', hoy: 'Hoy es el Día de Todos los Santos', c: 'TODOS LOS SANTOS' },
    { n: 'Día Internacional del Hombre', f: [11, 19], ico: '🧔', img: ['robot-saluda'], hace: 'Preparando un saludo para todos los hombres', hoy: '¡Feliz Día del Hombre!', c: 'FELIZ DÍA' },
    { n: 'Virgen de Caacupé', f: [12, 8], ico: '🙏', img: ['robot-sentado'], hace: 'Preparándose para ir a Caacupé', hoy: 'Hoy es el día de la Virgen de Caacupé', c: 'CAACUPÉ' },
    { n: 'Navidad', f: [12, 25], ico: '🎄', img: ['arbolito', 'pesebre'], hace: 'Armando el arbolito y el pesebre con flor de coco', hoy: '¡Feliz Navidad!', c: 'FELIZ NAVIDAD', prep: 24 }
  ];
  // Días antes de cada fecha en que Arandu ya la está preparando (Navidad: desde el 1 de diciembre)
  var PREP = 15;
  // Sin una fecha cerca, Arandu va cambiando de pose con todas sus imágenes
  var POSES = ['hola-grande', 'robot-saluda', 'orgulloso', 'robot-pulgar', 'robot-piensa', 'robot-sentado', 'robot-senala', 'robot-hoja', 'arandu-lupa', 'arandu-auricular', 'arandu-maestro', 'arandu-rayo', 'arandu-casco', 'arandu-profesor-diploma', 'senala-arriba'];
  function fechaDe(e, y) { return typeof e.f === 'function' ? e.f(y) : new Date(y, e.f[0] - 1, e.f[1]); }
  // Las fechas que vienen (incluye la de hoy), ordenadas
  function proximas(t) {
    var hoy0 = new Date(t.getFullYear(), t.getMonth(), t.getDate()), l = [];
    FECHAS.forEach(function (e) { for (var y = t.getFullYear(); y <= t.getFullYear() + 1; y++) { var d = fechaDe(e, y); if (d >= hoy0) { l.push({ e: e, d: d }); break; } } });
    return l.sort(function (a, b) { return a.d - b.d; });
  }

  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var dos = function (n) { return (n < 10 ? '0' : '') + n; };

  var casa = document.createElement('aside');
  casa.className = 'roga'; casa.setAttribute('aria-label', 'Arandu Róga, la casa de Arandu: la próxima fecha especial');
  // La casita: techo con cartel, chimenea con humo, ventana con luz y Arandu en la puerta
  casa.innerHTML =
    '<button class="roga-min" type="button" aria-label="Minimizar Arandu Róga" title="Minimizar">–</button>' +
    '<button class="roga-pildora" type="button" aria-label="Abrir Arandu Róga"><span class="roga-pildora-ico">🏠</span><span class="roga-pildora-txt"></span></button>' +
    '<div class="roga-escena">' +
      '<p class="roga-globo"></p>' +
      '<svg class="roga-casa" viewBox="0 0 220 170" aria-hidden="true">' +
        '<defs><linearGradient id="rgT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A5BD6"/><stop offset="1" stop-color="#06306E"/></linearGradient>' +
        '<linearGradient id="rgP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D2B52"/><stop offset="1" stop-color="#081B36"/></linearGradient>' +
        '<radialGradient id="rgL" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#FFE7A3"/><stop offset="1" stop-color="#F5B400"/></radialGradient></defs>' +
        '<g class="roga-humo"><circle cx="166" cy="20" r="6"/><circle cx="172" cy="8" r="8"/><circle cx="180" cy="-6" r="10"/></g>' +
        '<rect x="156" y="26" width="18" height="34" rx="2" fill="#0A2F5E" stroke="#00C4E0" stroke-opacity=".5"/>' +
        '<rect x="30" y="74" width="160" height="92" rx="6" fill="url(#rgP)" stroke="#00C4E0" stroke-opacity=".55"/>' +
        '<path d="M10 80 L110 12 L210 80 Z" fill="url(#rgT)" stroke="#00C4E0" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<rect x="46" y="44" width="128" height="22" rx="5" fill="#04152B" stroke="#00C4E0"/>' +
        '<text x="110" y="59" text-anchor="middle" class="roga-cartel" textLength="112" lengthAdjust="spacingAndGlyphs">ARANDU RÓGA</text>' +
        '<g class="roga-luces"><circle cx="30" cy="80" r="3"/><circle cx="54" cy="64" r="3"/><circle cx="78" cy="48" r="3"/><circle cx="142" cy="48" r="3"/><circle cx="166" cy="64" r="3"/><circle cx="190" cy="80" r="3"/><circle cx="52" cy="104" r="2.6"/><circle cx="56" cy="90" r="2.6"/><circle cx="66" cy="80" r="2.6"/><circle cx="80" cy="76" r="2.6"/><circle cx="94" cy="80" r="2.6"/><circle cx="104" cy="90" r="2.6"/><circle cx="108" cy="104" r="2.6"/><circle cx="52" cy="122" r="2.6"/><circle cx="108" cy="122" r="2.6"/><circle cx="52" cy="140" r="2.6"/><circle cx="108" cy="140" r="2.6"/><circle cx="52" cy="158" r="2.6"/><circle cx="108" cy="158" r="2.6"/><circle cx="140" cy="93" r="2.4"/><circle cx="140" cy="129" r="2.4"/><circle cx="151" cy="93" r="2.4"/><circle cx="151" cy="129" r="2.4"/><circle cx="163" cy="93" r="2.4"/><circle cx="163" cy="129" r="2.4"/><circle cx="174" cy="93" r="2.4"/><circle cx="174" cy="129" r="2.4"/><circle cx="137" cy="104" r="2.4"/><circle cx="177" cy="104" r="2.4"/><circle cx="137" cy="118" r="2.4"/><circle cx="177" cy="118" r="2.4"/></g>' +
        '<rect x="140" y="96" width="34" height="30" rx="4" fill="url(#rgL)" class="roga-ventana"/><path d="M157 96 V126 M140 111 H174" stroke="#7A4A2A" stroke-width="2.5"/>' +
        '<path d="M52 166 V104 a28 28 0 0 1 56 0 V166 Z" fill="#04152B" stroke="#00C4E0" stroke-opacity=".7"/>' +
      '</svg>' +
      '<img class="roga-bot" alt="" width="120" height="180"><span class="roga-ico" aria-hidden="true"></span>' +
    '</div>' +
    '<div class="roga-panel">' +
      '<div class="roga-cuenta" aria-live="off"></div>' +
      '<p class="roga-para"></p>' +
      '<p class="roga-pie"><span class="roga-reloj"></span><button class="roga-mas" type="button" aria-expanded="false" title="Próximas fechas" aria-label="Ver las próximas fechas">📅</button></p>' +
      '<ol class="roga-lista" hidden></ol>' +
    '</div>';
  lugar.appendChild(casa);
  // En la computadora flota sobre toda la página (va al final del body); en el celular queda en la portada
  var casaPortada = lugar.parentNode, pc = matchMedia('(min-width: 1400px)');
  function ubicar() { var destino = pc.matches ? document.body : casaPortada; if (lugar.parentNode !== destino) destino.appendChild(lugar); }
  ubicar(); if (pc.addEventListener) pc.addEventListener('change', ubicar); else if (pc.addListener) pc.addListener(ubicar);
  var $ = function (s) { return casa.querySelector(s); };
  var mas = $('.roga-mas'), lista = $('.roga-lista');
  // Minimizar: queda una pastilla con la cuenta; se recuerda en este navegador
  var leer = function () { try { return localStorage.getItem('roga-mini') === '1'; } catch (e) { return false; } };
  var guardar = function (v) { try { localStorage.setItem('roga-mini', v ? '1' : '0'); } catch (e) {} };
  function minimizar(v) { lugar.classList.toggle('roga-mini', v); guardar(v); }
  if (leer()) lugar.classList.add('roga-mini');
  $('.roga-min').addEventListener('click', function () { minimizar(true); });
  $('.roga-pildora').addEventListener('click', function () { minimizar(false); });
  // La fecha y la hora de hoy también van arriba, al lado de «Hablemos» (en la computadora)
  var hora = document.createElement('span'); hora.className = 'roga-hora'; hora.setAttribute('aria-hidden', 'true');
  var cab = document.querySelector('.barra .ancho'); if (cab) cab.appendChild(hora);
  mas.addEventListener('click', function () { var abre = lista.hidden; lista.hidden = !abre; mas.setAttribute('aria-expanded', abre); });

  var actual = null, pose = 0, cuentaPose = 0;
  function caja(n, et) { return '<span><b>' + n + '</b><small>' + et + '</small></span>'; }
  function pintar() {
    var t = ahora(), l = proximas(t), p = l[0], hoy0 = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    var esHoy = p.d.getTime() === hoy0.getTime();
    if (actual !== p.e) {
      actual = p.e; pose = 0;
      $('.roga-ico').textContent = p.e.ico;
      lista.innerHTML = l.slice(0, 8).map(function (x) { return '<li><span>' + x.e.ico + '</span><b>' + x.e.n + '</b><small>' + x.d.getDate() + ' de ' + MESES[x.d.getMonth()] + '</small></li>'; }).join('');
    }
    var faltan = Math.round((p.d - hoy0) / 864e5), prepara = !esHoy && faltan <= (p.e.prep || PREP);
    // El día de la fecha: pulgar arriba todo el día. Preparándola: sus poses. Si no: cambia entre todas sus poses.
    var poses = esHoy ? ['robot-pulgar'] : prepara ? p.e.img : POSES;
    if (cuentaPose++ % 6 === 0) { $('.roga-bot').src = IMG(poses[pose % poses.length]); pose++; }
    // Si otra fecha también está cerca (dentro de su preparación), Arandu habla de las dos; la cuenta va por la más próxima
    var q2 = l[1], f2 = q2 ? Math.round((q2.d - hoy0) / 864e5) : 99, otra = q2 && f2 <= (q2.e.prep || PREP) ? q2 : null;
    var dice = esHoy ? p.e.hoy : prepara ? p.e.hace + '…' : 'En casa, esperando la próxima fecha: ' + p.e.n + ' ' + p.e.ico;
    if (otra && (esHoy || prepara)) dice += ' Y también: ' + otra.e.hace.charAt(0).toLowerCase() + otra.e.hace.slice(1) + ' ' + otra.e.ico;
    $('.roga-globo').textContent = dice;
    var cartel = esHoy && p.e.c ? p.e.c : 'ARANDU RÓGA', ct = $('.roga-cartel');
    if (ct.textContent !== cartel) { ct.textContent = cartel; ct.setAttribute('textLength', Math.min(118, cartel.length * 9)); }
    casa.classList.toggle('roga-fiesta', esHoy);
    casa.classList.toggle('roga-navidad', p.e.n === 'Navidad' && (esHoy || prepara));
    $('.roga-ico').hidden = !(esHoy || prepara);
    if (esHoy) { $('.roga-cuenta').innerHTML = '<span class="roga-hoy">¡Es hoy! ' + p.e.ico + '</span>'; $('.roga-para').textContent = p.e.n; }
    else {
      var s = Math.max(0, Math.floor((p.d - t) / 1000));
      $('.roga-cuenta').innerHTML = caja(Math.floor(s / 86400), 'días') + caja(dos(Math.floor(s % 86400 / 3600)), 'horas') + caja(dos(Math.floor(s % 3600 / 60)), 'min') + caja(dos(s % 60), 'seg');
      $('.roga-para').textContent = p.e.ico + ' ' + p.e.n + ' · ' + p.d.getDate() + ' de ' + MESES[p.d.getMonth()];
    }
    $('.roga-reloj').textContent = DIAS[t.getDay()] + ' ' + t.getDate() + '/' + (t.getMonth() + 1) + ' · ' + dos(t.getHours()) + ':' + dos(t.getMinutes());
    hora.textContent = '📅 ' + DIAS[t.getDay()] + ' ' + t.getDate() + '/' + (t.getMonth() + 1) + ' · ' + dos(t.getHours()) + ':' + dos(t.getMinutes());
    if (esHoy) $('.roga-pildora-txt').textContent = p.e.ico + ' ¡Hoy es ' + p.e.n + '!';
    else { var s2 = Math.max(0, Math.floor((p.d - t) / 1000)); $('.roga-pildora-txt').textContent = p.e.ico + ' ' + Math.floor(s2 / 86400) + 'd ' + dos(Math.floor(s2 % 86400 / 3600)) + ':' + dos(Math.floor(s2 % 3600 / 60)) + ':' + dos(s2 % 60); }
  }
  pintar(); setInterval(pintar, 1000);
})();
