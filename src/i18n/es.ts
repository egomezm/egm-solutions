import type { Dictionary } from './en';

/** Spanish copy. Must match the shape of en.ts (enforced by the Dictionary type). */
export const es: Dictionary = {
  meta: {
    siteName: 'EGM Solutions',
    description:
      'Dos décadas convirtiendo la complejidad en sistemas que funcionan. Ingeniería de software, analítica de negocio y diseño de flujos de IA por Eduardo Gomez, fundador de EGM Solutions.',
  },
  common: {
    skip: 'Saltar al contenido principal',
    menu: 'Menú',
    closeMenu: 'Cerrar menú',
    primaryNav: 'Navegación principal',
    readMore: 'Ver caso de estudio',
    close: 'Contraer',
    expand: 'Ver detalles',
    openPage: 'Abrir página completa',
    back: 'Volver al portafolio',
    bookCall: 'Reserva una llamada de 15 minutos',
    startConversation: 'Iniciemos una conversación',
    version: 'Versión',
    notFoundTitle: 'Señal perdida',
    notFoundBody: 'Esa página no existe.',
    goHome: 'Volver al inicio',
  },
  nav: {
    home: 'Inicio',
    services: 'Servicios',
    portfolio: 'Portafolio',
    credentials: 'Credenciales y habilidades',
    about: 'Acerca de',
    contact: 'Contacto',
  },
  toggles: {
    theme: 'Tema de color',
    toLight: 'Cambiar a tema claro',
    toDark: 'Cambiar a tema oscuro',
    language: 'Idioma',
    switchTo: 'Cambiar idioma a English',
  },
  availability: {
    open: 'Disponible para nuevos proyectos desde {month}',
    limited: 'Disponibilidad limitada desde {month}',
    closed: 'Agenda completa — lista de espera abierta',
    label: 'Disponibilidad',
  },
  hero: {
    eyebrow: 'EGM Solutions · Ingeniería de software y analítica de negocio',
    title: 'Dos décadas convirtiendo la complejidad en sistemas que funcionan.',
    tagline: 'Visión ejecutiva, hecha ingeniería.',
    lead: 'Soy Eduardo Gomez — ingeniero de software y líder de analítica de negocio que conecta la intención ejecutiva con los equipos y sistemas que la hacen realidad.',
    ctaPrimary: 'Reserva una llamada de 15 minutos',
    ctaSecondary: 'Ver trabajos seleccionados',
    canvasLabel:
      'Red interactiva decorativa de nodos conectados. Mueve el cursor sobre ella para influir en los nodos.',
    hudTitle: 'SYS.ESTADO',
    hudOnline: 'EN LÍNEA',
    hudCaption: 'Perfil operativo',
  },
  stats: {
    years: 'Años en ingeniería de software',
    enterprise: 'Años creando software empresarial',
    founder: 'Años al frente de EGM Solutions',
    apps: 'Aplicaciones internas a la medida',
    trendLabel: 'Tendencia ilustrativa',
  },
  sections: {
    servicesEyebrow: '01 / Capacidades',
    servicesTitle: 'Lo que construyo para ti',
    servicesLead:
      'Proyectos enfocados que eliminan fricción, hacen visibles las cifras importantes y te dejan sistemas que tu equipo puede operar.',
    workEyebrow: '02 / Trabajo seleccionado',
    workTitle: 'Resultados, no solo entregables',
    workLead:
      'Casos de estudio anonimizados. Las cifras aparecen como marcadores hasta que se autorice su publicación.',
    fitEyebrow: '03 / Afinidad',
    fitTitle: 'Buen encaje — y no encaje',
    fitLead: 'Un filtro rápido para aprovechar bien el tiempo de ambos.',
    bookEyebrow: '04 / Siguiente paso',
    testimonialsEyebrow: 'Señal de clientes',
    testimonialsTitle: 'Cómo es trabajar juntos',
  },
  services: {
    pageTitle: 'Servicios',
    pageLead:
      'Cinco áreas de práctica, un mismo hilo: problemas complejos convertidos en sistemas simples y mantenibles.',
    items: [
      {
        id: 'analytics',
        title: 'Analítica de negocio y paneles a la medida',
        desc: 'Convierte datos dispersos en decisiones: SQL, reportes y paneles diseñados en torno a las preguntas que la dirección realmente hace.',
        points: [
          'Definición de KPI y diseño de métricas',
          'Modelado SQL y reportes',
          'Paneles ejecutivos',
        ],
      },
      {
        id: 'apps',
        title: 'Aplicaciones internas y automatización de flujos',
        desc: 'Herramientas hechas a la medida que reemplazan hojas de cálculo y traspasos manuales, para que los equipos se enfoquen en lo importante.',
        points: [
          'Mapeo y simplificación de procesos',
          'Flujos de seguimiento y aprobación',
          'Integración con sistemas existentes',
        ],
      },
      {
        id: 'architecture',
        title: 'Arquitectura de sistemas y resolución de problemas',
        desc: 'Arquitectura clara para nuevos desarrollos y diagnóstico metódico y sereno para sistemas que fallan.',
        points: [
          'Revisiones de arquitectura',
          'Análisis de causa raíz',
          'Hojas de ruta de simplificación',
        ],
      },
      {
        id: 'web',
        title: 'Desarrollo web / UI',
        desc: 'Interfaces rápidas, accesibles y mantenibles en JavaScript, HTML y CSS — hechas para usuarios reales, no plantillas.',
        points: [
          'UI accesible y responsiva',
          'Mentalidad de sistema de diseño',
          'Desarrollo orientado al rendimiento',
        ],
      },
      {
        id: 'ai',
        title: 'Flujos de trabajo con IA y diseño de prompts',
        desc: 'Diseño de prompts maestros y flujos que hacen confiables las herramientas de IA dentro de tus procesos de negocio reales.',
        points: [
          'Diseño de prompts maestros',
          'Flujos con humano en el circuito',
          'Evaluación y salvaguardas',
        ],
      },
    ],
  },
  engagement: {
    title: 'Modelos de colaboración',
    lead: 'Elige la forma que se ajuste a tu situación. El precio se confirma tras una breve conversación.',
    caption: 'Comparación de modelos de colaboración',
    columns: {
      model: 'Modelo',
      bestFor: 'Ideal para',
      deliverables: 'Entregables',
      timeline: 'Plazo',
      startingAt: 'Desde',
    },
    rows: [
      {
        id: 'project',
        name: 'Proyecto',
        bestFor: 'Un problema definido con un resultado claro',
        deliverables: 'Desarrollo acotado, documentación, entrega',
        timeline: '[N semanas]',
        from: '[$ desde]',
      },
      {
        id: 'retainer',
        name: 'Iguala mensual',
        bestFor: 'Mejora continua e ingeniería bajo demanda',
        deliverables: 'Capacidad mensual reservada, backlog priorizado',
        timeline: 'Mensual, [mínimo de N meses]',
        from: '[$ / mes]',
      },
      {
        id: 'advisory',
        name: 'Asesoría',
        bestFor: 'Líderes que necesitan un interlocutor técnico senior',
        deliverables: 'Sesiones de estrategia, revisiones de arquitectura y proveedores',
        timeline: 'Sesiones recurrentes',
        from: '[$ / sesión]',
      },
      {
        id: 'discovery',
        name: 'Sprint de descubrimiento',
        bestFor: 'Alcance poco claro que necesita un plan antes de comprometer presupuesto',
        deliverables: 'Hallazgos, hoja de ruta, estimación, prototipo',
        timeline: '[N semanas]',
        from: '[$ desde]',
      },
    ],
  },
  fit: {
    bestTitle: 'Buen encaje',
    bestStatus: 'COINCIDE',
    best: [
      'Un problema de negocio definido que quieres resolver',
      'Presupuesto comprometido',
      'Autoridad de decisión en la conversación',
      'Interés en una relación a largo plazo',
    ],
    notTitle: 'No es un encaje',
    notStatus: 'NO COINCIDE',
    not: [
      'Buscar solo el precio más bajo',
      'Alcance indefinido y sin presupuesto',
      'Sitios web solo con plantillas',
    ],
  },
  booking: {
    title: 'Reserva una llamada de 15 minutos',
    body: 'Una conversación breve y sin presión para entender tu objetivo y decidir si somos un buen encaje.',
    cta: 'Elegir horario',
    note: 'Abre la página de agenda en una pestaña nueva.',
  },
  testimonials: {
    items: [
      {
        quote: '[Testimonio del cliente sobre los resultados entregados.]',
        name: '[Nombre del cliente]',
        role: '[Cargo, Empresa]',
      },
      {
        quote: '[Testimonio del cliente sobre comunicación y confianza.]',
        name: '[Nombre del cliente]',
        role: '[Cargo, Empresa]',
      },
    ],
  },
  portfolio: {
    pageTitle: 'Portafolio',
    pageLead:
      'Proyectos seleccionados, descritos por resultado. Los nombres de clientes y empleadores se omiten salvo cuando son públicos.',
    sections: {
      challenge: 'Desafío',
      approach: 'Enfoque',
      solution: 'Solución',
      result: 'Resultado',
    },
    metricsLabel: 'Métricas clave',
    notFound: 'Caso de estudio no encontrado.',
    items: [
      {
        id: 'internal-apps',
        tag: 'Empresa · Apps internas',
        title: 'Portafolio de aplicaciones internas empresariales',
        summary:
          'Más de 20 aplicaciones a la medida de calidad, eficiencia, entregas, seguimiento, logística, outlet y reconocimiento.',
        challenge:
          'Los equipos de una organización global dependían de procesos manuales y herramientas desconectadas, lo que generaba retrabajo, retrasos y costos crecientes.',
        approach:
          'Mapeé cada flujo de principio a fin, prioricé por carga de trabajo y costo, y construí aplicaciones pequeñas y componibles que compartían patrones y datos.',
        solution:
          'Más de 20 aplicaciones a la medida: métricas de calidad, eficiencia y entrega, analítica de tendencias, seguimiento, logística, outlet y herramientas de reconocimiento.',
        result:
          'Redujo de forma continua la carga de trabajo y el costo operativo, mejorando la consistencia y la visibilidad.',
        metrics: [
          { label: 'Carga de trabajo reducida', value: '[X%]' },
          { label: 'Costo ahorrado', value: '[$ ahorrados]' },
          { label: 'Usuarios activos', value: '[N usuarios]' },
        ],
      },
      {
        id: 'exec-metrics',
        tag: 'Ejecutivo · Analítica',
        title: 'Plataforma ejecutiva de métricas de calidad, eficiencia y entrega',
        summary: 'Una vista confiable de calidad, eficiencia y entrega para la alta dirección.',
        challenge:
          'Los líderes revisaban cifras contradictorias de distintas fuentes, lo que frenaba las decisiones y ocultaba problemas emergentes.',
        approach:
          'Acordé un conjunto reducido de definiciones con los ejecutivos y luego automaticé la recopilación de datos y los reportes de extremo a extremo.',
        solution:
          'Una plataforma de métricas con vistas de tendencia, detalle y definiciones consistentes, pensada para revisión ejecutiva rápida.',
        result:
          'Decisiones más rápidas y basadas en evidencia, y detección temprana de problemas de calidad y entrega.',
        metrics: [
          { label: 'Tiempo de reportes ahorrado', value: '[X%]' },
          { label: 'Métricas unificadas', value: '[N métricas]' },
          { label: 'Ciclo de decisión', value: '[X días más rápido]' },
        ],
      },
      {
        id: 'logistics',
        tag: 'Operaciones · Logística',
        title: 'Suite de logística y seguimiento',
        summary: 'Seguimiento de envíos y pedidos que da a operaciones claridad en tiempo real.',
        challenge:
          'Operaciones carecía de una vista única de pedidos y envíos, por lo que las excepciones se detectaban tarde y se atendían a mano.',
        approach:
          'Modelé el ciclo de vida del pedido, identifiqué los puntos de excepción y automaticé la detección y los traspasos.',
        solution:
          'Una suite de seguimiento con visibilidad de estados, alertas y reportes integrada con los sistemas existentes.',
        result:
          'Menos sorpresas tardías y menos seguimiento manual para los equipos de operaciones.',
        metrics: [
          { label: 'Excepciones detectadas antes', value: '[X%]' },
          { label: 'Seguimientos manuales eliminados', value: '[N / semana]' },
          { label: 'Entregas a tiempo', value: '[X pts]' },
        ],
      },
      {
        id: 'consumer-brand',
        tag: 'Web · Marca nacional',
        title: 'Webmaster de una marca nacional de consumo',
        summary:
          'Responsabilidad continua de Blendtec.com: contenido, rendimiento y confiabilidad.',
        challenge:
          'Un sitio de consumo con mucho tráfico necesitaba una gestión diaria confiable y mejora constante.',
        approach:
          'Traté el sitio como un producto: lo monitoreé, prioricé y entregué mejoras pequeñas de forma continua.',
        solution:
          'Servicios continuos de webmaster para Blendtec.com: actualizaciones, resolución de problemas y desarrollo front-end.',
        result: 'Un sitio estable y actualizado que respalda marketing y ventas sin sobresaltos.',
        metrics: [
          { label: 'Disponibilidad', value: '[X%]' },
          { label: 'Mejora de velocidad', value: '[X%]' },
          { label: 'Años de soporte', value: '[N años]' },
        ],
      },
      {
        id: 'small-business',
        tag: 'Web · Pequeña empresa',
        title: 'Sitios web para pequeñas empresas',
        summary:
          'Sitios a la medida, rápidos, que explican lo que hace una pequeña empresa y facilitan el contacto.',
        challenge:
          'Las pequeñas empresas necesitaban una presencia web creíble sin plantillas idénticas ni plataformas pesadas.',
        approach: 'Partí de los objetivos del dueño y de sus clientes, y diseñé solo lo necesario.',
        solution:
          'Sitios hechos a mano, responsivos y accesibles, con llamadas a la acción claras y mantenimiento sencillo.',
        result: 'Presencia profesional que genera consultas y es fácil de mantener actualizada.',
        metrics: [
          { label: 'Consultas', value: '[X% de aumento]' },
          { label: 'Sitios lanzados', value: '[N sitios]' },
          { label: 'Tiempo de carga', value: '[X s]' },
        ],
      },
    ],
  },
  credentials: {
    pageTitle: 'Credenciales y habilidades',
    pageLead: 'Formación académica, idiomas y una visión honesta de dónde están mis habilidades.',
    experienceTitle: 'Experiencia',
    timeline: [
      {
        label: 'Ingeniería de software',
        meta: '20 años',
        body: 'Dos décadas en arquitectura, desarrollo, analítica y resolución de problemas.',
      },
      {
        label: 'Empresa global',
        meta: '15 años',
        body: 'Creando software empresarial para una compañía global, al servicio de ejecutivos y equipos.',
      },
      {
        label: 'Fundador y Presidente, EGM Solutions',
        meta: '18 años',
        body: 'Trabajo por contrato y servicios para negocios de todos los tamaños, en paralelo con funciones empresariales.',
      },
    ],
    educationTitle: 'Educación',
    education: [
      { degree: 'M.S. en Analítica de Negocio', school: 'University of Utah' },
      { degree: 'M.S. en Sistemas de Información', school: 'University of Utah' },
      { degree: 'B.S. en Educación Tecnológica', school: 'Brigham Young University' },
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Fluido' },
      { name: 'Portugués', level: 'Conversacional' },
      { name: 'Japonés', level: 'Aprendiendo' },
    ],
    skillsTitle: 'Habilidades por capacidad',
    skillsLead: 'Calificadas en una escala de cinco pasos. Prefiero ser preciso que impresionante.',
    scale: 'de 5',
    levels: ['Aprendiendo', 'Básico', 'Competente', 'Avanzado', 'Experto'],
    groups: {
      strategy: 'Estrategia y arquitectura',
      troubleshooting: 'Resolución de problemas y simplificación',
      analytics: 'Analítica de negocio',
      engineering: 'Ingeniería',
      ai: 'Flujos de IA y diseño de prompts maestros',
      leadership: 'Liderazgo',
    },
    skills: {
      'systems-architecture': 'Arquitectura de sistemas',
      'solution-strategy': 'Estrategia de soluciones',
      'root-cause': 'Análisis de causa raíz',
      simplification: 'Simplificación de procesos',
      sql: 'SQL',
      reporting: 'Reportes',
      dashboards: 'Paneles',
      javascript: 'JavaScript',
      html: 'HTML',
      css: 'CSS',
      java: 'Java',
      csharp: 'C#',
      python: 'Python',
      'master-prompts': 'Diseño de prompts maestros',
      'ai-workflows': 'Diseño de flujos con IA',
      'exec-alignment': 'Conectar ejecutivos con la misión',
      'team-leadership': 'Liderar y habilitar equipos',
    },
  },
  about: {
    pageTitle: 'Acerca de',
    pageLead: 'Ingeniero de software, líder de analítica de negocio, fundador.',
    headshot: 'Eduardo Gomez',
    headshotAlt:
      'Retrato de Eduardo Gomez sentado junto a una ventana con vista a la ciudad al atardecer',
    paragraphs: [
      'Llevo veinte años convirtiendo problemas complicados en sistemas que la gente realmente puede usar. Durante quince de ellos construí software empresarial en una compañía global; durante dieciocho también he dirigido EGM Solutions, con trabajo por contrato y servicios.',
      'Mi fortaleza es el puente: traducir la intención ejecutiva en requisitos claros, y la realidad de la ingeniería en decisiones que los líderes pueden tomar.',
      'Tengo un B.S. en Educación Tecnológica de Brigham Young University y dos maestrías de la University of Utah, en Sistemas de Información y en Analítica de Negocio. Hablo español como lengua nativa, inglés, portugués conversacional, y estoy aprendiendo japonés.',
    ],
    principlesTitle: 'Cómo trabajo',
    principles: [
      {
        title: 'Simplificar primero',
        body: 'El mejor sistema es el que tiene menos piezas móviles y aun así cumple su función.',
      },
      {
        title: 'Medir lo que importa',
        body: 'Cada desarrollo se vincula con una métrica que le importa a la dirección.',
      },
      {
        title: 'Dejarlo mantenible',
        body: 'La documentación y la entrega forman parte del producto.',
      },
    ],
  },
  contact: {
    pageTitle: 'Contacto',
    pageLead: 'Cuéntame tu objetivo. Responderé con los siguientes pasos.',
    form: {
      title: 'Consulta de proyecto',
      name: 'Nombre',
      email: 'Correo electrónico',
      company: 'Empresa',
      goal: '¿Qué quieres lograr?',
      budget: 'Rango de presupuesto',
      timeline: 'Plazo',
      choose: 'Seleccionar…',
      required: 'Obligatorio',
      invalidEmail: 'Ingresa un correo electrónico válido',
      submit: 'Enviar consulta',
      sending: 'Enviando…',
      successTitle: 'Mensaje enviado',
      successBody: 'Gracias. Responderé en [N días hábiles].',
      errorTitle: 'No se pudo enviar',
      errorBody: 'Algo salió mal. Inténtalo de nuevo en un momento.',
      noEndpoint:
        'El formulario de contacto aún no está conectado. Usa el enlace de la llamada de introducción.',
      budgets: ['Menos de [$X]', '[$X] – [$Y]', '[$Y] – [$Z]', 'Más de [$Z]', 'Aún no lo sé'],
      timelines: ['Lo antes posible', 'En 1–3 meses', '3–6 meses', 'Solo explorando'],
    },
  },
  footer: {
    tagline: 'Visión ejecutiva, hecha ingeniería.',
    rights: '© {year} EGM Solutions. Todos los derechos reservados.',
    built: 'Hecho con cuidado, en HTML, CSS y TypeScript simples.',
  },
};
