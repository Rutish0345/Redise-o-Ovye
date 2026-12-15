// Textos del inicio y de "Nosotros", tomados del sitio actual.
// Solo se corrigió ortografía (acentos, "Coffee", etc.).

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
    antetitulo: "Trabaja con Comodidad",
    titulo: "Oficinas Virtuales y Físicas equipadas en Ovye Business Center",
    parrafos: [
      "Descubre el lujo de tener espacios de trabajo listos para usar en Ovye Business Center. Nuestras oficinas completamente equipadas te ofrecen la flexibilidad y eficiencia que necesitas para impulsar tu negocio al siguiente nivel. Desde tecnología de punta hasta mobiliario ergonómico, contamos con todo lo que necesitas para alcanzar el éxito.",
      "Además, para brindarte un entorno empresarial aún más completo, contamos con oficinas virtuales de primera categoría. Nuestra plataforma de oficina virtual te permite gestionar tu negocio desde cualquier lugar, acceder a servicios de recepción y atención telefónica personalizada, y disfrutar de una dirección comercial prestigiosa. Con nuestro servicio de internet seguro y rápido, estarás conectado en todo momento, lo que te permitirá mantener la productividad en cualquier situación.",
    ],
    imagen: { src: "/img/espacios/espacio-trabajo.jpg", alt: "Espacios de Trabajo" },
  },

  // Las 4 fotos del sitio original, con el título arriba (sin enlaces)
  galeria: {
    fotos: [
      { src: "/img/espacios/sala-junta-2.jpg", titulo: "Salas de Junta" },
      { src: "/img/espacios/recepcion.jpeg", titulo: "Espacios Coworking" },
      { src: "/img/espacios/oficina-equipada.jpg", titulo: "Oficinas equipadas" },
      { src: "/img/espacios/servicios-digitales.jpg", titulo: "Servicios Digitales" },
    ],
    titulo: "Descubre los espacios de trabajo que tenemos en Ovye Business Center",
  },

  recursos: {
    antetitulo: "Impulsa tu negocio",
    titulo: "Explora Nuestros Recursos Completos en nuestros Espacios de Trabajo",
  },

  cta: {
    titulo: "¡Contáctanos Hoy! Encuentra tu espacio de trabajo en Ovye Business Center",
    texto:
      "Descubre un centro de negocios de excelencia con oficinas virtuales, espacios de coworking y salas de reuniones. Trabaja en un espacio de trabajo profesional, eficiente y colaborativo. ¡Comunícate ahora para llevar tu empresa al siguiente nivel!",
    boton: "Contáctanos",
  },

  ubicaciones: {
    antetitulo: "Ovye Business Center",
    titulo: "Conoce nuestras ubicaciones",
  },
};

export const nosotros = {
  antetitulo: "Ovye Business Center",
  titulo: "Un Espacio de trabajo para Crecer",
  texto:
    "En Ovye Business Center, somos un centro de negocios especializado en proporcionar soluciones flexibles y profesionales para tu espacio de trabajo. Ofrecemos oficinas virtuales y espacios de coworking totalmente equipados, así como salas de reuniones colaborativas. Nuestro objetivo es brindarte un ambiente de trabajo eficiente, seguro y cómodo, impulsando el desarrollo de tus proyectos y facilitando la conexión entre profesionales y empresas. Descubre un espacio de trabajo colaborativo y flexible donde tus metas empresariales se hacen realidad.",
  misionVision: {
    antetitulo: "Nuestra Misión y Visión",
    titulo: "Ovye Business Center Impulsando el Éxito",
    parrafos: [
      "En Ovye Business Center, nuestra misión es proveer soluciones en oficinas virtuales y espacios de coworking, garantizando un ambiente de trabajo profesional y eficiente para nuestros clientes. Nos esforzamos por ofrecer servicios de excelencia y valor agregado, buscando siempre la completa satisfacción de quienes confían en nosotros para potenciar su crecimiento empresarial.",
      "Nuestra visión es ser reconocidos como un centro de negocios líder, destacándonos por proporcionar espacios de trabajo colaborativos y flexibles. Como socio estratégico de las empresas, aspiramos a ser la opción preferida para profesionistas, emprendedores y pymes que buscan un ambiente inspirador para alcanzar sus objetivos de negocio. En Ovye Business Center, trabajamos con pasión y dedicación para contribuir al éxito de nuestros clientes y ser una referencia en el mundo empresarial.",
    ],
  },
  // Banner final de Nosotros (en el original cambia el título respecto al inicio)
  cta: "¡Contáctanos Hoy! Impulsa tu Negocio en Ovye Business Center",
  mision:
    "Ser un socio estratégico para las empresas ofreciendo una solución integral de valor agregado que sirva como plataforma a sus actividades de negocios.",
  vision:
    "Proveer soluciones en oficinas virtuales y servicios de apoyo a los negocios de manera eficiente, oportuna y de excelencia, buscando la completa satisfacción de nuestros clientes.",
};

// "Explora Nuestros Recursos Completos" (se repite en varias páginas)
export const beneficios = [
  {
    icono: "Globe",
    titulo: "Servicio de Internet Seguro y Rápido",
    texto:
      "Disfruta de una conexión a internet segura y de alta velocidad en nuestro Centro de Negocios. Mantente conectado y productivo en todo momento.",
  },
  {
    icono: "Users",
    titulo: "Salas de Reuniones Privadas y Equipadas",
    texto:
      "Nuestras Salas de Reuniones en Ovye Business Center ofrecen privacidad y están equipadas con todo lo necesario para tus encuentros profesionales.",
  },
  {
    icono: "Car",
    titulo: "Amplio y Seguro Estacionamiento",
    texto:
      "Nuestra plaza cuenta con un amplio estacionamiento vigilado las 24 horas para garantizar la seguridad de tu vehículo.",
  },
  {
    icono: "Coffee",
    titulo: "Coffee Break y Networking",
    texto:
      "Disfruta de momentos clave y oportunidades de networking durante nuestros Coffee Break en un ambiente colaborativo.",
  },
  {
    icono: "Building2",
    titulo: "Asistencia en Reservaciones de Hotel",
    texto:
      "Te ayudamos a encontrar la mejor opción de hoteles para tus viajes de negocios, sin importar el destino.",
  },
  {
    icono: "ShieldCheck",
    titulo: "Seguridad las 24 horas y Circuito de Cámaras",
    texto:
      "Nuestra plaza comercial y oficinas cuentan con seguridad las 24 horas y un sistema de cámaras para brindarte tranquilidad.",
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
