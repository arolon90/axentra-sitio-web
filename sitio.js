/* Comportamiento general del sitio de AXENTRA */
(function () {
  document.documentElement.classList.add('js');
  var barra = document.querySelector('.barra');
  function sol() { if (barra) barra.classList.toggle('solida', scrollY > 40 || !document.querySelector('.portada')); }
  addEventListener('scroll', sol, { passive: true }); sol();
  var els = [].slice.call(document.querySelectorAll('.entra'));
  if ('IntersectionObserver' in window) {
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); o.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { o.observe(e); });
  } else els.forEach(function (e) { e.classList.add('visto'); });
  // Cerrar el menú del celular al elegir una opción
  [].forEach.call(document.querySelectorAll('.barra nav a'), function (a) { a.addEventListener('click', function () { var t = document.getElementById('menu'); if (t) t.checked = false; }); });
})();

/* Submenús: se abren al pasar el mouse o al tocar; se cierran al tocar afuera */
(function () {
  var subs = [].slice.call(document.querySelectorAll('.sub'));
  subs.forEach(function (s) {
    var b = s.querySelector('.sub-boton');
    b.addEventListener('click', function (e) { e.stopPropagation(); var a = !s.classList.contains('abierto'); subs.forEach(function (x) { x.classList.remove('abierto'); x.querySelector('.sub-boton').setAttribute('aria-expanded', 'false'); }); s.classList.toggle('abierto', a); b.setAttribute('aria-expanded', a); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.sub')) subs.forEach(function (x) { x.classList.remove('abierto'); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') subs.forEach(function (x) { x.classList.remove('abierto'); }); });
})();

/* AXENTRAVERSO: todo el recorrido a la vista; se resalta un paso cada 6 segundos.
   Tocar un paso lo elige; pasar el mouse pausa. */
(function () {
  var z = document.querySelector('.historia'); if (!z) return;
  var caps = [].slice.call(z.querySelectorAll('.h-cap')), ns = [].slice.call(z.querySelectorAll('.h-nodo')), linea = z.querySelector('.h-linea-luz'), barra = z.querySelector('.h-tiempo i');
  var n = caps.length, act = 0, T = 4000, reloj = null, visible = false, quieto = false;
  function elegir(k) {
    act = (k + n) % n;
    caps.forEach(function (c, i) { c.classList.toggle('on', i === act); c.classList.toggle('antes', i < act); });
    ns.forEach(function (b, i) { b.classList.toggle('on', i === act); b.classList.toggle('hecho', i < act); b.setAttribute('aria-current', i === act ? 'step' : 'false'); });
    if (linea) linea.style.setProperty('--av', (act / (n - 1) * 100) + '%');
    if (barra) { barra.style.animation = 'none'; void barra.offsetWidth; barra.style.animation = ''; }
    programar();
  }
  function programar() { clearTimeout(reloj); if (visible && !quieto) reloj = setTimeout(function () { elegir(act + 1); }, T); }
  ns.forEach(function (b, i) { b.addEventListener('click', function () { elegir(i); }); b.addEventListener('mouseenter', function () { quieto = true; z.classList.add('pausa'); if (i !== act) elegir(i); clearTimeout(reloj); }); b.addEventListener('focus', function () { if (i !== act) elegir(i); }); });
  var mapa = z.querySelector('.h-mapa'); if (mapa) mapa.addEventListener('mouseleave', function () { quieto = false; z.classList.remove('pausa'); programar(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; z.classList.toggle('visible', visible); programar(); }, { threshold: .4 }).observe(z);
  else visible = true;
  elegir(0);
})();

/* Red neuronal de la portada: puntos que se conectan y se acercan al mouse */
(function () {
  var c = document.querySelector('canvas.red'); if (!c || !c.getContext) return;
  var x = c.getContext('2d'), w, h, d = Math.min(devicePixelRatio || 1, 2), ns = [], mx = -999, my = -999, vis = true;
  function medir() { var r = c.getBoundingClientRect(); w = r.width; h = r.height; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); }
  medir(); var N = w < 700 ? 50 : 120, D = w < 700 ? 140 : 190;
  for (var i = 0; i < N; i++) ns.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5, r: 1.8 + Math.random() * 3.2, c: Math.random() < .5 ? '0,86,255' : '0,196,224' });
  var p = c.parentNode;
  p.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  p.addEventListener('pointerleave', function () { mx = my = -999; });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(c);
  (function f() {
    requestAnimationFrame(f); if (!vis || document.hidden) return;
    x.clearRect(0, 0, w, h);
    for (var k = 0; k < ns.length; k++) {
      var a = ns[k]; a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1;
      var dx = mx - a.x, dy = my - a.y, dd = dx * dx + dy * dy; if (dd < 90000) { a.x += dx * .007; a.y += dy * .007; }
      for (var l = k + 1; l < ns.length; l++) { var b = ns[l], ex = a.x - b.x, ey = a.y - b.y, e2 = ex * ex + ey * ey; if (e2 < D * D) { x.strokeStyle = 'rgba(0,150,245,' + (.42 * (1 - Math.sqrt(e2) / D)) + ')'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } }
      if (dd < 90000) { var fz = Math.pow(1 - Math.sqrt(dd) / 300, .6); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(mx, my); x.strokeStyle = 'rgba(0,196,224,' + (.35 * fz) + ')'; x.lineWidth = 6 + fz * 6; x.stroke(); x.strokeStyle = 'rgba(210,250,255,' + fz + ')'; x.lineWidth = 2 + fz * 1.6; x.stroke(); x.fillStyle = 'rgba(191,246,255,' + fz + ')'; x.beginPath(); x.arc(a.x, a.y, a.r + 2.5, 0, 6.2832); x.fill(); x.lineWidth = 1.4; }
      x.fillStyle = 'rgba(' + a.c + ',.95)'; x.beginPath(); x.arc(a.x, a.y, a.r, 0, 6.2832); x.fill();
    }
    if (mx > -900) { var g = x.createRadialGradient(mx, my, 0, mx, my, 40); g.addColorStop(0, 'rgba(191,246,255,.9)'); g.addColorStop(1, 'rgba(0,196,224,0)'); x.fillStyle = g; x.beginPath(); x.arc(mx, my, 40, 0, 6.2832); x.fill(); }
  })();
  addEventListener('resize', medir);
})();

/* Botón "Entrá al universo": baja deslizando */
(function () {
  var a = document.querySelector('.bajar2'); if (!a) return;
  a.addEventListener('click', function (e) {
    var t = document.getElementById('universo'); if (!t) return; e.preventDefault();
    var y0 = scrollY, y1 = t.getBoundingClientRect().top + scrollY, dd = y1 - y0, t0 = null;
    document.documentElement.style.scrollBehavior = 'auto';
    (function paso(ts) { if (t0 === null) t0 = ts; var q = Math.min(1, (ts - t0) / 1600), e2 = q < .5 ? 16 * Math.pow(q, 5) : 1 - Math.pow(-2 * q + 2, 5) / 2; scrollTo({ top: y0 + dd * e2, behavior: 'instant' }); if (q < 1) requestAnimationFrame(paso); })(performance.now());
  });
})();

/* Carrusel de la tarjeta de la Academy */
(function () {
  [].forEach.call(document.querySelectorAll('.vis-carr'), function (v) {
    var sl = [].slice.call(v.querySelectorAll('.slide')), bs = [].slice.call(v.querySelectorAll('.carr-puntos button')), k = 0, t;
    function ir(i) { k = (i + sl.length) % sl.length; sl.forEach(function (s, j) { s.classList.toggle('on', j === k); }); bs.forEach(function (b, j) { b.classList.toggle('on', j === k); }); clearTimeout(t); t = setTimeout(function () { ir(k + 1); }, 4000); }
    bs.forEach(function (b, j) { b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); ir(j); }); });
    // Deslizar con el dedo (o arrastrar con el mouse) cambia de imagen
    var x0 = null, y0 = 0;
    v.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    v.addEventListener('pointerup', function (e) {
      if (x0 === null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) ir(k + (dx < 0 ? 1 : -1));
    });
    v.addEventListener('pointercancel', function () { x0 = null; });
    v.addEventListener('dragstart', function (e) { e.preventDefault(); });
    ir(0);
  });
})();
