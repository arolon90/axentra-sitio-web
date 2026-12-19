/* Medición de visitas de AXENTRA AI: aviso de cookies, Google Analytics 4, Microsoft Clarity y Cloudflare Web Analytics.
 *
 * - Hasta que la persona toca "Aceptar" no se carga Google Analytics ni Clarity (no se guarda ninguna cookie).
 * - Cloudflare Web Analytics no usa cookies ni guarda la IP: cuenta las visitas de todos, también de quien rechaza.
 *   Con eso se calcula el % de aceptación (aceptaron en Google Analytics / visitas totales en Cloudflare).
 * - Nunca se manda lo que la persona escribe (formulario, chat): solo qué botón tocó y en qué página.
 * - El panel /admin no se mide. Fuera de axentra-ai.com.py (pruebas en la computadora) no se manda nada.
 * - Sin JavaScript no se mide nada y todos los enlaces siguen funcionando igual.
 *
 * Para marcar un botón con un nombre propio: <a href="..." data-evento="clic_mi_boton">.
 */
(function () {
  'use strict';

  var GA4 = 'G-XQ487SLLDM';
  var CLARITY = 'zvbqes9921';
  var CLOUDFLARE = 'bf985cb871664aef9432412d44992693'; // token público de Cloudflare Web Analytics
  var CLAVE = 'axentra-cookies'; // 'si' | 'no', en el navegador de cada visitante

  var w = window, doc = document;
  if (/^\/admin(\/|$)/.test(location.pathname)) return;

  var produccion = /(^|\.)axentra-ai\.com\.py$/.test(location.hostname);
  var raiz = (function () {
    var s = doc.currentScript && doc.currentScript.src;
    return s ? s.replace(/medicion\.js.*$/, '') : '/';
  })();

  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) { /* sin almacenamiento: se vuelve a preguntar */ } }
  function cargar(src, extra) {
    var s = doc.createElement('script'); s.async = true; s.src = src;
    if (extra) for (var k in extra) s.setAttribute(k, extra[k]);
    doc.head.appendChild(s);
  }

  /* ---------- Cloudflare: contador sin cookies, para todos ---------- */
  if (produccion && CLOUDFLARE) {
    cargar('https://static.cloudflareinsights.com/beacon.min.js', { type: 'module', 'data-cf-beacon': '{"token": "' + CLOUDFLARE + '"}' });
  }

  /* ---------- Google Analytics y Clarity: solo con permiso ---------- */
  var activo = false;
  function activar(recienAcepto) {
    if (activo || !produccion) return;
    activo = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    w.gtag('js', new Date());
    w.gtag('config', GA4, { allow_google_signals: false, allow_ad_personalization_signals: false });
    cargar('https://www.googletagmanager.com/gtag/js?id=' + GA4);

    w.clarity = w.clarity || function () { (w.clarity.q = w.clarity.q || []).push(arguments); };
    cargar('https://www.clarity.ms/tag/' + CLARITY);
    w.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });

    if (recienAcepto) evento('cookies_aceptadas', {});
  }

  function evento(nombre, datos) {
    if (!activo) return;
    datos = datos || {};
    if (w.gtag) w.gtag('event', nombre, datos);
    if (w.clarity) w.clarity('event', nombre);
  }

  /* ---------- Clics: WhatsApp, reunión, correo, academia, Arandu, fichas… ---------- */
  function textoDe(el) {
    var t = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
    return t.slice(0, 80);
  }
  function seccionDe(el) {
    var s = el.closest('section[id], header, footer, nav, [id]');
    if (!s) return '';
    return s.id || s.tagName.toLowerCase();
  }
  function clasificar(el) {
    var propio = el.getAttribute('data-evento');
    if (propio) return propio;
    var href = el.getAttribute('href') || '';
    var onclick = el.getAttribute('onclick') || '';
    if (/wa\.me|api\.whatsapp\.com|whatsapp:/i.test(href)) {
      return /reuni/i.test(decodeURIComponent(href.replace(/\+/g, ' '))) ? 'clic_agendar_reunion' : 'clic_whatsapp';
    }
    if (/^mailto:/i.test(href)) return 'clic_correo';
    if (/^tel:/i.test(href)) return 'clic_telefono';
    if (/Arandu\.abrirChat/.test(onclick)) return 'abrir_arandu';
    if (/balantia/i.test(href)) return 'clic_balantia';
    if (/academy\//i.test(href) && !/\/academy\//.test(location.pathname)) return 'clic_academy';
    if (el.closest('#clientes, .caso, .par, .logos, .z-logo')) return 'clic_ficha_cliente';
    if (/^https?:/i.test(href) && el.hostname && el.hostname !== location.hostname) return 'clic_externo';
    return el.tagName === 'BUTTON' || /^#/.test(href) || /^https?:|\.html|\/$/.test(href) ? 'clic_boton' : '';
  }
  doc.addEventListener('click', function (ev) {
    if (!activo) return;
    var el = ev.target && ev.target.closest ? ev.target.closest('a, button') : null;
    if (!el || el.closest('.ax-cookies')) return;
    var nombre = clasificar(el);
    if (!nombre) return;
    evento(nombre, { boton: textoDe(el), seccion: seccionDe(el) });
  }, true);

  /* Formulario de contacto: solo se cuenta que se envió, nunca lo que dice */
  doc.addEventListener('submit', function (ev) {
    var f = ev.target;
    if (f && f.id === 'formulario-contacto') evento('formulario_contacto', { seccion: 'contacto' });
  }, true);

  /* Hasta dónde baja la persona: 25, 50 y 75 % (el 90 % lo mide Google solo) */
  var marcas = [25, 50, 75];
  w.addEventListener('scroll', function () {
    if (!activo || !marcas.length) return;
    var alto = doc.documentElement.scrollHeight - w.innerHeight;
    if (alto <= 0) return;
    var pct = (w.scrollY / alto) * 100;
    while (marcas.length && pct >= marcas[0]) evento('profundidad_scroll', { porcentaje: marcas.shift() });
  }, { passive: true });

  /* ---------- Aviso de cookies ---------- */
  var CSS = '' +
    '.ax-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin-inline:auto;' +
    'background:#001F40;color:#EEF3F9;border:1px solid rgba(0,196,224,.45);border-radius:14px;padding:16px 18px;' +
    'box-shadow:0 12px 40px rgba(0,0,0,.35);font:400 .95rem/1.5 "AX Texto","Segoe UI",system-ui,sans-serif}' +
    '.ax-cookies p{margin:0 0 12px}' +
    '.ax-cookies a{color:#5FD6EC;text-decoration:underline}' +
    '.ax-cookies-botones{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}' +
    '.ax-cookies button{font-family:inherit;font-size:.95rem;font-weight:600;line-height:1;padding:11px 20px;border-radius:999px;cursor:pointer;min-height:44px;' +
    'border:1.5px solid #00C4E0;background:transparent;color:#EEF3F9}' +
    '.ax-cookies button.ax-si{background:#00C4E0;color:#001F40}' +
    '.ax-cookies button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.ax-cookies-pie a{color:inherit}' +
    '.ax-cookies-pref{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}' +
    'html.ax-cookies-abierto .ar-chat-boton,html.ax-cookies-abierto .wa-flotante{bottom:calc(var(--ax-cookies-alto,0px) + 28px)}' +
    '@media (max-width:480px){.ax-cookies-botones button{flex:1}}';

  var aviso = null, paddingOriginal = null, focoAnterior = null;
  /* Mientras el aviso está abierto, se deja lugar abajo para que no tape el final de la página */
  function hacerLugar() {
    if (!aviso || aviso.hidden) return;
    if (paddingOriginal === null) paddingOriginal = doc.body.style.paddingBottom;
    doc.body.style.paddingBottom = (aviso.offsetHeight + 32) + 'px';
    doc.documentElement.style.setProperty('--ax-cookies-alto', aviso.offsetHeight + 'px');
    doc.documentElement.classList.add('ax-cookies-abierto');
  }
  function cerrarAviso() {
    aviso.hidden = true;
    if (paddingOriginal !== null) { doc.body.style.paddingBottom = paddingOriginal; paddingOriginal = null; }
    doc.documentElement.classList.remove('ax-cookies-abierto');
    /* El foco vuelve a donde estaba (por ejemplo, al enlace "Preferencias de cookies") */
    if (focoAnterior && doc.contains(focoAnterior) && focoAnterior.focus) focoAnterior.focus();
    focoAnterior = null;
  }

  /* Borra las cookies de Google Analytics y Clarity cuando la persona pasa de Aceptar a Rechazar */
  function borrarCookies() {
    var nombres = doc.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); })
      .filter(function (n) { return /^(_ga|_ga_.+|_gid|_gat.*|_clck|_clsk|CLID|MUID)$/.test(n); });
    var partes = location.hostname.split('.'), dominios = [''];
    for (var i = 0; i < partes.length - 1; i++) dominios.push('.' + partes.slice(i).join('.'));
    nombres.forEach(function (n) {
      dominios.forEach(function (d) {
        doc.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  w.addEventListener('resize', hacerLugar);
  function mostrarAviso() {
    if (doc.activeElement && doc.activeElement !== doc.body) focoAnterior = doc.activeElement;
    if (aviso) { aviso.hidden = false; hacerLugar(); return; }
    if (!doc.getElementById('ax-cookies-css')) {
      var st = doc.createElement('style'); st.id = 'ax-cookies-css'; st.textContent = CSS; doc.head.appendChild(st);
    }
    aviso = doc.createElement('div');
    aviso.className = 'ax-cookies';
    aviso.setAttribute('role', 'region');
    aviso.setAttribute('aria-label', 'Aviso de cookies');
    aviso.innerHTML = '<p>Usamos cookies para contar las visitas y saber qué partes del sitio sirven más. ' +
      'No guardamos tu nombre ni tus datos personales. <a href="' + raiz + 'privacidad.html">Más información</a></p>' +
      '<div class="ax-cookies-botones"><button type="button" class="ax-no">Rechazar</button>' +
      '<button type="button" class="ax-si">Aceptar</button></div>';
    aviso.querySelector('.ax-si').addEventListener('click', function () {
      guardar('si'); cerrarAviso(); activar(true);
    });
    aviso.querySelector('.ax-no').addEventListener('click', function () {
      var antes = leer();
      guardar('no'); cerrarAviso();
      if (antes === 'si') { borrarCookies(); location.reload(); } // para apagar lo que ya estaba cargado
    });
    doc.body.insertBefore(aviso, doc.body.firstChild); // primero en el orden del teclado
    hacerLugar();
  }

  /* Enlaces "Privacidad · Preferencias de cookies" en el pie de cada página */
  function enlacesPie() {
    var pies = doc.querySelectorAll('footer');
    var pie = pies[pies.length - 1];
    if (!pie || pie.querySelector('.ax-cookies-pie')) return;
    var cont = pie.querySelector('.pie-links') || pie.querySelector('.ancho, .contenedor') || pie;
    var span = doc.createElement('span');
    span.className = 'ax-cookies-pie';
    span.innerHTML = '<a href="' + raiz + 'privacidad.html">Privacidad</a> · ' +
      '<button type="button" class="ax-cookies-pref">Preferencias de cookies</button>';
    cont.appendChild(span);
  }

  function iniciar() {
    if (!doc.getElementById('ax-cookies-css')) {
      var st = doc.createElement('style'); st.id = 'ax-cookies-css'; st.textContent = CSS; doc.head.appendChild(st);
    }
    var eleccion = leer();
    if (eleccion === 'si') activar(false);
    else if (eleccion !== 'no') mostrarAviso();
    enlacesPie();
    doc.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('.ax-cookies-pref, [data-cookies-preferencias]')) {
        ev.preventDefault(); mostrarAviso();
        var b = aviso.querySelector('.ax-si'); if (b) b.focus();
      }
    });
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  w.addEventListener('load', enlacesPie); // páginas que arman el pie con JavaScript
})();
