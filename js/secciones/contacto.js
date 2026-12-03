/* Contacto y pie de página */
(function () {
  var AX = window.AX, d = AX.d, visibles = AX.visibles, icono = AX.icono, paleta = AX.paleta, colorDe = AX.colorDe, dos = AX.dos, esc = AX.esc, armarCarrusel = AX.armarCarrusel, marca = AX.marca, pestanasDe = AX.pestanasDe;
  var c = d.contacto || {}, motivos = c.motivos || [], selMotivo = document.getElementById('cf-motivo');
  var params = new URLSearchParams(location.search), pedido = params.get('motivo') || '';
  if (selMotivo) {
    selMotivo.innerHTML = '<option value="">Elegí una opción</option>' + motivos.map(function (m) {
      return '<option value="' + esc(m.clave) + '"' + (m.clave === pedido ? ' selected' : '') + '>' + esc(m.texto) + '</option>'; }).join('');
  }

  /* AXENTRA Academy: datos opcionales que aparecen solo con ese motivo.
     Los botones de la academia llegan con ?motivo=academy&nivel=basico, &equipo=ventas o &modalidad=empresa */
  var form = document.getElementById('formulario-contacto'), ac = d.academy || {};
  var cajaAc = document.getElementById('cf-academy'), selNivel = document.getElementById('cf-nivel'), selEquipo = document.getElementById('cf-equipo'), selModalidad = document.getElementById('cf-modalidad');
  var opciones = function (lista, elegida, ultima) {
    return '<option value="">Elegí una opción</option>' + lista.map(function (x) {
      return '<option value="' + esc(x.clave) + '"' + (x.clave === elegida ? ' selected' : '') + '>' + esc(x.nombre) + '</option>'; }).join('') +
      '<option value="otro">' + esc(ultima) + '</option>';
  };
  var nivelPedido = params.get('nivel') || '', equipoPedido = params.get('equipo') || '', modalidadPedida = params.get('modalidad') || '';
  if (selNivel) { selNivel.innerHTML = opciones(ac.niveles || [], nivelPedido, 'Todavía no sé'); }
  if (selEquipo) { selEquipo.innerHTML = opciones(AX.visibles(ac.equipos), equipoPedido, 'Otra área'); }
  if (selModalidad && modalidadPedida) { selModalidad.value = modalidadPedida; }
  var mostrarAc = function () { if (cajaAc && selMotivo) { cajaAc.hidden = selMotivo.value !== 'academy'; } };
  if (selMotivo) { selMotivo.addEventListener('change', mostrarAc); }
  mostrarAc();
  /* mensaje sugerido según el botón que trajo a la persona (lo puede cambiar) */
  if (pedido === 'academy' && form && !form.mensaje.value) {
    var nombreDe = function (sel) { return sel && sel.selectedIndex > 0 && sel.value !== 'otro' ? sel.options[sel.selectedIndex].text : ''; };
    var nivel = nombreDe(selNivel), equipo = nombreDe(selEquipo);
    form.mensaje.value = nivel ? 'Quiero inscribirme en el nivel ' + nivel + ' de AXENTRA Academy.'
      : modalidadPedida === 'empresa' ? 'Quiero capacitar a mi equipo' + (equipo ? ' de ' + equipo.toLowerCase() : '') + ' con AXENTRA Academy.'
      : modalidadPedida === 'abierto' ? 'Quiero inscribirme en un grupo abierto de AXENTRA Academy.' : '';
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = ev.target, mot = f.motivo && f.motivo.selectedIndex > 0 ? f.motivo.options[f.motivo.selectedIndex].text : '';
    var extra = '';
    if (f.motivo && f.motivo.value === 'academy') {
      var dato = function (campo, rotulo) {
        var el = f[campo]; if (!el || !el.value) { return ''; }
        return rotulo + ': ' + (el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value) + '. ';
      };
      extra = dato('nivel', 'Nivel') + dato('equipo', 'Equipo') + dato('modalidad', 'Modalidad') + dato('personas', 'Personas');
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
