/* Capacitaciones en IA: próximas fechas, cursos, tip del mes, comentarios de participantes y preguntas
   Parte de la configuración de la página (ver LEEME.md).
   Lo que más se toca es "proximas" (fechas) y "tip" (una vez por mes). */
window.SITIO = window.SITIO || {};
Object.assign(window.SITIO, {

  capacitaciones: {

    /* PRÓXIMAS CAPACITACIONES: se muestran en el inicio y en la página de capacitaciones, en este orden.
       curso = código de la lista "cursos" de abajo (de ahí salen el nombre y la duración).
       fecha = día que empieza, con el formato "2027-02-10" (año-mes-día). Vacía ("") = "Próxima edición: consultá fechas".
       Una fecha que ya pasó NO se muestra: la tarjeta vuelve sola a "consultá fechas". Igual, cambiala o sacala ese mismo día.
       horario = por ejemplo "Martes y jueves de 18:30 a 20:30" (vacío = no se muestra).
       visible: false = no se muestra, sin borrarla. */
    proximas: [
      { curso: "CAP-01", fecha: "", horario: "", modalidad: "Grupo abierto · virtual en vivo", visible: true },
      { curso: "CAP-02", fecha: "", horario: "", modalidad: "Grupo abierto · virtual en vivo", visible: true },
      { curso: "CAP-03", fecha: "", horario: "", modalidad: "Grupo abierto · virtual en vivo", visible: true }
    ],

    /* Modalidad que se muestra en cada curso si el curso no indica otra */
    modalidad: "Presencial, virtual o híbrida",

    /* Grupos del catálogo: una pestaña por grupo, en este orden */
    grupos: [
      { clave: "perfil", titulo: "Por perfil", texto: "El curso de tu profesión, con las tres herramientas. Es por donde conviene empezar." },
      { clave: "herramienta", titulo: "Por herramienta", texto: "Talleres cortos para equipos que ya eligieron con qué herramienta trabajar." },
      { clave: "datos", titulo: "Datos", texto: "Para ordenar la información de la empresa y decidir con números." },
      { clave: "transversal", titulo: "Uso responsable", texto: "Incluido en todos los cursos y, también, para dictar a todo el personal." }
    ],

    /* CURSOS (sin precios). codigo = el que llega al formulario de contacto (?curso=CAP-01).
       modulos = temario completo (se abre con "Ver temario") · temas = resumen de una línea para los talleres cortos. */
    cursos: [
      { codigo: "CAP-01", grupo: "perfil", nombre: "IA para contadores", subtitulo: "Claude, Copilot y Gemini en el trabajo contable",
        para: "Contadores, auxiliares contables, auditores y estudios contables.",
        horas: 12, duracion: "12 horas: 6 encuentros de 2 h o 2 jornadas de 6 h",
        modulos: [
          "Cómo funciona la IA generativa: qué hace bien, dónde se equivoca y cómo detectarlo.",
          "Cómo pedirle las cosas: instrucciones con contexto, ejemplos y formato de salida.",
          "Planillas: limpiar extractos, conciliar, encontrar diferencias y explicar fórmulas en Excel o Google Sheets.",
          "Normativa: leer resoluciones de la DNIT y del SIFEN, resumirlas y explicarlas al cliente (siempre verificando la fuente oficial).",
          "Informes para el cliente: notas, cartas y resúmenes de estados contables en lenguaje simple.",
          "Asistente propio del estudio: un proyecto en Claude (o un Gem en Gemini) con las reglas y el tono del estudio.",
          "Uso responsable y Ley 7593: datos de clientes, secreto profesional y revisión humana."
        ],
        seLlevan: "Una biblioteca de más de 20 instrucciones probadas para tareas contables y su asistente configurado." },

      { codigo: "CAP-02", grupo: "perfil", nombre: "IA para administradores", subtitulo: "Para equipos administrativos",
        para: "Administración, tesorería, compras, RRHH y asistentes de gerencia.",
        horas: 8, duracion: "8 horas",
        modulos: [
          "Fundamentos y buenas instrucciones.",
          "Correos, notas, actas y procedimientos en minutos.",
          "Planillas de cuentas por cobrar y por pagar, control de stock y reportes.",
          "Reuniones: resumen, tareas y seguimiento (Copilot en Teams, Gemini en Meet).",
          "Asistente del área con las reglas de la empresa.",
          "Uso responsable de datos."
        ],
        seLlevan: "Plantillas de instrucciones por tarea y un asistente por área." },

      { codigo: "CAP-03", grupo: "perfil", nombre: "IA para la gestión y la dirección", subtitulo: "Para dueños, gerentes y mandos medios",
        para: "Dueños, gerentes y mandos medios.",
        horas: 8, duracion: "8 horas",
        modulos: [
          "Qué puede y qué no puede hacer la IA hoy en una empresa paraguaya.",
          "Análisis de ventas, costos y márgenes a partir de planillas.",
          "Resúmenes de informes largos y preparación de reuniones y presentaciones.",
          "Mapa de tareas por área: dónde la IA ahorra horas y dónde no conviene.",
          "Elegir herramienta y licencias con criterio (Claude, Copilot o Gemini).",
          "Política de uso de IA para la empresa (borrador listo para adaptar)."
        ],
        seLlevan: "Un mapa de oportunidades por área y el borrador de la política de uso de IA." },

      { codigo: "CAP-04", grupo: "herramienta", nombre: "Copilot en Microsoft 365", subtitulo: "Taller por herramienta",
        para: "Empresas que trabajan con Microsoft 365.", horas: 6, duracion: "6 horas",
        temas: "Excel, Word, Outlook y Teams con Copilot; Copilot Chat; buenas prácticas y cuidado de los datos." },

      { codigo: "CAP-05", grupo: "herramienta", nombre: "Gemini en Google Workspace", subtitulo: "Taller por herramienta",
        para: "Empresas que trabajan con Google Workspace.", horas: 6, duracion: "6 horas",
        temas: "Gmail, Hojas de cálculo, Documentos, Drive, Meet y NotebookLM; Gems por área." },

      { codigo: "CAP-06", grupo: "herramienta", nombre: "Claude para análisis y documentos", subtitulo: "Taller por herramienta",
        para: "Equipos que trabajan con documentos largos y planillas.", horas: 6, duracion: "6 horas",
        temas: "Proyectos con las reglas de la empresa, lectura de documentos largos, análisis de planillas y redacción de informes." },

      { codigo: "CAP-07", grupo: "datos", nombre: "Tratamiento de datos para decidir", subtitulo: "Datos",
        para: "Equipos que trabajan con planillas e indicadores.", horas: 12, duracion: "12 horas",
        temas: "Ordenar y limpiar datos de Excel, indicadores, tableros simples y uso de la IA para analizar." },

      { codigo: "CAP-08", grupo: "datos", nombre: "Ciencia de datos aplicada al negocio", subtitulo: "Datos",
        para: "Equipos de análisis y de gestión.", horas: 24, duracion: "24 horas",
        temas: "Del dato a la decisión: análisis, pronósticos simples y modelos aplicados al rubro de la empresa." },

      { codigo: "CAP-09", grupo: "transversal", nombre: "Uso responsable de IA y datos personales", subtitulo: "Ley 7593",
        para: "Todo el personal.", horas: 3, duracion: "2 a 3 horas",
        temas: "Qué se carga y qué no, cuentas personales y de la empresa, revisión humana y registro de uso." }
    ],

    /* TIP DEL MES: se cambia una vez por mes (puede ser el mismo texto que se publica en LinkedIn).
       instruccion = el ejemplo para copiar. visible: false = no se muestra. */
    tip: {
      visible: true,
      mes: "Diciembre 2026",
      titulo: "Pedile el formato, no solo la tarea",
      texto: "Una instrucción con contexto y con el formato de salida te ahorra idas y vueltas. Y antes de pegar un extracto, sacá nombres y números de cuenta.",
      instruccion: "Sos asistente de un estudio contable. Te pego dos listas: los movimientos del extracto bancario y los del mayor de la cuenta. Armá una tabla con fecha, importe y concepto de los movimientos que están en una lista y no en la otra. No inventes datos: si algo no se puede cruzar, marcalo como «a revisar»."
    },

    /* LO QUE APRENDIERON: comentarios de participantes. Se publican RECIÉN cuando haya permiso por escrito
       de la empresa y de la persona. Mientras no haya ninguno con visible: true, la sección no aparece.
       foto = "assets/capacitaciones/nombre.jpg" (vacía = iniciales). El de abajo es un MODELO para copiar. */
    aprendieron: [
      { texto: "Texto de ejemplo: lo que la persona cuenta que cambió en su trabajo.", nombre: "Nombre Apellido", cargo: "Cargo", empresa: "Empresa", foto: "", visible: false }
    ],

    /* PREGUNTAS FRECUENTES de capacitaciones: se muestran en esta página y en Preguntas frecuentes */
    preguntas: [
      { pregunta: "¿Hace falta saber de tecnología para hacer el curso?", respuesta: "No. Si usás correo y Excel, alcanza. Empezamos desde cero y todo es práctico." },
      { pregunta: "¿Qué herramienta conviene: Claude, Copilot o Gemini?", respuesta: "Depende de lo que tu empresa ya usa. Si trabajan con Microsoft 365, Copilot; si usan Gmail y Drive, Gemini; para analizar documentos y planillas, Claude rinde muy bien. En la charla previa te recomendamos una, sin vender licencias." },
      { pregunta: "¿Necesitamos pagar licencias para la capacitación?", respuesta: "Se puede empezar con las versiones gratuitas. Si la empresa ya tiene licencias pagas, trabajamos con esas. Te explicamos qué cambia entre una y otra." },
      { pregunta: "¿Es presencial o virtual?", respuesta: "Las dos. Hacemos in-company en tu oficina, virtual en vivo (también de noche) o una combinación." },
      { pregunta: "¿Podemos usar nuestros propios documentos?", respuesta: "Sí, y es lo que mejor funciona. Antes los revisamos con vos para sacar datos personales o sensibles." },
      { pregunta: "¿Es seguro cargar información de la empresa en la IA?", respuesta: "Depende de qué información y de qué cuenta. Por eso todos los cursos incluyen un módulo de uso responsable y la Ley 7593 de protección de datos personales." },
      { pregunta: "¿Entregan certificado?", respuesta: "Sí, un certificado de participación de AXENTRA AI con las horas y los contenidos." },
      { pregunta: "¿Sirve para una pyme o un estudio chico?", respuesta: "Sí. En equipos chicos el resultado se ve más rápido. También tenemos grupos abiertos para profesionales independientes." },
      { pregunta: "¿Qué pasa después del curso?", respuesta: "A los 30 días hacemos una sesión de seguimiento. Si querés ir más allá, te ayudamos a automatizar procesos o a implementar Odoo, pero no es obligatorio." },
      { pregunta: "¿Cuánto cuesta?", respuesta: "Depende de la cantidad de personas, las horas y la modalidad. Escribinos y te pasamos una propuesta cerrada." }
    ]
  }
});
