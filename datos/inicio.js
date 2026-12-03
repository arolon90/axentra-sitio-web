/* Inicio: "¿Qué hacemos?" — una tarjeta por página
   Parte de la configuración de la página (ver LEEME.md). pagina = id de datos/menu.js · url (opcional) = enlace a una parte de la página
   destacada: true = tarjeta ancha y oscura, al final de la grilla (una sola) · boton = texto del enlace (si no, "Ver más →") */
window.SITIO = window.SITIO || {};
Object.assign(window.SITIO, {

  queHacemos: {
    titulo: "Todo lo que tu empresa necesita: sistema, procesos, IA y <em>equipo preparado</em>",
    texto: "Elegí por dónde empezar: cada tema tiene su página con el detalle.",
    tarjetas: [
      { pagina: "odoo", icono: "i:capas", color: "#714b67", titulo: "¿Qué es Odoo?",
        texto: "Un solo sistema para todas las áreas: contabilidad, ventas, inventario, RRHH y más, conectadas entre sí." },
      { pagina: "consultoria", icono: "i:diagnostico", color: "#0056ff", titulo: "Consultoría en procesos, datos e IA",
        texto: "Ordenamos cómo se trabaja, armamos los indicadores para decidir y te decimos dónde la IA te ahorra horas." },
      { pagina: "implementacion", icono: "i:soporte", color: "#db2777", titulo: "Implementaciones y soporte",
        texto: "Implementamos Odoo con la contabilidad y la factura electrónica SIFEN listas para la DNIT, capacitamos a tu equipo y te acompañamos después." },
      { pagina: "automatizacion", icono: "i:rayo", color: "#16a34a", titulo: "IA y automatización",
        texto: "Lo que hoy se carga a mano o depende de que alguien se acuerde, pasa a hacerse solo." },
      { pagina: "arandu", icono: "i:microfono", color: "#7c5cff", titulo: "Arandu AI",
        texto: "Nuestro asistente de inteligencia artificial escucha las entrevistas, las transcribe y ordena lo que nos cuenta tu equipo." },
      { pagina: "equipo", icono: "i:personas", color: "#0891b2", titulo: "Nuestro equipo",
        texto: "Amplia trayectoria en relevamiento de procesos y gestión empresarial, sumada a inteligencia artificial y análisis de datos." },
      { pagina: "capacitaciones", icono: "i:ia", color: "#00c4e0", titulo: "Capacitaciones en IA", destacada: true, boton: "Ver capacitaciones",
        texto: "Tu equipo aprende a usar Claude, Copilot y Gemini en su trabajo de todos los días: contabilidad, administración y gestión. Prácticas, con tus documentos y en tu horario." }
    ]
  }
});
