/* Arandu AI, el anfitrión del sitio de AXENTRA.
   - En la portada: abre una puerta de luz, llega volando, saluda, señala el menú y el chat.
   - En los enlaces con data-teleporte="Nombre": se teletransporta a esa página.
   - En la página de destino: aparece, la presenta y se va volando.
   - Chat guiado en la esquina: respuestas escritas por AXENTRA y pase a WhatsApp con una persona. */
(function () {
  var guion = document.currentScript, BASE = guion.src.replace(/anfitrion\.js(\?.*)?$/, '');
  var IMG = function (n) { return BASE + 'img/arandu/' + n + '.webp'; };
  var WA = 'https://wa.me/595985407809';
  var raiz = document.documentElement;
  /* ---------- Calendario temático: Arandu cambia según la fecha ----------
     Cada tema: cuándo está activo, qué se pone en la cabeza, qué decora el chat y qué dice.
     Para probar un tema: agregar ?tema=reyes a la dirección (o ?fecha=2027-01-04). */
  var q = new URLSearchParams(location.search), hoy = q.get('fecha') ? new Date(q.get('fecha') + 'T12:00:00') : new Date();
  var M = hoy.getMonth() + 1, D = hoy.getDate(), A = hoy.getFullYear();
  function entre(m1, d1, m2, d2) { var x = M * 100 + D, a = m1 * 100 + d1, b = m2 * 100 + d2; return a <= b ? x >= a && x <= b : x >= a || x <= b; }
  function pascua(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mes - 1, dia, 12); }
  function dias(f) { return Math.round((f - new Date(A, M - 1, D, 12)) / 864e5); }
  var faltanNavidad = dias(new Date(A, 11, 25, 12)), aPascua = dias(pascua(A));
  var domPadre = (function () { var d = new Date(A, 5, 1, 12); while (d.getDay() !== 0) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 7); return dias(d); })();
  var SVG = {
    gorro: '<svg class="ar-gorro" viewBox="0 0 100 80" aria-hidden="true"><path d="M12 62 C 30 20, 60 4, 88 20 C 74 28, 66 44, 64 62 Z" fill="#E53935"/><rect x="6" y="58" width="66" height="16" rx="8" fill="#fff"/><circle cx="88" cy="20" r="9" fill="#fff"/></svg>',
    fiesta: '<svg class="ar-gorro" viewBox="0 0 100 90" aria-hidden="true"><path d="M50 4 L80 78 H20 Z" fill="#0056FF"/><path d="M50 4 L58 24 H42 Z M38 34 H62 L66 44 H34 Z M30 54 H70 L74 64 H26 Z" fill="#FFD54F"/><circle cx="50" cy="6" r="7" fill="#00C4E0"/></svg>',
    corona: '<svg class="ar-gorro" viewBox="0 0 100 70" aria-hidden="true"><path d="M10 60 L14 18 L32 40 L50 8 L68 40 L86 18 L90 60 Z" fill="#FFC107" stroke="#E0A100" stroke-width="3"/><rect x="10" y="56" width="80" height="12" rx="4" fill="#FFB300"/><circle cx="50" cy="34" r="6" fill="#E53935"/><circle cx="30" cy="48" r="4" fill="#00C4E0"/><circle cx="70" cy="48" r="4" fill="#2EE59D"/></svg>',
    piri: '<svg class="ar-gorro" viewBox="0 0 120 60" aria-hidden="true"><ellipse cx="60" cy="48" rx="58" ry="10" fill="#E8C877"/><path d="M30 48 C 32 18, 88 18, 90 48 Z" fill="#F1D78C"/><rect x="31" y="38" width="58" height="7" fill="#C62828"/></svg>',
    flor: '<svg class="ar-gorro" viewBox="0 0 60 60" aria-hidden="true" style="width:34%;left:58%;top:-2%"><g fill="#FF7AB6"><circle cx="30" cy="14" r="11"/><circle cx="46" cy="28" r="11"/><circle cx="38" cy="46" r="11"/><circle cx="20" cy="46" r="11"/><circle cx="14" cy="28" r="11"/></g><circle cx="30" cy="31" r="9" fill="#FFD54F"/></svg>'
  };
  var DECO = {
    arbol: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 2 L34 22 H26 L36 36 H24 L38 48 H2 L16 36 H4 L14 22 H6 Z" fill="#1E9E5A"/><rect x="17" y="46" width="6" height="6" fill="#7A4A2A"/><circle cx="14" cy="30" r="2.4" fill="#FFD54F"/><circle cx="25" cy="40" r="2.4" fill="#00C4E0"/><circle cx="22" cy="18" r="2.2" fill="#E53935"/><path d="M20 0 l2 4 4 .5 -3 2.5 1 4 -4 -2 -4 2 1 -4 -3 -2.5 4 -.5z" fill="#FFD54F"/></svg>',
    fuegos: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><g stroke-width="2.5" stroke-linecap="round"><path d="M20 22 V4 M20 22 L33 9 M20 22 L36 22 M20 22 L33 35 M20 22 L7 9 M20 22 L4 22 M20 22 L7 35" stroke="#FFD54F"/></g><circle cx="20" cy="22" r="3" fill="#00C4E0"/><path d="M20 30 V52" stroke="#BFF6FF" stroke-width="1.5" stroke-dasharray="2 3"/></svg>',
    estrella: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 4 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 -9.7 -5.6 -9.7 5.6 2.4 -10.8 -8.2 -7.4 11 -1.2z" fill="#FFD54F"/><path d="M20 34 V52" stroke="#FFD54F" stroke-width="2" stroke-dasharray="2 3"/></svg>',
    fogata: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 10 C 30 22, 32 30, 26 40 C 30 30, 22 26, 20 18 C 18 28, 12 30, 14 40 C 6 30, 12 20, 20 10 Z" fill="#FF7A1A"/><path d="M20 26 C 25 32, 24 38, 20 42 C 16 38, 16 32, 20 26 Z" fill="#FFD54F"/><path d="M6 48 L34 42 M6 42 L34 48" stroke="#7A4A2A" stroke-width="4" stroke-linecap="round"/></svg>',
    chipa: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><circle cx="20" cy="34" r="15" fill="#E8B04A"/><circle cx="20" cy="34" r="5" fill="#001F40"/><circle cx="12" cy="28" r="1.5" fill="#B9812A"/><circle cx="27" cy="40" r="1.5" fill="#B9812A"/></svg>',
    bandera: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><rect x="6" y="6" width="3" height="46" fill="#8FA6C2"/><rect x="9" y="8" width="28" height="7" fill="#D52B1E"/><rect x="9" y="15" width="28" height="7" fill="#fff"/><rect x="9" y="22" width="28" height="7" fill="#0038A8"/></svg>',
    corazon: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 46 C 4 34, 2 22, 10 16 C 15 12, 20 16, 20 20 C 20 16, 25 12, 30 16 C 38 22, 36 34, 20 46 Z" fill="#FF4F7B"/></svg>',
    globo: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><ellipse cx="20" cy="18" rx="13" ry="16" fill="#00C4E0"/><path d="M20 34 L17 38 H23 Z" fill="#00A8C8"/><path d="M20 38 C 16 44, 24 46, 20 52" stroke="#8FA6C2" stroke-width="1.5" fill="none"/></svg>',
    corbata: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><path d="M14 6 H26 L23 14 L28 42 L20 50 L12 42 L17 14 Z" fill="#0056FF"/><path d="M15 20 L25 24 M14 30 L26 34" stroke="#00C4E0" stroke-width="2"/></svg>',
    flor: '<svg class="ar-arbol" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 26 V52" stroke="#2E9E5A" stroke-width="3"/><g fill="#FF7AB6"><circle cx="20" cy="10" r="7"/><circle cx="30" cy="18" r="7"/><circle cx="26" cy="29" r="7"/><circle cx="14" cy="29" r="7"/><circle cx="10" cy="18" r="7"/></g><circle cx="20" cy="20" r="5.5" fill="#FFD54F"/></svg>'
  };
  var CALENDARIO = [
    { id: 'navidad', activo: function () { return M === 12 && D < 25; }, sombrero: 'gorro', deco: 'arbol', frase: function () { return 'Mientras tanto, voy a adornar mi arbolito y armar el pesebre con flor de coco 🎄 ¡' + (faltanNavidad === 1 ? 'Mañana es' : 'Faltan ' + faltanNavidad + ' días para') + ' Navidad! Cualquier cosa, me escribís.'; } },
    { id: 'navidad', activo: function () { return M === 12 && D === 25; }, sombrero: 'gorro', deco: 'arbol', frase: function () { return '¡Feliz Navidad! 🎄 Hoy estoy con la familia AXENTRA, pero si necesitás algo, me escribís.'; } },
    { id: 'anionuevo', activo: function () { return entre(12, 26, 1, 1); }, sombrero: 'fiesta', deco: 'fuegos', frase: function () { return M === 1 ? '¡Feliz ' + A + '! 🎆 Que este año venga con mucha IA. Cualquier cosa, me escribís.' : 'Mientras tanto, voy preparando todo para recibir el Año Nuevo 🎆 ¡Que el ' + (A + 1) + ' venga con mucha IA! Cualquier cosa, me escribís.'; } },
    { id: 'reyes', activo: function () { return entre(1, 2, 1, 6); }, sombrero: 'corona', deco: 'estrella', frase: function () { return 'Mientras tanto, voy a dejar mis zapatitos con pasto y agua para los camellos de los Reyes Magos 👑 Cualquier cosa, me escribís.'; } },
    { id: 'semanasanta', activo: function () { return aPascua >= 0 && aPascua <= 6; }, deco: 'chipa', frase: function () { return 'Mientras tanto, voy a ayudar a preparar la chipa de Semana Santa 😋 Cualquier cosa, me escribís.'; } },
    { id: 'patria', activo: function () { return entre(5, 13, 5, 15); }, sombrero: 'flor', deco: 'bandera', frase: function () { return '¡Felicidades, Paraguay! 🇵🇾 Y feliz día a todas las mamás 💐 Cualquier cosa, me escribís.'; } },
    { id: 'padre', activo: function () { return domPadre >= 0 && domPadre <= 6; }, deco: 'corbata', frase: function () { return 'Se viene el Día del Padre: ¡feliz día a todos los papás! 👔 Cualquier cosa, me escribís.'; } },
    { id: 'sanjuan', activo: function () { return entre(6, 18, 6, 24); }, sombrero: 'piri', deco: 'fogata', frase: function () { return 'Mientras tanto, me voy a la fiesta de San Juan: ¡pelota tata y kambuchí jejoka! 🔥 Cualquier cosa, me escribís.'; } },
    { id: 'amistad', activo: function () { return entre(7, 27, 7, 30); }, deco: 'corazon', frase: function () { return 'Esta semana es el Día de la Amistad 🤝 ¡Un abrazo a todos los amigos de AXENTRA! Cualquier cosa, me escribís.'; } },
    { id: 'nino', activo: function () { return entre(8, 13, 8, 16); }, deco: 'globo', frase: function () { return '¡Feliz Día del Niño! 🎈 La IA también es para los más chicos. Cualquier cosa, me escribís.'; } },
    { id: 'primavera', activo: function () { return entre(9, 18, 9, 21); }, sombrero: 'flor', deco: 'flor', frase: function () { return '¡Llegó la primavera y el Día de la Juventud! 🌸 Cualquier cosa, me escribís.'; } }
  ];
  var TEMA = null;
  if (q.get('tema')) TEMA = CALENDARIO.filter(function (t) { return t.id === q.get('tema'); })[0] || null;
  if (!TEMA) TEMA = CALENDARIO.filter(function (t) { return t.activo(); })[0] || null;
  if (TEMA) raiz.classList.add('tema-' + TEMA.id);
  var GORRO = TEMA && TEMA.sombrero && TEMA.id !== 'navidad' ? SVG[TEMA.sombrero] : '';
  var GORRO_MINI = TEMA && TEMA.sombrero ? SVG[TEMA.sombrero].replace('class="ar-gorro"', 'class="ar-gorro-mini"') : '';
  var ARBOL = TEMA && TEMA.deco ? DECO[TEMA.deco] : '';
  var leer = function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  var guardar = function (k, v) { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} };
  var espera = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); };

  /* ---------- Escena ---------- */
  var escena = document.createElement('div'); escena.className = 'ar-escena'; escena.setAttribute('aria-live', 'polite');
  escena.innerHTML = '<div class="ar-velo"></div><div class="ar-portal"><i></i><i></i><i></i></div>' +
    '<div class="ar-robot" aria-hidden="true"><i class="ar-sombra"></i><div class="ar-cuerpo">' + GORRO + '<img class="ar-capa" alt="" src="' + IMG('hola-grande') + '"><img class="ar-capa ar-capa-b" alt="" src="' + IMG('hola-grande') + '"></div><span class="ar-fuego"><i></i><i></i></span></div>' +
    '<div class="ar-globo" role="status"><b class="ar-nombre">ARANDU AI</b><div class="ar-texto"></div></div>';
  var saltar = document.createElement('button'); saltar.className = 'ar-saltar'; saltar.type = 'button'; saltar.textContent = 'Saltar presentación ✕';
  var pix = document.createElement('canvas'); pix.className = 'ar-pixeles';
  var robot = escena.querySelector('.ar-robot'), capas = robot.querySelectorAll('.ar-capa'), capa = 0, portal = escena.querySelector('.ar-portal');
  var globo = escena.querySelector('.ar-globo'), gtexto = escena.querySelector('.ar-texto');
  ['vuela', 'aterriza', 'hola-grande', 'orgulloso', 'senala-arriba', 'senala-abajo', 'teletransporte', 'vuela-lado', 'arbolito', 'pesebre', 'navidad'].forEach(function (n) { new Image().src = IMG(n); });

  var pos = { x: -400, y: -400, s: 1, r: 0 }, cortado = false;
  function lugar(p) { return 'translate(' + (p.x - robot.offsetWidth / 2) + 'px,' + (p.y - robot.offsetHeight / 2) + 'px) scale(' + p.s + ') rotate(' + (p.r || 0) + 'deg)'; }
  function poner(p) { pos = p; robot.style.transform = lugar(p); }
  function mover(p, ms, curva) {
    if (cortado) return Promise.resolve();
    var a = robot.animate([{ transform: lugar(pos) }, { transform: lugar(p) }], { duration: ms, easing: curva || 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
    pos = p; return a.finished.then(function () { robot.style.transform = lugar(p); a.cancel(); }).catch(function () {});
  }
  // Cambio de pose: la nueva imagen aparece fundiéndose sobre la anterior, como un fotograma de dibujo animado
  var CON_GORRO = { arbolito: 1, pesebre: 1, navidad: 1 }, SIN_SUELO = { vuela: 1, 'vuela-lado': 1, teletransporte: 1 };
  function pose(n, vuela) {
    var vieja = capas[capa], nueva = capas[1 - capa]; capa = 1 - capa;
    nueva.src = IMG(n); nueva.style.opacity = 1; vieja.style.opacity = 0;
    robot.classList.toggle('volando', !!vuela); robot.classList.toggle('flota', !vuela);
    robot.classList.toggle('sin-gorro', !!(CON_GORRO[n] || SIN_SUELO[n])); robot.classList.toggle('en-aire', !!SIN_SUELO[n]);
  }
  function aterrizar() { robot.classList.remove('aterriza'); void robot.offsetWidth; robot.classList.add('aterriza'); }
  function hablar(si) { robot.classList.toggle('habla', si); }
  function gesto() { robot.classList.remove('gesto'); void robot.offsetWidth; robot.classList.add('gesto'); }
  function decir(txt, lado) {
    if (cortado) return Promise.resolve();
    var W = innerWidth, gw = Math.min(340, W - 32), x, y = pos.y - robot.offsetHeight * pos.s / 2 - 10;
    x = lado === 'izq' ? pos.x - robot.offsetWidth * pos.s / 2 - gw - 10 : pos.x + robot.offsetWidth * pos.s / 2 + 6;
    var arriba = false;
    if (x < 16 || x + gw > W - 16) { x = Math.max(16, Math.min(W - gw - 16, pos.x - gw / 2)); arriba = true; }
    if (arriba) {
      // Pantalla angosta: el globo va arriba o abajo de Arandu, sin taparlo.
      // Se mide con el texto completo para saber cuánto va a ocupar.
      gtexto.textContent = txt; var gh = globo.offsetHeight, rr = robot.getBoundingClientRect(), H = innerHeight;
      var abajo = rr.bottom + 8, encima = rr.top - gh - 8;
      if (abajo + gh <= H - 12) y = abajo; else if (encima >= 70) y = encima; else y = Math.max(70, Math.min(H - gh - 12, abajo));
      globo.style.left = x + 'px'; globo.style.top = y + 'px';
    } else {
      globo.style.left = x + 'px'; globo.style.top = Math.max(76, Math.min(innerHeight - 160, y)) + 'px';
    }
    hablar(true); globo.classList.add('visible'); gtexto.innerHTML = '<span></span><i class="ar-cursor"></i>';
    var span = gtexto.firstChild, i = 0;
    return new Promise(function (ok) {
      (function tipo() {
        if (cortado) return ok();
        span.textContent = txt.slice(0, ++i);
        if (i < txt.length) setTimeout(tipo, 20); else { hablar(false); setTimeout(ok, 1300 + txt.length * 28); }
      })();
    });
  }
  function callar() { globo.classList.remove('visible'); }
  function abrirEscena(velo) { raiz.classList.add('ar-en-escena'); escena.classList.add('activa'); escena.querySelector('.ar-velo').style.display = velo ? '' : 'none'; saltar.classList.add('visible'); cortado = false; }
  function cerrarEscena() {
    raiz.classList.remove('ar-en-escena'); escena.classList.remove('activa'); callar(); saltar.classList.remove('visible'); portal.classList.remove('abierto');
    document.querySelectorAll('.ar-resalta').forEach(function (e) { e.classList.remove('ar-resalta'); });
    poner({ x: -400, y: -400, s: 1 }); mostrarBoton(true);
  }
  saltar.addEventListener('click', function () { cortado = true; cerrarEscena(); });

  /* ---------- Píxeles del teletransporte ---------- */
  function pixeles(invertir) {
    var r = robot.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    pix.width = innerWidth * d; pix.height = innerHeight * d; var c = pix.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
    var ps = []; for (var k = 0; k < 160; k++) ps.push({ x: r.left + Math.random() * r.width, y: r.top + Math.random() * r.height, vx: (Math.random() - .5) * 3, vy: -2 - Math.random() * 6, t: 6 + Math.random() * 8, c: Math.random() < .5 ? '#00C4E0' : (Math.random() < .5 ? '#BFF6FF' : '#0056FF') });
    var T = 900, t0 = performance.now();
    return new Promise(function (ok) {
      (function f(t) {
        var p = Math.min(1, (t - t0) / T), q = invertir ? 1 - p : p; c.clearRect(0, 0, innerWidth, innerHeight);
        ps.forEach(function (s) { c.globalAlpha = invertir ? Math.min(1, p * 1.6) * (1 - p * .9) + .1 : 1 - q; c.fillStyle = s.c; c.fillRect(s.x + s.vx * q * 40, s.y + s.vy * q * 40, s.t * (1 - q * .5), s.t * (1 - q * .5)); });
        if (p < 1) requestAnimationFrame(f); else { c.clearRect(0, 0, innerWidth, innerHeight); ok(); }
      })(t0);
    });
  }
  function desarmar() { robot.animate([{ clipPath: 'inset(0 0 0 0)', filter: 'brightness(1)' }, { clipPath: 'inset(0 0 100% 0)', filter: 'brightness(2.4)' }], { duration: 800, fill: 'forwards', easing: 'ease-in' }); return pixeles(false); }
  function armar() { var a = robot.animate([{ clipPath: 'inset(100% 0 0 0)', filter: 'brightness(2.4)' }, { clipPath: 'inset(0 0 0 0)', filter: 'brightness(1)' }], { duration: 900, easing: 'ease-out' }); return pixeles(true); }

  /* ---------- Presentación en la portada ---------- */
  function centroDe(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r }; }
  async function presentar() {
    var W = innerWidth, H = innerHeight, chico = W < 700;
    abrirEscena(true); mostrarBoton(false);
    var px = chico ? W * .5 : W * .72, py = chico ? H * .45 : H * .5;
    portal.style.left = px + 'px'; portal.style.top = py + 'px'; portal.classList.add('abierto');
    await espera(800);
    // Sale de la puerta volando hacia la pantalla, como Iron Man
    pose('vuela', true); poner({ x: px, y: py, s: .1, r: 0 });
    await mover({ x: chico ? W * .5 : W * .6, y: chico ? H * .3 : H * .32, s: chico ? 1.5 : 1.8, r: -8 }, 1200, 'cubic-bezier(.2,.8,.3,1)');
    await mover({ x: chico ? W * .5 : W * .64, y: chico ? H * .34 : H * .4, s: chico ? 1 : 1.15, r: 4 }, 650);
    portal.classList.remove('abierto');
    pose('aterriza'); poner({ x: pos.x, y: pos.y, s: pos.s, r: 0 }); aterrizar(); await espera(650);
    pose('hola-grande'); gesto();
    await decir('¡Hola! Me llamo Arandu AI.', 'izq');
    await decir('Soy el asistente de inteligencia artificial creado por los genios de AXENTRA.', 'izq');
    pose('orgulloso'); gesto();
    await decir('(Son unos genios mis jefes 😎)', 'izq');
    callar();
    var nav = document.querySelector('[data-ar-menu]'), esBoton = false;
    if (nav && getComputedStyle(nav).display === 'none') {
      // En el celular el menú está escondido: Arandu señala el botón ☰
      nav = document.querySelector('.menu-boton'); esBoton = true;
      if (nav && getComputedStyle(nav).display === 'none') nav = null;
    }
    if (nav && !cortado) {
      var n = centroDe(nav); pose('vuela', true);
      await mover(esBoton ? { x: Math.min(n.x - 30, W - 80), y: n.r.bottom + 75, s: .6, r: 0 } : { x: n.x - n.r.width * .25, y: n.r.bottom + 150, s: .8, r: 0 }, 800);
      pose('senala-arriba'); aterrizar(); nav.classList.add('ar-resalta');
      var cab = esBoton && nav.closest('header'); if (cab) cab.classList.add('ar-sobre');
      await decir(esBoton ? '¿En qué te puedo ayudar? Tocá este botón de acá arriba y vas a ver todo lo que hacemos.' : '¿En qué te puedo ayudar? Acá arriba tenés el menú con todo lo que hacemos.', 'izq');
      nav.classList.remove('ar-resalta'); if (cab) cab.classList.remove('ar-sobre'); callar();
    } else if (!cortado) {
      pose('senala-arriba');
      await decir('¿En qué te puedo ayudar? En el menú de arriba tenés todo lo que hacemos.', 'izq'); callar();
    }
    mostrarBoton(true); var b = centroDe(boton);
    pose('vuela', true);
    await mover({ x: b.r.left - (chico ? 60 : 120), y: b.r.top - (chico ? 120 : 170), s: chico ? .75 : .85, r: 0 }, 850);
    pose('senala-abajo'); aterrizar(); boton.classList.add('ar-resalta');
    await decir('Y acá abajo podemos charlar: si tenés dudas sobre algo, escribime y te ayudo.', 'izq');
    boton.classList.remove('ar-resalta');
    if (!cortado && TEMA && TEMA.id === 'navidad' && M === 12 && D < 25) {
      pose('arbolito'); gesto();
      await decir('Mientras tanto, voy a adornar mi arbolito 🎄', 'izq');
      pose('pesebre');
      await decir('…y a armar el pesebre con flor de coco. ¡' + (faltanNavidad === 1 ? 'Mañana es' : 'Faltan ' + faltanNavidad + ' días para') + ' Navidad! Cualquier cosa, me escribís.', 'izq');
    } else if (!cortado) {
      pose(TEMA && TEMA.id === 'navidad' ? 'navidad' : 'hola-grande'); gesto();
      await decir(TEMA ? TEMA.frase() : 'Mientras tanto, me quedo por acá. Cualquier cosa, me escribís.', 'izq');
    }
    callar();
    pose('vuela', true);
    await mover({ x: b.x - b.r.width / 2 + 30, y: b.y, s: .15, r: 0 }, 700, 'ease-in');
    cerrarEscena(); boton.classList.add('llama');
    guardar('ar-visto', '1');
  }

  /* ---------- Teletransporte a otra página ---------- */
  async function teletransportar(url, nombre) {
    abrirEscena(true); cortado = false; saltar.classList.remove('visible');
    var W = innerWidth, H = innerHeight, b = centroDe(boton);
    pose('vuela', true); poner({ x: b.x, y: b.y, s: .2 });
    await mover({ x: W * .5, y: H * .45, s: 1.1, r: -6 }, 800);
    pose('hola-grande'); poner({ x: W * .5, y: H * .45, s: 1.1, r: 0 }); aterrizar(); gesto();
    await decir('¡Vamos a ' + nombre + '! Agarrate fuerte 🚀');
    callar(); pose('teletransporte'); await espera(450); await desarmar();
    // La llegada se anuncia solo si el destino es de este mismo sitio (no al ir a BalantIA u otro dominio)
    var mismoSitio = true; try { mismoSitio = new URL(url, location.href).origin === location.origin; } catch (e) {}
    if (mismoSitio) guardar('ar-llegada', nombre); location.href = url;
  }
  async function llegar(nombre) {
    abrirEscena(false); mostrarBoton(false);
    var W = innerWidth, H = innerHeight, chico = W < 700;
    pose('teletransporte'); poner({ x: chico ? W * .5 : W * .7, y: chico ? H * .4 : H * .45, s: 1.05 });
    await Promise.all([armar(), espera(200)]);
    pose('aterriza'); aterrizar(); await espera(500);
    pose('hola-grande'); gesto();
    await decir('¡Llegamos a ' + nombre + '!', 'izq');
    pose('orgulloso');
    await decir('Te dejo para que la recorras: es muy buena y práctica.', 'izq');
    pose('senala-abajo');
    await decir('Cualquier cosa, me escribís en el chat de la esquina. ¡Bai! 👋', 'izq');
    callar(); pose('vuela-lado', true);
    await mover({ x: pos.x - 30, y: pos.y + 10, s: 1, r: 4 }, 280);
    await mover({ x: W + 400, y: pos.y - 120, s: .9, r: -8 }, 1000, 'cubic-bezier(.5,0,.8,.4)');
    cerrarEscena(); boton.classList.add('llama');
  }

  /* ---------- Chat guiado ---------- */
  var boton = document.createElement('button'); boton.type = 'button'; boton.className = 'ar-chat-boton'; boton.setAttribute('aria-label', 'Chatear con Arandu AI');
  boton.innerHTML = '<span class="ar-cara">' + GORRO_MINI + '<img alt="" src="' + IMG('chat') + '"><i class="ar-punto"></i>' + ARBOL + '</span><span class="ar-txt">¿Te ayudo?</span>';
  var chat = document.createElement('section'); chat.className = 'ar-chat'; chat.setAttribute('aria-label', 'Chat con Arandu AI');
  chat.innerHTML = '<header class="ar-chat-cab"><img alt="" src="' + IMG('chat') + '"><div><b>Arandu AI</b><small>Asistente de AXENTRA · en línea</small></div><button type="button" aria-label="Cerrar el chat">✕</button></header>' +
    '<div class="ar-msgs" aria-live="polite"></div><form class="ar-escribir"><input type="text" placeholder="Escribí tu consulta…" aria-label="Tu consulta" maxlength="300"><button type="submit">Enviar</button></form>' +
    '<p class="ar-chat-pie">Respuestas automáticas de Arandu AI. Para algo puntual te atiende una persona.</p>';
  var msgs = chat.querySelector('.ar-msgs'), entrada = chat.querySelector('input');
  function mostrarBoton(v) { boton.classList.toggle('visible', v); }

  var R = BASE; // raíz del sitio, para los enlaces
  var TEMAS = {
    inicio: { t: '¡Hola! Soy Arandu AI 👋 ¿En qué te ayudo?', o: ['axentra', 'odoo', 'balantia', 'academy', 'urgente', 'persona'] },
    axentra: { t: 'Bienvenido al AXENTRAVERSO 😄 AXENTRA AI Paraguay es una empresa de inteligencia artificial y sistemas. Creamos soluciones con IA, implementamos Odoo como Official Partner y enseñamos a usar la IA en AXENTRA AI Academy.', o: ['odoo', 'balantia', 'academy', 'arandu'] },
    odoo: { t: 'Implementamos Odoo, el sistema que une todas las áreas de tu empresa. Primero entendemos cómo trabajás y dejamos tus procesos por escrito; después configuramos Odoo, con la contabilidad y la factura electrónica SIFEN para la DNIT, y la nómina con IPS.', l: ['odoo.html', 'Gestión con Odoo'], o: ['persona', 'balantia'] },
    balantia: { t: 'BalantIA son agentes contables para estudios: todos tus clientes en un solo lugar, con comprobantes, impuestos, contabilidad y vencimientos de la DNIT. El agente hace lo repetitivo; el contador revisa y firma.', l: ['https://balantia.axentra-ai.com.py', 'BalantIA'], o: ['persona', 'academy'] },
    academy: { t: 'En AXENTRA AI Academy aprendés a usar la IA en tu día a día y en tu empresa: el AI Roadmap (3 niveles, 6 meses), AI for Industries (2 meses por rubro), AI Quick Solution y AI for You.', l: ['academy/index.html', 'AXENTRA AI Academy'], o: ['persona', 'urgente'] },
    urgente: { t: 'Para lo urgente está AI Quick Solution: nos contás el problema, lo bajamos a tierra y lo resolvemos con IA, rápido.', o: ['persona'] },
    arandu: { t: 'Soy la IA de AXENTRA. En los proyectos escucho las entrevistas, las transcribo y ordeno lo que cuenta tu equipo. Y acá en la página te guío 😊', o: ['presentacion', 'axentra'] },
    precio: { t: 'Los precios se arman según lo que necesita cada empresa. Te paso con una persona del equipo y lo vemos juntos.', o: ['persona'] },
    persona: { t: 'Dale, te paso con una persona del equipo por WhatsApp.', wa: 'Hola, vengo de la página de AXENTRA y quiero hacer una consulta.' }
  };
  var ETIQ = { axentra: '¿Qué es AXENTRA?', odoo: 'Quiero implementar Odoo', balantia: '¿Qué es BalantIA?', academy: 'Cursos de IA', urgente: 'Tengo algo urgente', persona: 'Hablar con una persona', arandu: '¿Quién sos, Arandu?', presentacion: 'Ver tu presentación de nuevo' };
  function burbuja(html, quien) { var d = document.createElement('div'); d.className = 'ar-msg ' + quien; d.innerHTML = html; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  async function responder(k, consulta) {
    var tema = TEMAS[k], e = burbuja('<i></i><i></i><i></i>', 'bot escribe'); await espera(700); e.remove();
    var html = esc(tema.t), ops = document.createElement('div'); ops.className = 'ar-opciones';
    if (tema.l) { var a = document.createElement('a'); a.href = /^https?:/.test(tema.l[0]) ? tema.l[0] : R + tema.l[0]; a.textContent = 'Ver ' + tema.l[1] + ' →'; a.setAttribute('data-teleporte', tema.l[1]); ops.appendChild(a); }
    var wa = tema.wa || (k === 'fuera' && consulta ? 'Hola, vengo de la página de AXENTRA. Mi consulta: ' + consulta : null);
    if (wa || k === 'urgente') {
      var w = document.createElement('a'); w.className = 'wa'; w.target = '_blank'; w.rel = 'noopener'; w.textContent = 'Escribir por WhatsApp';
      if (k === 'fuera' && consulta) {
        /* La consulta escrita no va en el enlace (las estadísticas registran los enlaces): se agrega recién al abrir WhatsApp */
        w.href = WA + '?text=' + encodeURIComponent('Hola, vengo de la página de AXENTRA y quiero hacer una consulta.');
        w.addEventListener('click', function (ev) { ev.preventDefault(); window.open(WA + '?text=' + encodeURIComponent(wa), '_blank', 'noopener'); });
      } else {
        w.href = WA + '?text=' + encodeURIComponent(wa || 'Hola, necesito algo urgente con IA (AI Quick Solution).');
      }
      ops.appendChild(w);
    }
    (tema.o || []).forEach(function (o) { var b = document.createElement('button'); b.type = 'button'; b.textContent = ETIQ[o]; b.dataset.tema = o; ops.appendChild(b); });
    var m = burbuja(html, 'bot'); if (ops.childNodes.length) m.appendChild(ops);
    msgs.scrollTop = msgs.scrollHeight;
  }
  TEMAS.fuera = { t: 'Todavía estoy aprendiendo y no quiero inventarte una respuesta. ¿Te paso con una persona del equipo? Le mando tu consulta tal cual.', o: ['axentra', 'odoo', 'balantia', 'academy'] };
  function adivinar(t) {
    t = t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (/precio|costo|cuanto|cotiz|tarifa|vale/.test(t)) return 'precio';
    if (/urgent|rapido|apuro|ya mismo|hoy/.test(t)) return 'urgente';
    if (/balant|estudio contable|contador|marangatu|vencimiento/.test(t)) return 'balantia';
    if (/odoo|erp|sistema|factura|sifen|dnit|contab|inventario|nomina|sueldo|ips|implement/.test(t)) return 'odoo';
    if (/curso|academ|aprend|capacit|clase|roadmap|ensen|taller/.test(t)) return 'academy';
    if (/arandu|quien sos|que sos|robot|bot/.test(t)) return 'arandu';
    if (/persona|humano|asesor|whats|llam|contact|hablar/.test(t)) return 'persona';
    if (/axentra|empresa|quienes son|que hacen|servicio/.test(t)) return 'axentra';
    if (/^(hola|buen|hey|que tal)/.test(t)) return 'inicio';
    return 'fuera';
  }
  var iniciado = false;
  function abrirChat() { chat.classList.add('abierto'); boton.classList.remove('llama'); if (!iniciado) { iniciado = true; responder('inicio'); } setTimeout(function () { entrada.focus({ preventScroll: true }); }, 300); }
  function cerrarChat() { chat.classList.remove('abierto'); boton.focus({ preventScroll: true }); }
  boton.addEventListener('click', function () { chat.classList.contains('abierto') ? cerrarChat() : abrirChat(); });
  chat.querySelector('.ar-chat-cab button').addEventListener('click', cerrarChat);
  chat.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-tema]'); if (!b) return;
    burbuja(esc(b.textContent), 'yo');
    if (b.dataset.tema === 'presentacion') { cerrarChat(); if (document.querySelector('[data-ar-portada]')) presentar(); else responder('inicio'); return; }
    responder(b.dataset.tema);
  });
  chat.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault(); var t = entrada.value.trim(); if (!t) return; entrada.value = '';
    burbuja(esc(t), 'yo'); responder(adivinar(t), t);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && chat.classList.contains('abierto')) cerrarChat(); });

  /* ---------- Enlaces que teletransportan ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-teleporte]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); if (chat.classList.contains('abierto')) cerrarChat();
    teletransportar(a.href, a.getAttribute('data-teleporte'));
  });

  /* ---------- Arranque ---------- */
  function iniciar() {
    document.body.appendChild(escena); document.body.appendChild(saltar); document.body.appendChild(pix);
    document.body.appendChild(boton); document.body.appendChild(chat);
    var llegada = leer('ar-llegada');
    if (llegada) { guardar('ar-llegada', null); setTimeout(function () { llegar(llegada); }, 300); }
    else if (document.querySelector('[data-ar-portada]') && !leer('ar-visto')) setTimeout(presentar, 900);
    else setTimeout(function () { mostrarBoton(true); }, 600);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.Arandu = { presentar: presentar, abrirChat: abrirChat };
})();
