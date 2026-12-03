/* Contacto y pie de página */
(function () {
  var AX = window.AX, d = AX.d, esc = AX.esc;
  var c = d.contacto || {}, motivos = c.motivos || [], selMotivo = document.getElementById('cf-motivo');
  var params = new URLSearchParams(location.search);
  var pedido = params.get('motivo') || '', cursoPedido = params.get('curso') || '', temario = params.get('temario') === '1';
  var form = document.getElementById('formulario-contacto');
  if (selMotivo) {
    selMotivo.innerHTML = '<option value="">Elegí una opción</option>' + motivos.map(function (m) {
      return '<option value="' + esc(m.clave) + '"' + (m.clave === pedido ? ' selected' : '') + '>' + esc(m.texto) + '</option>'; }).join('');
  }

  /* Capacitación: datos opcionales que aparecen solo con ese motivo (?motivo=capacitacion&curso=CAP-01) */
  var cajaCap = document.getElementById('cf-capacitacion'), selCurso = document.getElementById('cf-curso');
  var cursos = (d.capacitaciones || {}).cursos || [];
  if (selCurso) {
    selCurso.innerHTML = '<option value="">Todavía no sé</option>' + cursos.filter(function (x) { return x.visible !== false; }).map(function (x) {
      return '<option value="' + esc(x.codigo) + '"' + (x.codigo === cursoPedido ? ' selected' : '') + '>' + esc(x.codigo + ' · ' + x.nombre) + '</option>'; }).join('');
  }
  var mostrarCap = function () { if (cajaCap && selMotivo) { cajaCap.hidden = selMotivo.value !== 'capacitacion'; } };
  if (selMotivo) { selMotivo.addEventListener('change', mostrarCap); }
  mostrarCap();
  if (form && !form.mensaje.value) {
    if (temario) { form.mensaje.value = 'Quiero recibir el temario completo de las capacitaciones (PDF).'; }
    else if (cursoPedido && selCurso && selCurso.value) { form.mensaje.value = 'Quiero más información sobre este curso.'; }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = ev.target, mot = f.motivo && f.motivo.selectedIndex > 0 ? f.motivo.options[f.motivo.selectedIndex].text : '';
    var extra = '';
    if (f.motivo && f.motivo.value === 'capacitacion') {
      var dato = function (campo, rotulo) {
        var el = f[campo]; if (!el || !el.value) { return ''; }
        var v = el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value;
        return rotulo + ': ' + v + '. ';
      };
      extra = dato('curso', 'Curso') + dato('personas', 'Personas') + dato('area', 'Área') + dato('herramienta', 'Herramienta') + dato('modalidad', 'Modalidad');
    }
    var texto = 'Hola AXENTRA, soy ' + f.nombre.value + (f.empresa.value ? ' de ' + f.empresa.value : '') +
      (f.telefono.value ? ' (tel. ' + f.telefono.value + ')' : '') + '. ' + (mot ? 'Motivo: ' + mot + '. ' : '') + extra + f.mensaje.value;
    window.open('https://wa.me/' + ((d.contacto || {}).whatsapp || '') + '?text=' + encodeURIComponent(texto), '_blank');
  });
  var waUrl = 'https://wa.me/' + (c.whatsapp || '') + '?text=' + encodeURIComponent('Hola AXENTRA, quiero coordinar una reunión.');
  var numLocal = String(c.whatsapp || '').replace(/^595/, '0').replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
  document.getElementById('enlace-whatsapp').href = waUrl; document.getElementById('numero-whatsapp').textContent = numLocal;
  document.getElementById('enlace-correo').href = 'mailto:' + (c.correo || ''); document.getElementById('texto-correo').textContent = c.correo || '';
})();
