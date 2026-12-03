/* AXENTRA Academy: niveles (la malla), equipos, comparativa de IA, modalidades y preguntas
   Parte de la configuración de la página (ver LEEME.md).
   Lo que más se toca es "inicio" de cada nivel (la fecha de la próxima cohorte). */
window.SITIO = window.SITIO || {};
Object.assign(window.SITIO, {

  academy: {

    /* Cómo se cursa cada nivel (se muestra arriba de la malla y en cada nivel) */
    formato: { semanas: 12, clase: "1 clase en vivo de 2 horas por semana", horasPorNivel: 24 },

    /* NIVELES (la malla). Se cursan en orden: al aprobar uno, se habilita el siguiente.
       inicio = día que empieza la próxima cohorte, con el formato "2027-03-02" (año-mes-día).
         Vacío ("") = "Próximo inicio: consultá fechas". Una fecha que ya pasó NO se muestra: vuelve sola a "consultá fechas".
       horario = por ejemplo "Martes de 19:00 a 21:00" (vacío = no se muestra).
       materias: semanas de cada una (tienen que sumar las 12 del nivel).
         tipo "comparativa" = se destaca en celeste · tipo "area" = la materia que cambia según el equipo (ver "equipos"). */
    niveles: [
      { clave: "basico", numero: 1, nombre: "Básico", meses: "Meses 1 a 3",
        lema: "Empezá a usar la IA en tu trabajo",
        requisito: "Ninguno: alcanza con usar una computadora.",
        inicio: "", horario: "",
        materias: [
          { nombre: "Qué es la IA y qué no", semanas: 1,
            texto: "Cómo funciona, sin palabras técnicas: qué hace bien, dónde se equivoca y cómo darte cuenta." },
          { nombre: "ChatGPT, Claude, Gemini y Copilot, cara a cara", semanas: 3, tipo: "comparativa",
            texto: "La misma tarea en las cuatro y una grilla para comparar. Salís sabiendo cuál le conviene a tu empresa." },
          { nombre: "Pedir bien: instrucciones que funcionan", semanas: 3,
            texto: "Rol, contexto, ejemplo y formato. Armás tu biblioteca de instrucciones para usar todos los días." },
          { nombre: "La IA en el día a día", semanas: 2,
            texto: "Correos, resúmenes de reuniones, notas, traducciones y planillas simples." },
          { nombre: "Lo que no se carga en una IA", semanas: 1,
            texto: "Qué datos de clientes, empleados y de la empresa no se pegan, y por qué no usar cuentas personales." },
          { nombre: "Aplicado a tu área y trabajo final", semanas: 2, tipo: "area",
            texto: "Resolvés una tarea real de tu equipo con lo aprendido." }
        ],
        alTerminar: "Usás la IA todos los días con criterio, sabés cuál le conviene a tu empresa y tenés tus instrucciones guardadas." },

      { clave: "intermedio", numero: 2, nombre: "Intermedio", meses: "Meses 4 a 6",
        lema: "Que la IA trabaje con tus documentos y tus números",
        requisito: "Haber aprobado el básico.",
        inicio: "", horario: "",
        materias: [
          { nombre: "Documentos largos", semanas: 2,
            texto: "Contratos, informes, licitaciones y normativas: resumir, comparar versiones y pasar datos a una tabla." },
          { nombre: "Planillas y números", semanas: 3,
            texto: "Fórmulas, limpieza de datos, tablas dinámicas y gráficos con ayuda de la IA, en Excel o en Hojas de cálculo." },
          { nombre: "Tu asistente propio", semanas: 2,
            texto: "Un asistente con el tono, las reglas y los documentos de tu empresa, listo para tu puesto." },
          { nombre: "Investigar y verificar", semanas: 2,
            texto: "Buscar con fuentes, chequear lo que responde la IA y armar un informe confiable." },
          { nombre: "Presentaciones e imágenes", semanas: 1,
            texto: "Presentaciones, gráficos e imágenes para comunicar mejor lo que encontraste." },
          { nombre: "Aplicado a tu área y proyecto", semanas: 2, tipo: "area",
            texto: "Un trabajo de varias horas de tu equipo, resuelto con IA en una fracción del tiempo." }
        ],
        alTerminar: "Resolvés con IA informes, análisis y propuestas, y tenés un asistente configurado para tu puesto." },

      { clave: "avanzado", numero: 3, nombre: "Avanzado", meses: "Meses 7 a 9",
        lema: "Automatizá y medí lo que ahorrás",
        requisito: "Haber aprobado el intermedio.",
        inicio: "", horario: "",
        materias: [
          { nombre: "Procesos con IA", semanas: 2,
            texto: "Elegir qué tareas de tu área conviene pasar a la IA, dibujar el proceso y medir cuánto tarda hoy." },
          { nombre: "Automatizaciones sin programar", semanas: 3,
            texto: "Conectar el correo, las planillas y los formularios para que una tarea se haga sola." },
          { nombre: "Agentes de IA", semanas: 2,
            texto: "Qué es un agente, qué puede hacer solo, dónde necesita a una persona y cómo controlarlo." },
          { nombre: "Reglas de uso en la empresa", semanas: 2,
            texto: "Una política de uso de IA para tu equipo, datos personales (Ley 7593) y revisión de lo que hace la IA." },
          { nombre: "Proyecto final en tu área", semanas: 3, tipo: "area",
            texto: "Una automatización real de tu equipo funcionando, con las horas que ahorra medidas." }
        ],
        alTerminar: "Tu área tiene al menos un proceso automatizado con IA, medido, y reglas claras para usarla." }
    ],

    /* EQUIPOS: lo que cambia en la materia "Aplicado a tu área" de cada nivel, más un ejemplo de práctica.
       clave = la que llega al formulario de contacto (?equipo=ventas) · corto = nombre en la pestaña · visible: false = no se muestra. */
    equipos: [
      { clave: "ventas", nombre: "Ventas y comercial", corto: "Ventas", icono: "i:crecer", color: "#0056ff",
        basico: "Correos de seguimiento, respuestas a objeciones y preparar la visita a un cliente.",
        intermedio: "Propuestas y cotizaciones a partir de tu lista de precios, y análisis de la cartera de clientes.",
        avanzado: "Seguimiento de oportunidades que se hace solo: recordatorios, resumen de cada cliente e informe semanal.",
        practica: "Pegá el correo de un cliente que pide precio y armá la respuesta con la cotización y tres preguntas para cerrar la venta." },
      { clave: "marketing", nombre: "Marketing", icono: "i:mensaje", color: "#db2777",
        basico: "Ideas de contenido, textos para redes y correos con el tono de tu marca.",
        intermedio: "Calendario de publicaciones del mes, imágenes y análisis de lo que funcionó.",
        avanzado: "Campañas que se miden solas: del formulario de interesados al informe de resultados.",
        practica: "Con lo que más se vendió el mes pasado, armá el calendario de diciembre: 12 publicaciones con su texto." },
      { clave: "administracion", nombre: "Administración y finanzas", corto: "Administración", icono: "i:calculadora", color: "#16a34a",
        basico: "Correos a proveedores y clientes, actas, notas y resúmenes de resoluciones de la DNIT.",
        intermedio: "Conciliaciones, control de cuentas a cobrar y a pagar, e informes de gastos.",
        avanzado: "Cobranza con recordatorios automáticos y un tablero de caja que se actualiza solo.",
        practica: "Compará el extracto del banco con el mayor de la cuenta y armá una tabla con las diferencias y su posible motivo." },
      { clave: "rrhh", nombre: "Recursos humanos", icono: "i:personas", color: "#7c5cff",
        basico: "Avisos de búsqueda, descripciones de puesto y comunicados internos.",
        intermedio: "Comparar postulantes contra el perfil, planes de inducción y encuestas de clima.",
        avanzado: "Un asistente que responde las consultas frecuentes del personal: vacaciones, permisos, recibos.",
        practica: "Con la descripción del puesto, armá el aviso, cinco preguntas para la entrevista y una grilla para comparar postulantes." },
      { clave: "atencion", nombre: "Atención al cliente", icono: "i:soporte", color: "#0891b2",
        basico: "Respuestas claras y amables, también a los reclamos difíciles.",
        intermedio: "Preguntas frecuentes y respuestas modelo a partir de las consultas que llegan.",
        avanzado: "Un asistente que responde lo repetitivo y le pasa a una persona lo que no sabe.",
        practica: "Leé 20 consultas de ejemplo, agrupalas por tema y escribí la respuesta modelo de cada grupo." },
      { clave: "direccion", nombre: "Dirección y gerencia", corto: "Gerencia", icono: "i:bi", color: "#ea580c",
        basico: "Resúmenes de informes largos y preparación de reuniones y presentaciones.",
        intermedio: "Analizar ventas, costos y márgenes para decidir con números.",
        avanzado: "Un plan de IA para la empresa: qué automatizar primero, cuánto ahorra y qué reglas poner.",
        practica: "Con el informe de ventas del trimestre, prepará los cinco puntos para la reunión de directorio y las preguntas que te van a hacer." }
    ],

    /* COMPARATIVA (materia del básico): las IA que se comparan y los criterios de la grilla.
       Solo nombres, sin logos de las marcas, y sin puntajes: la grilla se completa en clase. */
    comparativa: {
      herramientas: ["ChatGPT", "Claude", "Gemini", "Copilot"],
      criterios: ["Redacta bien en español", "Trabaja con tus planillas", "Lee documentos largos", "Se integra con lo que ya usás",
        "Cuida los datos de la empresa", "Costo del plan para tu equipo"]
    },

    /* PREGUNTAS FRECUENTES: se muestran en la página de la academia y en Preguntas frecuentes */
    preguntas: [
      { pregunta: "¿Tengo que saber de tecnología para empezar?",
        respuesta: "No. Para el básico alcanza con usar una computadora, el correo y una planilla simple. Empezamos desde cero." },
      { pregunta: "¿Cuánto dura cada nivel?",
        respuesta: "Tres meses: 12 semanas, con una clase en vivo de 2 horas por semana y una práctica corta entre clase y clase. Los tres niveles juntos son 9 meses." },
      { pregunta: "¿Cómo paso de un nivel al siguiente?",
        respuesta: "Al aprobar el nivel, con la asistencia y el trabajo final aplicado a tu área, quedás habilitado para inscribirte en el siguiente." },
      { pregunta: "¿Puedo empezar directo en el intermedio o en el avanzado?",
        respuesta: "Lo normal es empezar por el básico. Si ya usás IA todos los días, escribinos y vemos juntos tu caso antes de la inscripción." },
      { pregunta: "¿Qué IA vamos a usar?",
        respuesta: "Las más usadas hoy: ChatGPT, Claude, Gemini y Copilot. En el básico las comparamos con tareas reales para que elijas la que le conviene a tu empresa. No vendemos licencias de ninguna." },
      { pregunta: "¿Tengo que pagar alguna IA?",
        respuesta: "Para el básico alcanzan las versiones gratuitas. En algunas prácticas del intermedio y del avanzado puede convenir un plan pago: te avisamos antes y te decimos cuál." },
      { pregunta: "¿Lo puede hacer todo mi equipo junto?",
        respuesta: "Sí. Armamos un grupo cerrado para tu empresa, del área que elijas (ventas, marketing, administración, recursos humanos…), presencial, virtual o híbrido, con ejemplos de tus propios documentos." },
      { pregunta: "¿Hay certificado?",
        respuesta: "Sí: un certificado de AXENTRA Academy por cada nivel aprobado, con las horas y las materias. No es una certificación oficial de las empresas que hacen esas IA." },
      { pregunta: "¿Qué pasa con los datos de mi empresa?",
        respuesta: "Practicamos con datos de ejemplo o con documentos tuyos sin datos personales. Desde el básico aprendés qué no se carga en una IA." }
    ]
  }
});
