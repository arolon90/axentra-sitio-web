/* AXENTRA Academy: la malla de niveles, los equipos, la grilla de la comparativa, la banda del inicio
   y los datos para buscadores. Todo sale de datos/academy.js. */
(function () {
  var AX = window.AX, d = AX.d, visibles = AX.visibles, icono = AX.icono, esc = AX.esc, pestanasDe = AX.pestanasDe;
  var ac = d.academy || {}, niveles = ac.niveles || [], formato = ac.formato || {};
  var semanasNivel = formato.semanas || 12, horasNivel = formato.horasPorNivel || 24;
  var inscribir = function (parametros) { return 'contacto.html?motivo=academy&' + parametros; };
  var flecha = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  /* íconos escritos en el HTML como data-icono="i:personas" */
  document.querySelectorAll('[data-icono]').forEach(function (el) { el.innerHTML = icono(el.getAttribute('data-icono')); });

  /* ---------- fecha de la próxima cohorte: "2027-03-02" → "martes 2 de marzo". Una fecha vencida no se muestra ---------- */
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var fechaDe = function (txt) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(txt || '').trim());
    if (!m) { return null; }
    var f = new Date(+m[1], +m[2] - 1, +m[3]), hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    return f < hoy ? null : f;
  };
  var inicioDe = function (n) {
    var f = fechaDe(n.inicio);
    return f ? DIAS[f.getDay()] + ' ' + f.getDate() + ' de ' + MESES[f.getMonth()] + (f.getFullYear() !== new Date().getFullYear() ? ' de ' + f.getFullYear() : '') : '';
  };

  /* ---------- La malla: una columna por nivel, con sus materias y las semanas de cada una ---------- */
  var cajaMalla = document.getElementById('malla-niveles');
  if (cajaMalla) {
    cajaMalla.innerHTML = niveles.map(function (n, i) {
      var semana = 0;
      var materias = (n.materias || []).map(function (m) {
        var desde = semana + 1, hasta = semana + (m.semanas || 0); semana = hasta;
        var barra = '';
        for (var s = 1; s <= semanasNivel; s++) { barra += '<i' + (s >= desde && s <= hasta ? ' class="on"' : '') + '></i>'; }
        var marca = m.tipo === 'comparativa' ? '<a class="materia-tag" href="#comparativa">✦ Comparamos las IA</a>'
          : m.tipo === 'area' ? '<a class="materia-tag" href="#para-tu-equipo">Cambia según tu equipo →</a>' : '';
        return '<li class="materia' + (m.tipo ? ' ' + esc(m.tipo) : '') + '">' +
          '<div class="materia-cab"><b>' + esc(m.nombre) + '</b><span class="materia-sem">' + (m.semanas === 1 ? '1 semana' : m.semanas + ' semanas') + '</span></div>' +
          '<p>' + esc(m.texto) + '</p>' +
          '<span class="semanas" role="img" aria-label="Semana' + (hasta > desde ? 's ' + desde + ' a ' + hasta : ' ' + desde) + ' de ' + semanasNivel + '">' + barra + '</span>' + marca + '</li>';
      }).join('');
      if (semana !== semanasNivel && window.console) { console.warn('AXENTRA Academy: las materias del nivel ' + n.nombre + ' suman ' + semana + ' semanas, no ' + semanasNivel + '.'); }
      var cuando = inicioDe(n);
      return (i ? '<div class="malla-paso" aria-hidden="true"><span>' + flecha + '</span></div>' : '') +
        '<article class="nivel" id="nivel-' + esc(n.clave) + '" data-n="' + esc(String(n.numero)) + '">' +
          '<div class="nivel-cab"><span class="nivel-num">Nivel ' + esc(String(n.numero)) + ' · ' + esc(n.meses) + '</span><h3>' + esc(n.nombre) + '</h3>' +
            '<p class="nivel-lema">' + esc(n.lema) + '</p>' +
            '<dl class="nivel-datos">' +
              '<div><dt>Duración</dt><dd>' + semanasNivel + ' semanas · ' + horasNivel + '\u00a0horas</dd></div>' +
              '<div><dt>Requisito</dt><dd>' + esc(n.requisito) + '</dd></div>' +
              '<div><dt>Próximo inicio</dt><dd' + (cuando ? ' class="con-fecha"' : '') + '>' +
                (cuando ? esc(cuando) + (n.horario ? ' · ' + esc(n.horario) : '') : 'Consultá fechas') + '</dd></div>' +
            '</dl></div>' +
          '<ol class="materias">' + materias + '</ol>' +
          '<div class="nivel-pie"><p><b>Al terminar:</b> ' + esc(n.alTerminar) + '</p>' +
            '<a class="boton contorno" href="' + esc(inscribir('nivel=' + n.clave)) + '">Inscribirme en el ' + esc(n.nombre.toLowerCase()) + '</a></div>' +
        '</article>';
    }).join('');
  }

  /* ---------- Para tu equipo: una pestaña por área ---------- */
  var cajaEquipos = document.getElementById('equipos'), equipos = visibles(ac.equipos);
  if (cajaEquipos && equipos.length) {
    cajaEquipos.innerHTML = pestanasDe(equipos, 'equipo-', 'Equipos',
      function (e) { return icono(e.icono) + '<span>' + esc(e.corto || e.nombre) + '</span>'; },
      function (e) {
        return '<div class="equipo-panel" id="equipo-' + esc(e.clave) + '" style="--c:' + esc(e.color || '#0056ff') + '">' +
          '<div class="equipo-niveles">' + niveles.map(function (n) {
            return '<div class="equipo-nivel"><span>' + esc(n.nombre) + '<small>' + esc(n.meses) + '</small></span><p>' + esc(e[n.clave] || '') + '</p></div>';
          }).join('') + '</div>' +
          '<div class="equipo-practica"><span class="rotulo">Ejemplo de práctica</span><blockquote>' + esc(e.practica) + '</blockquote>' +
            '<a class="boton primario" href="' + esc(inscribir('equipo=' + e.clave + '&modalidad=empresa')) + '">Capacitar a mi equipo de ' + esc(e.nombre.toLowerCase()) + '</a></div>' +
        '</div>';
      });
  }

  /* ---------- Comparativa: la grilla vacía que se completa en clase (sin puntajes de antemano) ---------- */
  var cajaGrilla = document.getElementById('grilla-comparativa'), comp = ac.comparativa || {};
  var herramientas = comp.herramientas || [], criterios = comp.criterios || [];
  if (cajaGrilla && herramientas.length && criterios.length) {
    cajaGrilla.innerHTML = '<div class="grilla-cab"><b>Grilla de comparación</b><span class="grilla-chip">Se completa en clase</span></div>' +
      '<p class="grilla-tarea"><span>Tarea de ejemplo</span>«Resumí este contrato en cinco puntos y marcá los plazos.»</p>' +
      '<div class="grilla-scroll"><table class="grilla-tabla"><caption class="visualmente-oculto">Grilla de comparación de ' + esc(herramientas.join(', ')) + ': se completa en clase</caption>' +
        '<thead><tr><th scope="col">Criterio</th>' + herramientas.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead>' +
        '<tbody>' + criterios.map(function (c) {
          return '<tr><th scope="row">' + esc(c) + '</th>' + herramientas.map(function () { return '<td><span class="grilla-vacio"></span></td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>' +
      '<p class="grilla-pie">Sin puntajes de antemano: cada grupo la completa con sus propias tareas.</p>';
  }

  /* ---------- Inicio: banda con los tres niveles ---------- */
  var cajaInicio = document.getElementById('academy-niveles');
  if (cajaInicio) {
    cajaInicio.innerHTML = niveles.map(function (n, i) {
      var cuando = inicioDe(n);
      return (i ? '<div class="ai-flecha" aria-hidden="true">' + flecha + '</div>' : '') +
        '<a class="ai-nivel" href="academy.html#nivel-' + esc(n.clave) + '"><span class="nivel-num">Nivel ' + esc(String(n.numero)) + ' · ' + esc(n.meses) + '</span>' +
        '<h3>' + esc(n.nombre) + '</h3><p>' + esc(n.lema) + '</p>' +
        '<small>' + semanasNivel + ' semanas · 1 clase por semana' + (cuando ? ' · empieza el ' + esc(cuando) : '') + '</small></a>';
    }).join('');
  }

  /* ---------- Datos para buscadores (niveles y preguntas), solo en la página de la academia ---------- */
  if (document.body.getAttribute('data-pagina') === 'academy') {
    var sitio = 'https://www.axentra-ai.com.py/', pagina = sitio + 'academy.html';
    var proveedor = { '@type': 'Organization', name: 'AXENTRA AI', url: sitio };
    var grafo = niveles.map(function (n, i) {
      var f = fechaDe(n.inicio), horario = { '@type': 'Schedule', repeatFrequency: 'P1W', repeatCount: semanasNivel, duration: 'PT' + (horasNivel / semanasNivel) + 'H' };
      var curso = {
        '@type': 'Course', '@id': pagina + '#nivel-' + n.clave, url: pagina + '#nivel-' + n.clave,
        name: 'AXENTRA Academy · Nivel ' + n.nombre, educationalLevel: n.nombre, inLanguage: 'es', provider: proveedor,
        description: n.lema + '. Materias: ' + (n.materias || []).map(function (m) { return m.nombre; }).join(', ') + '. ' + n.alTerminar,
        hasCourseInstance: [
          { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: 'PT' + horasNivel + 'H', courseSchedule: horario, startDate: f ? n.inicio : undefined },
          { '@type': 'CourseInstance', courseMode: 'Blended', courseWorkload: 'PT' + horasNivel + 'H', courseSchedule: horario, location: 'Asunción, Paraguay' }
        ]
      };
      if (i) { curso.coursePrerequisites = { '@type': 'Course', '@id': pagina + '#nivel-' + niveles[i - 1].clave, name: 'AXENTRA Academy · Nivel ' + niveles[i - 1].nombre }; }
      return curso;
    });
    if ((ac.preguntas || []).length) {
      grafo.push({ '@type': 'FAQPage', '@id': pagina + '#preguntas-academy', mainEntity: ac.preguntas.map(function (q) {
        return { '@type': 'Question', name: q.pregunta, acceptedAnswer: { '@type': 'Answer', text: q.respuesta } };
      }) });
    }
    var ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo });
    document.head.appendChild(ld);
  }
})();
