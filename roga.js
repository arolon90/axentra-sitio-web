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
    { n: 'Año Nuevo', f: [1, 1], ico: '🎆', img: ['hola-grande'], hace: 'Preparando los fuegos artificiales', hoy: '¡Feliz Año Nuevo!' },
    { n: 'Día de Reyes', f: [1, 6], ico: '👑', img: ['robot-sentado'], hace: 'Dejando los zapatitos con pasto y agua', hoy: '¡Llegaron los Reyes Magos!' },
    { n: 'Día de la Mujer Paraguaya', f: [2, 24], ico: '💐', img: ['robot-saluda'], hace: 'Preparando flores para las mujeres paraguayas', hoy: '¡Feliz día, mujeres paraguayas!' },
    { n: 'Día Internacional de la Mujer', f: [3, 8], ico: '🌷', img: ['robot-saluda'], hace: 'Preparando un saludo para todas las mujeres', hoy: '¡Feliz Día de la Mujer!' },
    { n: 'Pascua', f: function (y) { return pascua(y); }, ico: '🥖', img: ['robot-pulgar'], hace: 'Ayudando a preparar la chipa', hoy: '¡Felices Pascuas!' },
    { n: 'Día del Maestro', f: [4, 30], ico: '🍎', img: ['arandu-profesor-pizarra'], hace: 'Preparando una manzana para los profes', hoy: '¡Feliz día, maestros!' },
    { n: 'Día del Trabajador', f: [5, 1], ico: '🛠️', img: ['robot-pulgar'], hace: 'Preparando un saludo para todos los trabajadores', hoy: '¡Feliz Día del Trabajador!' },
    { n: 'Independencia y Día de la Madre', f: [5, 15], ico: '🇵🇾', img: ['orgulloso'], hace: 'Preparando la bandera y flores para mamá', hoy: '¡Felicidades, Paraguay, y feliz día, mamás!' },
    { n: 'Día del Padre', f: function (y) { return segundoDomingo(y, 6); }, ico: '👔', img: ['robot-saluda'], hace: 'Eligiendo una corbata para papá', hoy: '¡Feliz día, papás!' },
    { n: 'Paz del Chaco', f: [6, 12], ico: '🕊️', img: ['orgulloso'], hace: 'Recordando a los héroes del Chaco', hoy: 'Hoy recordamos la Paz del Chaco' },
    { n: 'San Juan', f: [6, 24], ico: '🔥', img: ['robot-pulgar'], hace: 'Preparando la pelota tata y el kambuchí', hoy: '¡Feliz San Juan!' },
    { n: 'Día de la Amistad', f: [7, 30], ico: '🤝', img: ['robot-saluda'], hace: 'Preparando abrazos para los amigos', hoy: '¡Feliz Día de la Amistad!' },
    { n: 'Fundación de Asunción', f: [8, 15], ico: '🏛️', img: ['orgulloso'], hace: 'Preparando el cumpleaños de Asunción', hoy: '¡Feliz cumpleaños, Asunción!' },
    { n: 'Día del Niño', f: [8, 16], ico: '🎈', img: ['robot-pulgar'], hace: 'Inflando globos para los chicos', hoy: '¡Feliz Día del Niño!' },
    { n: 'Primavera y Día de la Juventud', f: [9, 21], ico: '🌸', img: ['robot-saluda'], hace: 'Juntando flores para la primavera', hoy: '¡Feliz primavera y Día de la Juventud!' },
    { n: 'Victoria de Boquerón', f: [9, 29], ico: '🎖️', img: ['orgulloso'], hace: 'Recordando la Victoria de Boquerón', hoy: 'Hoy recordamos la Victoria de Boquerón' },
    { n: 'Día Internacional del Hombre', f: [11, 19], ico: '🧔', img: ['robot-saluda'], hace: 'Preparando un saludo para todos los hombres', hoy: '¡Feliz Día del Hombre!' },
    { n: 'Virgen de Caacupé', f: [12, 8], ico: '🙏', img: ['robot-sentado'], hace: 'Preparándose para ir a Caacupé', hoy: 'Hoy es el día de la Virgen de Caacupé' },
    { n: 'Navidad', f: [12, 25], ico: '🎄', img: ['arbolito', 'pesebre'], hace: 'Armando el arbolito y el pesebre con flor de coco', hoy: '¡Feliz Navidad!' }
  ];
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
  casa.className = 'roga'; casa.setAttribute('aria-label', 'Arandu Róga: la próxima fecha especial');
  casa.innerHTML = '<div class="roga-techo"><b>ARANDU RÓGA</b></div>' +
    '<div class="roga-cuerpo"><span class="roga-ico" aria-hidden="true"></span><img class="roga-bot" alt="" width="120" height="180">' +
    '<p class="roga-hace"></p><p class="roga-cuenta" aria-live="off"></p><p class="roga-para"></p>' +
    '<button class="roga-mas" type="button" aria-expanded="false">Próximas fechas ▾</button><ol class="roga-lista" hidden></ol>' +
    '<p class="roga-reloj"></p></div>';
  lugar.appendChild(casa);
  var $ = function (s) { return casa.querySelector(s); };
  var mas = $('.roga-mas'), lista = $('.roga-lista');
  mas.addEventListener('click', function () { var abre = lista.hidden; lista.hidden = !abre; mas.setAttribute('aria-expanded', abre); mas.textContent = abre ? 'Cerrar ▴' : 'Próximas fechas ▾'; });

  var actual = null, pose = 0, cuentaPose = 0;
  function pintar() {
    var t = ahora(), l = proximas(t), p = l[0], hoy0 = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    var esHoy = p.d.getTime() === hoy0.getTime();
    if (actual !== p.e) {
      actual = p.e; pose = 0;
      $('.roga-ico').textContent = p.e.ico;
      lista.innerHTML = l.slice(0, 6).map(function (x) { return '<li><span>' + x.e.ico + '</span><b>' + x.e.n + '</b><small>' + x.d.getDate() + ' de ' + MESES[x.d.getMonth()] + '</small></li>'; }).join('');
    }
    // Si hay dos poses (Navidad: arbolito y pesebre), se turnan cada 6 segundos
    if (cuentaPose++ % 6 === 0) { $('.roga-bot').src = IMG(p.e.img[pose % p.e.img.length]); pose++; }
    $('.roga-hace').textContent = esHoy ? p.e.hoy : p.e.hace + '…';
    if (esHoy) { $('.roga-cuenta').textContent = '¡Es hoy! ' + p.e.ico; $('.roga-para').textContent = p.e.n; }
    else {
      var s = Math.max(0, Math.floor((p.d - t) / 1000)), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
      $('.roga-cuenta').innerHTML = (dd ? '<b>' + dd + '</b>' + (dd === 1 ? ' día ' : ' días ') : '') + '<b>' + dos(hh) + ':' + dos(mm) + ':' + dos(ss) + '</b>';
      $('.roga-para').textContent = 'para ' + p.e.n + ' · ' + p.d.getDate() + ' de ' + MESES[p.d.getMonth()];
    }
    $('.roga-reloj').textContent = DIAS[t.getDay()] + ' ' + t.getDate() + ' de ' + MESES[t.getMonth()] + ' · ' + dos(t.getHours()) + ':' + dos(t.getMinutes()) + ':' + dos(t.getSeconds());
  }
  pintar(); setInterval(pintar, 1000);
})();
