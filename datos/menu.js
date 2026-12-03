/* Menú, pie de página y recorrido entre páginas
   Parte de la configuración de la página (ver LEEME.md).
   El encabezado y el pie se arman desde acá en TODAS las páginas: se cambia una vez y se ve en todas. */
window.SITIO = window.SITIO || {};
Object.assign(window.SITIO, {

  /* Páginas del sitio: id (el mismo que data-pagina en cada .html), archivo y nombre.
     El orden de esta lista es el recorrido "Siguiente →" al final de cada página. */
  paginas: [
    { id: "inicio",         url: "index.html",          nombre: "Inicio" },
    { id: "odoo",           url: "odoo.html",           nombre: "¿Qué es Odoo?" },
    { id: "consultoria",    url: "consultoria.html",    nombre: "Consultoría en procesos, datos e IA" },
    { id: "implementacion", url: "implementacion.html", nombre: "Implementaciones y soporte" },
    { id: "automatizacion", url: "automatizacion.html", nombre: "IA y automatización" },
    { id: "capacitaciones", url: "capacitaciones.html", nombre: "Capacitaciones en IA" },
    { id: "arandu",         url: "arandu-ai.html",      nombre: "Arandu AI" },
    { id: "equipo",         url: "equipo.html",         nombre: "Nuestro equipo" },
    { id: "preguntas",      url: "preguntas.html",      nombre: "Preguntas frecuentes" },
    { id: "contacto",       url: "contacto.html",       nombre: "Contacto" }
  ],

  /* Menú de arriba, en este orden. "sub" arma un desplegable. "texto" cambia el nombre que se ve en el menú. */
  menu: {
    opciones: [
      { pagina: "odoo" },
      { texto: "Servicios", sub: ["consultoria", "implementacion", "automatizacion", "capacitaciones"] },
      { pagina: "capacitaciones", texto: "Capacitaciones" },
      { pagina: "arandu" },
      { pagina: "equipo" },
      { pagina: "preguntas" }
    ],
    boton: { texto: "Contactanos", pagina: "contacto" }
  },

  /* Pie de página: columnas con enlaces (pagina = id de arriba · url = enlace directo) */
  pie: {
    texto: "Implementación de Odoo, consultoría en procesos, datos e IA, y capacitación en IA para empresas paraguayas: normativa DNIT, automatizaciones y soporte.",
    columnas: [
      { titulo: "Conocé", enlaces: [{ pagina: "odoo" }, { pagina: "arandu" }, { pagina: "preguntas" }] },
      { titulo: "Servicios", enlaces: [{ pagina: "consultoria" }, { pagina: "implementacion" }, { texto: "Normativa DNIT y SIFEN", url: "implementacion.html#normativa" }, { pagina: "automatizacion" }, { pagina: "capacitaciones" }] },
      { titulo: "La empresa", enlaces: [{ texto: "Clientes", url: "index.html#clientes" }, { pagina: "equipo" }] }
    ]
  }
});
