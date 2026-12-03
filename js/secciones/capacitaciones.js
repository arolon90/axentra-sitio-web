/* Capacitaciones en IA: próximas fechas (inicio y página propia), catálogo de cursos, tip del mes,
   comentarios de participantes y datos para buscadores. Todo sale de datos/capacitaciones.js. */
(function () {
  var AX = window.AX, d = AX.d, visibles = AX.visibles, icono = AX.icono, esc = AX.esc, pestanasDe = AX.pestanasDe;
  var cap = d.capacitaciones || {}, cursos = cap.cursos || [];
  var curso = function (codigo) { for (var i = 0; i < cursos.length; i++) { if (cursos[i].codigo === codigo) { return cursos[i]; } } return null; };
  var enlaceCurso = function (codigo) { return 'contacto.html?motivo=capacitacion&curso=' + encodeURIComponent(codigo); };
  /* íconos escritos en el HTML como data-icono="i:calculadora" */
  document.querySelectorAll('[data-icono]').forEach(function (el) { el.innerHTML = icono(el.getAttribute('data-icono')); });

  /* ---------- fechas: "2027-02-10" → texto. Una fecha vencida cuenta como "sin fecha" ---------- */
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var fechaDe = function (txt) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(txt || '').trim());
    if (!m) { return null; }
    var f = new Date(+m[1], +m[2] - 1, +m[3]), hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    return f < hoy ? null : f;
  };

  /* ---------- Próximas capacitaciones ---------- */
  var cajaProx = document.getElementById('proximas-lista');
  if (cajaProx) {
    var proximas = visibles(cap.proximas).filter(function (p) { return curso(p.curso); });
    if (!proximas.length) {
      var seccion = cajaProx.closest('section'); if (seccion) { seccion.hidden = true; }
    } else {
      cajaProx.innerHTML = proximas.map(function (p) {
        var c = curso(p.curso), f = fechaDe(p.fecha);
        var cuando = f
          ? '<div class="prox-fecha"><b>' + f.getDate() + '</b><span>' + MESES[f.getMonth()].slice(0, 3) + '</span></div>' +
            '<p class="prox-cuando">Empieza el ' + DIAS[f.getDay()] + ' ' + f.getDate() + ' de ' + MESES[f.getMonth()] +
              (f.getFullYear() !== new Date().getFullYear() ? ' de ' + f.getFullYear() : '') + '</p>'
          : '<div class="prox-fecha sin-fecha" aria-hidden="true">' + icono('i:calendario') + '</div>' +
            '<p class="prox-cuando">Próxima edición: consultá fechas</p>';
        return '<article class="prox-tarjeta' + (f ? '' : ' a-coordinar') + '">' + cuando +
          '<div class="prox-cuerpo"><span class="prox-codigo">' + esc(c.codigo) + ' · ' + esc(c.duracion.split(':')[0]) + '</span>' +
          '<h3>' + esc(c.nombre) + '</h3>' +
          '<ul class="prox-datos">' + (p.modalidad ? '<li>' + esc(p.modalidad) + '</li>' : '') + (p.horario && f ? '<li>' + esc(p.horario) + '</li>' : '') + '</ul>' +
          '<a class="boton contorno" href="' + esc(enlaceCurso(c.codigo)) + '">' + (f ? 'Reservar lugar' : 'Consultar fechas') +
            '<span class="visualmente-oculto"> de ' + esc(c.nombre) + '</span></a></div></article>';
      }).join('');
    }
  }

  /* ---------- Catálogo de cursos, en pestañas por grupo ---------- */
  var cajaCursos = document.getElementById('cursos-catalogo');
  if (cajaCursos && cursos.length) {
    var grupos = (cap.grupos || []).filter(function (g) { return visibles(cursos).some(function (c) { return c.grupo === g.clave; }); });
    var tarjeta = function (c) {
      var temario = c.modulos && c.modulos.length
        ? '<details class="curso-temario"><summary>Ver temario (' + c.modulos.length + ' módulos)</summary><ol>' +
            c.modulos.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol>' +
            (c.seLlevan ? '<p class="curso-llevan"><b>Se llevan:</b> ' + esc(c.seLlevan) + '</p>' : '') + '</details>'
        : (c.temas ? '<p class="curso-temas">' + esc(c.temas) + '</p>' : '');
      return '<article class="curso" id="' + esc(c.codigo.toLowerCase()) + '">' +
        '<div class="curso-cab"><span class="curso-codigo">' + esc(c.codigo) + '</span><span class="curso-horas">' + esc(c.duracion.split(':')[0]) + '</span></div>' +
        '<h3>' + esc(c.nombre) + '</h3>' + (c.subtitulo ? '<p class="curso-sub">' + esc(c.subtitulo) + '</p>' : '') +
        '<dl class="curso-datos"><div><dt>Para</dt><dd>' + esc(c.para) + '</dd></div>' +
          '<div><dt>Duración</dt><dd>' + esc(c.duracion) + '</dd></div>' +
          '<div><dt>Modalidad</dt><dd>' + esc(c.modalidad || cap.modalidad || '') + '</dd></div></dl>' +
        temario +
        '<a class="boton contorno curso-boton" href="' + esc(enlaceCurso(c.codigo)) + '">Quiero este curso<span class="visualmente-oculto">: ' + esc(c.nombre) + '</span></a></article>';
    };
    cajaCursos.innerHTML = '<div class="pestanas">' + pestanasDe(grupos, 'cursos-', 'Grupos de cursos',
      function (g) { return esc(g.titulo); },
      function (g) {
        return '<p class="cursos-grupo-texto">' + esc(g.texto) + '</p><div class="cursos-grilla">' +
          visibles(cursos).filter(function (c) { return c.grupo === g.clave; }).map(tarjeta).join('') + '</div>';
      }) + '</div>';
    /* un enlace a un curso (capacitaciones.html#cap-04) abre su pestaña: lo hace js/pestanas.js */
  }

  /* ---------- Tip del mes ---------- */
  var cajaTip = document.getElementById('tip-mes'), tip = cap.tip || {};
  if (cajaTip) {
    if (tip.visible === false || !tip.titulo) { (cajaTip.closest('section') || cajaTip).hidden = true; }
    else {
      cajaTip.innerHTML = '<div class="tip-texto"><span class="etiqueta">Tip del mes' + (tip.mes ? ' · ' + esc(tip.mes) : '') + '</span>' +
        '<h2>' + esc(tip.titulo) + '</h2><p>' + esc(tip.texto) + '</p></div>' +
        (tip.instruccion ? '<figure class="tip-instruccion"><figcaption>Probá esta instrucción</figcaption><blockquote id="tip-texto">' + esc(tip.instruccion) + '</blockquote>' +
          '<button type="button" class="boton contorno tip-copiar" id="tip-copiar">Copiar instrucción</button><span class="tip-aviso" id="tip-aviso" role="status" aria-live="polite"></span></figure>' : '');
      var copiar = document.getElementById('tip-copiar');
      if (copiar) {
        copiar.addEventListener('click', function () {
          var aviso = document.getElementById('tip-aviso');
          var listo = function () { aviso.textContent = 'Copiada. Pegala en Claude, Copilot o Gemini.'; copiar.textContent = 'Copiada ✓'; setTimeout(function () { copiar.textContent = 'Copiar instrucción'; }, 2500); };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(tip.instruccion).then(listo, function () { aviso.textContent = 'No se pudo copiar: seleccioná el texto y copialo a mano.'; });
          } else { aviso.textContent = 'Seleccioná el texto y copialo a mano.'; }
        });
      }
    }
  }

  /* ---------- Lo que aprendieron (solo con permiso por escrito: visible: true) ---------- */
  var cajaApr = document.getElementById('aprendieron-lista');
  if (cajaApr) {
    var comentarios = visibles(cap.aprendieron);
    var secApr = cajaApr.closest('section');
    if (!comentarios.length) { if (secApr) { secApr.hidden = true; } }
    else {
      cajaApr.innerHTML = comentarios.map(function (t) {
        var cara = t.foto ? '<img src="' + esc(t.foto) + '" alt="">' : '<span>' + esc((t.nombre || '?').charAt(0)) + '</span>';
        return '<figure class="apr-tarjeta"><blockquote>' + esc(t.texto) + '</blockquote><figcaption><i class="apr-cara">' + cara + '</i><span><b>' + esc(t.nombre) + '</b>' +
          esc([t.cargo, t.empresa].filter(Boolean).join(' · ')) + '</span></figcaption></figure>';
      }).join('');
    }
  }

  /* ---------- Datos para buscadores (cursos y preguntas), solo en la página de capacitaciones ---------- */
  if (document.body.getAttribute('data-pagina') === 'capacitaciones') {
    var sitio = 'https://www.axentra-ai.com.py/', pagina = sitio + 'capacitaciones.html';
    var proveedor = { '@type': 'Organization', name: 'AXENTRA AI', url: sitio };
    var grafo = visibles(cursos).map(function (c) {
      var horas = c.horas ? 'PT' + c.horas + 'H' : undefined;
      return {
        '@type': 'Course', '@id': pagina + '#' + c.codigo.toLowerCase(), name: c.nombre, courseCode: c.codigo,
        description: [c.subtitulo, 'Para: ' + c.para, c.modulos ? c.modulos.join(' ') : c.temas].filter(Boolean).join('. '),
        inLanguage: 'es', provider: proveedor, url: pagina + '#' + c.codigo.toLowerCase(),
        hasCourseInstance: ['Onsite', 'Online', 'Blended'].map(function (modo) { return { '@type': 'CourseInstance', courseMode: modo, courseWorkload: horas, location: modo === 'Online' ? undefined : 'Asunción, Paraguay' }; })
      };
    });
    if ((cap.preguntas || []).length) {
      grafo.push({ '@type': 'FAQPage', '@id': pagina + '#preguntas', mainEntity: cap.preguntas.map(function (q) {
        return { '@type': 'Question', name: q.pregunta, acceptedAnswer: { '@type': 'Answer', text: q.respuesta } };
      }) });
    }
    var ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo });
    document.head.appendChild(ld);
  }
})();
