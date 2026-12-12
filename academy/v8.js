/* AXENTRA AI Academy · v8. Sin JavaScript todo se ve completo y quieto. */
(function () {
  var raiz = document.documentElement; raiz.classList.add('js');
  var pausa = false;

  // Carrusel 3D: anillo redondo de 8 tarjetas (las 4 soluciones dos veces), con inercia, resorte e inclinación al arrastrar
  var car = document.getElementById('carrusel'), rueda = document.getElementById('rueda');
  if (car) (function () {
  var base = [].slice.call(rueda.querySelectorAll('.panel'));
  base.forEach(function (p) { var c = p.cloneNode(true); c.classList.add('copia'); c.setAttribute('aria-hidden', 'true'); c.inert = true; rueda.appendChild(c); });
  var paneles = [].slice.call(rueda.querySelectorAll('.panel')), n = paneles.length, paso = 360 / n, nb = base.length;
  var puntos = [].slice.call(document.querySelectorAll('.puntos button'));
  var ang = 0, obj = 0, vel = 0, incl = 0, inclObj = 0, ultimo = 0, quieto = 0;
  function radio() { var w = rueda.offsetWidth; var r = (w / 2) / Math.tan(Math.PI / n) + 30; rueda.style.setProperty('--r', r + 'px'); }
  paneles.forEach(function (p, i) { p.style.setProperty('--a', (i * paso) + 'deg'); });
  radio(); window.addEventListener('resize', radio);
  function actual() { return ((Math.round(-ang / paso) % nb) + nb) % nb; }
  function pintar() {
    rueda.style.transform = 'translateZ(calc(var(--r) * -1)) rotateX(' + (-6 + incl) + 'deg) rotateY(' + ang + 'deg)';
    var a = actual(), frente = ((Math.round(-ang / paso) % n) + n) % n;
    if (frente !== ultimoFrente) { ultimoFrente = frente; paneles.forEach(function (p, i) { var d = Math.min((i - frente + n) % n, (frente - i + n) % n); p.classList.toggle('frente', d === 0); p.classList.toggle('lejos', d >= 2); }); }
    puntos.forEach(function (b, i) { b.setAttribute('aria-current', i === a); });
    base.forEach(function (p, i) { p.inert = i !== a; p.setAttribute('aria-hidden', i !== a); });
  }
  var arrastre = null, pintado = false, ultimoFrente = -1;
  function bucle(t) {
    var dt = Math.min((t - ultimo) / 16.7 || 1, 3); ultimo = t;
    if (!arrastre) {
      if (Math.abs(vel) > .02) { obj = ang + vel * 14; vel = 0; obj = Math.round(obj / paso) * paso; }
      ang += (obj - ang) * .085 * dt;
      inclObj = 0;
      if (!pausa && !document.hidden && !car.matches(':hover')) { quieto += dt; if (quieto > 250) { quieto = 0; obj -= paso; } }
    }
    incl += (inclObj - incl) * .12 * dt;
    var mueve = arrastre || Math.abs(obj - ang) > .02 || Math.abs(inclObj - incl) > .02;
    if (mueve || !pintado) { pintar(); pintado = !mueve; }
    requestAnimationFrame(bucle);
  }
  function ir(d) { obj = Math.round(obj / paso) * paso - d * paso; quieto = 0; }
  document.getElementById('ant').addEventListener('click', function () { ir(-1); });
  document.getElementById('sig').addEventListener('click', function () { ir(1); });
  puntos.forEach(function (b, i) { b.addEventListener('click', function () { var d = i - actual(); if (d > nb / 2) d -= nb; if (d < -nb / 2) d += nb; ir(d); }); });
  car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') ir(1); if (e.key === 'ArrowLeft') ir(-1); });
  car.addEventListener('pointerdown', function (e) {
    if (e.target.closest('a,button')) return;
    arrastre = { x: e.clientX, y: e.clientY, a: ang, t: performance.now(), px: e.clientX };
    car.classList.add('arrastrando'); car.setPointerCapture(e.pointerId);
  });
  car.addEventListener('pointermove', function (e) {
    if (!arrastre) return;
    var now = performance.now(), dx = e.clientX - arrastre.x, dy = e.clientY - arrastre.y;
    ang = arrastre.a + dx * .28; obj = ang;
    inclObj = Math.max(-22, Math.min(22, -dy * .12));
    vel = (e.clientX - arrastre.px) * .28 / Math.max((now - arrastre.t) / 16.7, 1);
    arrastre.px = e.clientX; arrastre.t = now;
  });
  function soltar() { if (!arrastre) return; arrastre = null; car.classList.remove('arrastrando'); quieto = 0; }
  car.addEventListener('pointerup', soltar); car.addEventListener('pointercancel', soltar);
  requestAnimationFrame(bucle);
  })();

  // Ola de puntos de luz en 3D (portada oscura). Reacciona al mouse.
  var c = document.querySelector('canvas.chispas');
  if (c && c.getContext) {
    var x = c.getContext('2d'), w, h, dpr = Math.min(window.devicePixelRatio || 1, 2), t = 0, mx = 0, my = 0, tx = 0, ty = 0;
    var medir = function () { var r = c.getBoundingClientRect(); w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    medir();
    var COL = w < 700 ? 46 : 90, FIL = w < 700 ? 26 : 36;
    var portada = c.parentNode;
    portada.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; });
    var visible = true, salto = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(c);
    var cuadro = function () {
      salto = !salto; if (salto || !visible || document.hidden) { requestAnimationFrame(cuadro); return; }
      if (!pausa) t += .028 + (window.__viaje || 0) * .22; if (window.__viaje > 0) window.__viaje = Math.max(0, window.__viaje - .012);
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      x.clearRect(0, 0, w, h);
      var cx = w / 2, hor = h * (.56 + my * .05), foco = Math.max(w, 900) * .9;
      for (var f = 0; f < FIL; f++) {
        var z = .55 * Math.pow(1.105, f);                       // profundidad
        var prev = null;
        for (var k = 0; k < COL; k++) {
          var u = (k / (COL - 1) - .5) * 2;          // -1..1
          var X = u * (7 + z * 1.6) + mx * 3;
          var Y = Math.sin(u * 3 + t + f * .35) * .9 + Math.cos(f * .45 - t * .8 + u * 2) * .7 + (u - mx) * (u - mx) * -.3;
          var px = cx + X * foco / (z * 10), py = hor + (3.6 - Y * 2.1) * foco / (z * 10) * .42;
          var cerca = 1 - f / FIL;
          var alto = (Y + 1.6) / 3.2;                 // 0..1
          var a = Math.min(1, .15 + cerca * .75 + (window.__viaje || 0) * .3);
          var r = .6 + cerca * 1.9;
          var col = alto > .62 ? '0,196,224' : (alto > .35 ? '64,140,255' : '0,86,255');
          if (prev && f % 2 === 0) { x.strokeStyle = 'rgba(' + col + ',' + (a * .25) + ')'; x.lineWidth = .7; x.beginPath(); x.moveTo(prev[0], prev[1]); x.lineTo(px, py); x.stroke(); }
          x.fillStyle = 'rgba(' + col + ',' + a + ')';
          x.fillRect(px - r / 2, py - r / 2, r, r);
          prev = [px, py];
        }
      }
      requestAnimationFrame(cuadro);
    };
    window.addEventListener('resize', medir); cuadro();
  }

  // Pausa de todo
  var bp = document.getElementById('pausa');
  if (bp) bp.addEventListener('click', function () { pausa = !pausa; raiz.classList.toggle('en-pausa', pausa); bp.setAttribute('aria-pressed', pausa); bp.textContent = pausa ? '▶' : 'II'; });

  // Entradas al bajar
  var els = [].slice.call(document.querySelectorAll('.entra, .pila'));
  if ('IntersectionObserver' in window) {
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); o.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 80 + 'ms'; o.observe(el); });
  } else els.forEach(function (el) { el.classList.add('visto'); });
})();

/* Historia por eras: el año y la era de la izquierda siguen al hito que estás leyendo */
(function () {
  var hitos = [].slice.call(document.querySelectorAll('.hito2'));
  if (!hitos.length || !('IntersectionObserver' in window)) return;
  var anio = document.getElementById('hf-anio'), era = document.getElementById('hf-era'), prog = document.getElementById('hf-progreso');
  var o = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      hitos.forEach(function (h) { h.classList.toggle('activo', h === e.target); });
      anio.textContent = e.target.dataset.anio; era.textContent = 'Era ' + e.target.dataset.era;
      prog.style.width = ((hitos.indexOf(e.target) + 1) / hitos.length * 100) + '%';
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  hitos.forEach(function (h) { o.observe(h); });
})();

/* Industrias: la tarjeta se inclina en 3D siguiendo al mouse */
(function () {
  if (!matchMedia('(hover: hover)').matches || false) return;
  [].forEach.call(document.querySelectorAll('.ind3'), function (c) {
    c.addEventListener('pointermove', function (e) {
      if (document.body.classList.contains('en-pausa')) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = 'rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 12) + 'deg) translateY(-6px)';
    });
    c.addEventListener('pointerleave', function () { c.style.transform = ''; });
  });
})();

/* Ofrecemos: acordeón de luz. Se abre al pasar el mouse, tocar o con teclado; avanza solo y despacio hasta que la persona interactúa */
(function () {
  var caja = document.getElementById('opciones'); if (!caja) return;
  var ops = [].slice.call(caja.querySelectorAll('.op')), actual = 0, auto = true, T = 7000, reloj = null;
  var quieto = false, conMouse = matchMedia('(hover: hover)').matches;
  function abrir(i, porPersona) {
    if (porPersona) { auto = false; clearTimeout(reloj); }
    actual = i;
    ops.forEach(function (o, k) { var a = k === i; o.classList.toggle('abierta', a); o.classList.remove('corre'); o.setAttribute('aria-expanded', a); });
    if (auto && !quieto) { void ops[i].offsetWidth; ops[i].style.setProperty('--t', T + 'ms'); ops[i].classList.add('corre'); programar(); }
  }
  function programar() { clearTimeout(reloj); reloj = setTimeout(function () {
    if (document.documentElement.classList.contains('en-pausa') || !visible) { programar(); return; }
    abrir((actual + 1) % ops.length); }, T); }
  var visible = false;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(caja); else visible = true;
  ops.forEach(function (o, k) {
    if (conMouse) o.addEventListener('mouseenter', function () { if (k !== actual || auto) abrir(k, true); });
    o.addEventListener('click', function (e) { if (k !== actual) { e.preventDefault(); abrir(k, true); } });
    o.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { if (e.target === o) { e.preventDefault(); abrir(k, true); } }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); ops[(k + 1) % ops.length].focus(); abrir((k + 1) % ops.length, true); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); var p = (k + ops.length - 1) % ops.length; ops[p].focus(); abrir(p, true); }
    });
    o.addEventListener('pointermove', function (e) { var r = o.getBoundingClientRect(); o.style.setProperty('--mx', (e.clientX - r.left) + 'px'); o.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
  abrir(0);
})();

/* Menú Productos: se abre con clic y se cierra al tocar afuera o con Escape */
(function () {
  var p = document.querySelector('.prod'); if (!p) return;
  var b = p.querySelector('.prod-boton');
  function poner(v) { p.classList.toggle('abierto', v); b.setAttribute('aria-expanded', v); }
  b.addEventListener('click', function (e) { e.stopPropagation(); poner(!p.classList.contains('abierto')); });
  document.addEventListener('click', function (e) { if (!p.contains(e.target)) poner(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { poner(false); } });
})();

/* Portada: las cifras cuentan hasta su valor al aparecer */
(function () {
  var cs = [].slice.call(document.querySelectorAll('.cifras b[data-n]')); if (!cs.length) return;
  if (false) return;
  cs.forEach(function (b) { b.textContent = '0'; });
  var hecho = false;
  function contar() { if (hecho) return; hecho = true; var t0 = performance.now();
    (function paso(t) { var p = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - p, 3);
      cs.forEach(function (b) { b.textContent = Math.round(+b.dataset.n * e); });
      if (p < 1) requestAnimationFrame(paso); })(t0); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { setTimeout(contar, 700); o.disconnect(); } }).observe(cs[0]); else contar();
})();

/* Bajada suave con efecto: el botón hace una onda y la página se desliza con aceleración y frenado */
(function () {
  var quieto = false;
  function alto() { var b = document.querySelector('.barra'); return b ? b.getBoundingClientRect().height : 0; }
  function ir(destino, ms) {
    var y0 = scrollY, y1 = destino.getBoundingClientRect().top + scrollY - alto() + 2, d = y1 - y0, t0 = null;
    if (quieto) { scrollTo(0, y1); return; }
    document.documentElement.style.scrollBehavior = 'auto'; document.body.style.scrollBehavior = 'auto';
    destino.classList.add('llegando');
    if (d > 200) {
      window.__viaje = 1;
      
      var bar = document.createElement('i'); bar.className = 'barrido'; bar.style.animationDuration = ms + 'ms'; document.body.appendChild(bar);
      setTimeout(function () { bar.remove(); }, ms + 100);
    }
    (function paso(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 16 * Math.pow(p, 5) : 1 - Math.pow(-2 * p + 2, 5) / 2;
      scrollTo({ top: y0 + d * e, behavior: 'instant' });
      if (p < 1) requestAnimationFrame(paso); else { destino.classList.remove('llegando');  }
    })(performance.now());
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href'), i = h.indexOf('#'); if (i < 0) return;
    var pag = h.slice(0, i), id = h.slice(i + 1);
    var aqui = !pag || location.pathname.split('/').pop() === pag || (pag === 'index.html' && /\/$|index\.html$|vista-previa/.test(location.pathname));
    var destino = id && document.getElementById(id);
    if (!aqui || !destino) return;
    e.preventDefault();
    if (a.classList.contains('bajar')) { a.classList.remove('onda'); void a.offsetWidth; a.classList.add('onda'); }
    ir(destino, 2000);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  });
  // Si se llega desde otra página con #ofrecemos, se baja con el mismo efecto
  if (location.hash.length > 1) { var d0 = document.getElementById(location.hash.slice(1)); if (d0) { scrollTo(0, 0); addEventListener('load', function () { setTimeout(function () { ir(d0, 2000); }, 250); }); } }
})();



/* Insignias: giran siguiendo el mouse, una vuelta completa al tocarlas, y muestran qué hiciste y qué aprendiste */
(function () {
  var meds = [].slice.call(document.querySelectorAll('.medalla')); if (!meds.length) return;
  var infos = [].slice.call(document.querySelectorAll('.med-info'));
  function elegir(k) {
    meds.forEach(function (m, i) { m.classList.toggle('activa', i === k); m.setAttribute('aria-pressed', i === k); });
    infos.forEach(function (n, i) { n.classList.toggle('activa', i === k); });
  }
  meds.forEach(function (m, k) {
    var g = m.querySelector('.med-giro'), luz = m.querySelector('.med-luz');
    m.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') elegir(k); });
    m.addEventListener('pointermove', function (e) {
      if (g.classList.contains('vuelta')) return;
      var r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      g.style.transform = 'rotateY(' + (x * 50) + 'deg) rotateX(' + (-y * 40) + 'deg) scale(1.06)';
      luz.style.setProperty('--lx', (x + .5) * 100 + '%'); luz.style.setProperty('--ly', (y + .5) * 100 + '%');
    });
    m.addEventListener('pointerleave', function () { g.style.transform = ''; });
    m.addEventListener('click', function () {
      elegir(k); g.style.transform = ''; g.classList.remove('vuelta'); void g.offsetWidth; g.classList.add('vuelta');
    });
    g.addEventListener('animationend', function () { g.classList.remove('vuelta'); });
  });
})();

/* ¿Qué hacés en cada nivel?: pestañas por nivel y semanas que se recorren */
(function () {
  var tabs = [].slice.call(document.querySelectorAll('.nq-tab')); if (!tabs.length) return;
  var paneles = [].slice.call(document.querySelectorAll('.nq-panel'));
  function semana(panel, s) {
    [].forEach.call(panel.querySelectorAll('.sem'), function (b, i) { b.classList.toggle('activa', i === s); b.classList.toggle('hecha', i < s); b.setAttribute('aria-pressed', i === s); });
    [].forEach.call(panel.querySelectorAll('.sem-det'), function (d, i) { d.classList.toggle('activa', i === s); });
    var r = panel.querySelector('.ruta-relleno'); if (r) r.style.setProperty('--av', (s / 7 * 100) + '%');
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x, i) { x.classList.toggle('activa', i === k); x.setAttribute('aria-selected', i === k); });
      paneles.forEach(function (p, i) { p.classList.toggle('activa', i === k); });
    });
  });
  paneles.forEach(function (p) {
    semana(p, 0);
    [].forEach.call(p.querySelectorAll('.sem'), function (b, i) {
      b.addEventListener('click', function () { semana(p, i); });
      b.addEventListener('mouseenter', function () { if (matchMedia('(hover: hover)').matches) semana(p, i); });
    });
  });
})();

/* Visor 3D de las medallas: se abre al tocar una medalla, gira sola y se puede girar y acercar */
(function () {
  var disparadores = [].slice.call(document.querySelectorAll('.medalla, .abre-medalla')); if (!disparadores.length) return;
  var MED = [
    { k: 'essential', n: 'Essential', niv: 'Nivel 1 · Inducción · Meses 1 y 2' },
    { k: 'actions', n: 'Actions', niv: 'Nivel 2 · Intermedio · Meses 3 y 4' },
    { k: 'strategy', n: 'Strategy', niv: 'Nivel 3 · Avanzado · Meses 5 y 6' }
  ];
  var ANG = ['000', '030', '060', '090', '120', '150', '180', '210', '240', '270', '300', '330'];
  var infos = [].slice.call(document.querySelectorAll('.med-info'));
  var visor = document.createElement('div');
  visor.className = 'visor'; visor.hidden = true; visor.setAttribute('role', 'dialog'); visor.setAttribute('aria-modal', 'true'); visor.setAttribute('aria-label', 'Medalla en 3D');
  visor.innerHTML = '<div class="visor-caja"><button class="visor-cerrar" type="button" aria-label="Cerrar">×</button>' +
    '<button class="visor-nav ant" type="button" aria-label="Medalla anterior">←</button><button class="visor-nav sig" type="button" aria-label="Medalla siguiente">→</button>' +
    '<div class="visor-3d"></div><div class="visor-info"></div></div>';
  document.body.appendChild(visor);
  var zona = visor.querySelector('.visor-3d'), info = visor.querySelector('.visor-info'), actual = 0, antes = null, modelo = null;
  var hay3D = (function () { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  function cargarModelo() {
    if (modelo) return modelo;
    modelo = new Promise(function (ok, mal) {
      if (window.customElements && customElements.get('model-viewer')) return ok();
      var s = document.createElement('script'); s.type = 'module';
      s.src = 'https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js';
      s.onload = function () { customElements.whenDefined('model-viewer').then(ok); }; s.onerror = mal;
      document.head.appendChild(s); setTimeout(mal, 12000);
    });
    return modelo;
  }
  function fotos(m) { // respaldo: 12 fotos que giran al arrastrar
    var d = document.createElement('div'); d.className = 'giro-fotos'; d.setAttribute('aria-label', 'Medalla ' + m.n + ': arrastrá para girarla');
    var img = new Image(); img.alt = 'Medalla AXENTRA AI ' + m.n; img.src = 'img/medallas/' + m.k + '-000.webp'; d.appendChild(img);
    ANG.forEach(function (a) { new Image().src = 'img/medallas/' + m.k + '-' + a + '.webp'; });
    var i = 0, x0 = null, i0 = 0, zoom = 1, auto = setInterval(function () { if (x0 === null) { i = (i + 1) % 12; img.src = 'img/medallas/' + m.k + '-' + ANG[i] + '.webp'; } }, 260);
    d.addEventListener('pointerdown', function (e) { x0 = e.clientX; i0 = i; d.setPointerCapture(e.pointerId); });
    d.addEventListener('pointermove', function (e) { if (x0 === null) return; i = ((i0 + Math.round((e.clientX - x0) / 28)) % 12 + 12) % 12; img.src = 'img/medallas/' + m.k + '-' + ANG[i] + '.webp'; });
    d.addEventListener('pointerup', function () { x0 = null; });
    d.addEventListener('wheel', function (e) { e.preventDefault(); zoom = Math.min(2.2, Math.max(.7, zoom - e.deltaY * .0015)); img.style.transform = 'scale(' + zoom + ')'; }, { passive: false });
    d._parar = function () { clearInterval(auto); };
    return d;
  }
  function mostrar(k) {
    actual = (k + MED.length) % MED.length; var m = MED[actual];
    var viejo = zona.firstChild; if (viejo && viejo._parar) viejo._parar(); zona.innerHTML = '';
    var ayuda = document.createElement('p'); ayuda.className = 'visor-ayuda';
    if (hay3D) {
      ayuda.textContent = 'Arrastrá para girarla · rueda del mouse o dos dedos para acercar';
      var mv = document.createElement('model-viewer');
      mv.setAttribute('src', 'modelos/' + m.n + '.json'); mv.setAttribute('poster', 'img/medalla-' + m.k + '.webp');
      mv.setAttribute('alt', 'Medalla AXENTRA AI ' + m.n + ' en 3D');
      ['camera-controls', 'auto-rotate'].forEach(function (a) { mv.setAttribute(a, ''); });
      mv.setAttribute('auto-rotate-delay', '1500'); mv.setAttribute('camera-orbit', '0deg 80deg auto'); mv.setAttribute('rotation-per-second', '30deg');
      mv.setAttribute('shadow-intensity', '1'); mv.setAttribute('exposure', '1.1'); mv.setAttribute('environment-image', 'neutral');
      mv.setAttribute('interaction-prompt', 'none'); mv.setAttribute('touch-action', 'pan-y');
      mv.setAttribute('min-camera-orbit', 'auto auto 60%'); mv.setAttribute('max-camera-orbit', 'auto auto 180%');
      zona.appendChild(mv);
      mv.addEventListener('error', function () { var f = fotos(m); zona.innerHTML = ''; zona.appendChild(f); zona.appendChild(ayuda); ayuda.textContent = 'Arrastrá para girarla · rueda del mouse para acercar'; });
      cargarModelo().catch(function () { zona.innerHTML = ''; zona.appendChild(fotos(m)); zona.appendChild(ayuda); ayuda.textContent = 'Arrastrá para girarla · rueda del mouse para acercar'; });
    } else {
      zona.appendChild(fotos(m)); ayuda.textContent = 'Arrastrá para girarla · rueda del mouse para acercar';
    }
    zona.appendChild(ayuda);
    var src = infos[actual];
    info.innerHTML = src ? src.innerHTML : '<p class="med-niv">' + m.niv + '</p><h3>AXENTRA AI ' + m.n + '</h3>';
    var li = document.createElement('p'); li.className = 'visor-linkedin'; li.textContent = 'Medalla digital para mostrar en tu LinkedIn'; info.appendChild(li);
  }
  function abrir(k) {
    antes = document.activeElement; mostrar(k); visor.hidden = false;
    requestAnimationFrame(function () { visor.classList.add('abierto'); });
    document.documentElement.style.overflow = 'hidden'; visor.querySelector('.visor-cerrar').focus();
  }
  function cerrar() {
    visor.classList.remove('abierto'); document.documentElement.style.overflow = '';
    var viejo = zona.firstChild; if (viejo && viejo._parar) viejo._parar();
    setTimeout(function () { visor.hidden = true; zona.innerHTML = ''; }, 300);
    if (antes && antes.focus) antes.focus();
  }
  disparadores.forEach(function (d) {
    d.addEventListener('click', function () { abrir(+d.getAttribute('data-k') || 0); });
    d.addEventListener('pointerenter', function () { if (hay3D) cargarModelo().catch(function () {}); }, { once: true });
  });
  visor.querySelector('.visor-cerrar').addEventListener('click', cerrar);
  visor.querySelector('.ant').addEventListener('click', function () { mostrar(actual - 1); });
  visor.querySelector('.sig').addEventListener('click', function () { mostrar(actual + 1); });
  visor.addEventListener('click', function (e) { if (e.target === visor) cerrar(); });
  document.addEventListener('keydown', function (e) {
    if (visor.hidden) return;
    if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowRight') mostrar(actual + 1); if (e.key === 'ArrowLeft') mostrar(actual - 1);
  });
})();
