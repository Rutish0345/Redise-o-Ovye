// Textos del inicio y de "Nosotros", basados en el sitio actual.
// Ajustados según la auditoría: títulos cortos en tipo oración, sin frases que
// prometan de más ("de excelencia", "líder") y el coworking como "área común",
// que es como aparece en los planes de oficina virtual.

export const inicio = {
  hero: {
    antetitulo: "Ovye Business Center",
    // El título dice qué se ofrece y dónde; el efecto de escritura queda abajo como adorno
    titulo: "Oficinas y salas de juntas en Monterrey y CDMX",
    frase: "Un espacio para",
    palabras: ["trabajar", "crear", "conocer"],
  },

  // Las 3 tarjetas que van abajo del hero: mismo nombre que en el menú
  tarjetas: [
    {
      icono: "Monitor",
      titulo: "Oficinas privadas",
      texto: "Oficina lista para trabajar, con recepción, internet y sala de juntas.",
      href: "/espacios/oficinas-privadas",
    },
    {
      icono: "PenTool",
      titulo: "Oficinas virtuales",
      texto: "Domicilio fiscal y comercial, correspondencia y atención de llamadas.",
      href: "/espacios/oficinas-virtuales",
    },
    {
      icono: "ClipboardList",
      titulo: "Salas de juntas",
      texto: "Salas equipadas para reuniones con clientes o con tu equipo.",
      href: "/espacios/salas-de-juntas",
    },
  ],

  comodidad: {
    antetitulo: "Trabaja con comodidad",
    titulo: "Oficinas listas para trabajar",
    parrafos: [
      "Nuestras oficinas privadas están amuebladas y listas para usar: mobiliario ergonómico, internet seguro y rápido, recepción y atención telefónica personalizada.",
      "Si no necesitas un espacio físico, la oficina virtual te da domicilio comercial y fiscal, recepción de correspondencia y atención telefónica, para que tu negocio tenga una dirección profesional desde el primer día.",
    ],
    imagen: { src: "/img/espacios/espacio-trabajo.jpg", alt: "Oficina equipada en Ovye Business Center" },
  },

  // Las 4 fotos del sitio original, con el mismo nombre que se usa en el menú
  galeria: {
    fotos: [
      { src: "/img/espacios/sala-junta-2.jpg", titulo: "Salas de juntas" },
      { src: "/img/espacios/recepcion.jpeg", titulo: "Área común" },
      { src: "/img/espacios/oficina-equipada.jpg", titulo: "Oficinas privadas" },
      { src: "/img/espacios/servicios-digitales.jpg", titulo: "Oficinas virtuales" },
    ],
    titulo: "Conoce nuestros espacios",
  },

  recursos: {
    antetitulo: "Incluido en todos los espacios",
    titulo: "Recursos para tu negocio",
  },

  cta: {
    titulo: "¡Contáctanos hoy!",
    texto:
      "Oficinas privadas, oficinas virtuales, salas de juntas y área común en Monterrey y la Ciudad de México. Escríbenos y te ayudamos a elegir el espacio para tu empresa.",
    boton: "Contáctanos",
  },

  ubicaciones: {
    antetitulo: "Monterrey y Ciudad de México",
    titulo: "Conoce nuestras sedes",
  },
};

export const nosotros = {
  antetitulo: "Ovye Business Center",
  titulo: "Un espacio para crecer",
  texto:
    "Ovye Business Center es un centro de negocios que ofrece oficinas privadas, oficinas virtuales, salas de juntas y un área común de trabajo. Nuestro objetivo es darte un ambiente profesional, seguro y cómodo para que te enfoques en tu negocio y conectes con otros profesionales y empresas.",
  misionVision: {
    antetitulo: "Misión y visión",
    titulo: "Lo que nos mueve",
    parrafos: [
      "Acompañamos a profesionistas, emprendedores y pymes con espacios de trabajo y servicios de apoyo, para que puedan crecer sin los costos de tener una oficina propia.",
    ],
  },
  // Banner final de Nosotros
  cta: "¡Contáctanos hoy!",
  // Antes estaban cruzadas: la misión decía lo que hoy es la visión y al revés
  mision:
    "Proveer soluciones en oficinas virtuales y servicios de apoyo a los negocios de manera eficiente y oportuna, buscando la completa satisfacción de nuestros clientes.",
  vision:
    "Ser un socio estratégico para las empresas, con una solución integral que sirva como plataforma para sus actividades de negocio.",
};

export const beneficios = [
  {
    icono: "Globe",
    titulo: "Internet seguro y rápido",
    texto: "Conexión a internet segura y de alta velocidad para que trabajes sin interrupciones.",
  },
  {
    icono: "Users",
    titulo: "Salas de reuniones equipadas",
    texto: "Salas privadas con lo necesario para tus juntas, entrevistas y videoconferencias.",
  },
  {
    icono: "Car",
    titulo: "Estacionamiento amplio y vigilado",
    texto: "La plaza cuenta con estacionamiento amplio y vigilado las 24 horas.",
  },
  {
    icono: "Coffee",
    titulo: "Café de cortesía",
    texto: "Barra de café y agua, y espacios para conocer a otros profesionales que trabajan en Ovye.",
  },
  {
    icono: "Building2",
    titulo: "Apoyo con reservaciones de hotel",
    texto: "Te ayudamos a encontrar hotel para tus viajes de negocios.",
  },
  {
    icono: "ShieldCheck",
    titulo: "Seguridad y cámaras 24 horas",
    texto: "La plaza y las oficinas cuentan con vigilancia las 24 horas y circuito de cámaras.",
  },
];

export const testimonios = [
  {
    nombre: "Miguel Ángel Banda",
    texto:
      "Tanto las oficinas como las salas de juntas muy equipadas, cómodas y excelente ubicación, muy recomendable.",
  },
  {
    nombre: "Martha Elena",
    texto:
      "Su índice de respuesta es rápido, sus oficinas sí son ejecutivas (no son casas), mobiliario bonito, y buenos precios, lo recomiendo al 100%.",
  },
  {
    nombre: "Paola Pimentel",
    texto:
      "Cuentan con excelente servicio según las necesidades de cada cliente, oficinas espaciosas, ubicación, etc.",
  },
];

// Logos de clientes: los del sitio actual son de plantilla (logoipsum), pedir los reales
export const clientes: string[] = [];
