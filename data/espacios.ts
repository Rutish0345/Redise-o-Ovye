// Los tres servicios principales. Textos tomados del sitio actual,
// solo con ortografía corregida.

export type Espacio = {
  slug: string;
  nombre: string;
  resumen: string;
  titulo: string;
  descripcion: string[];
  tituloIncluye: string;
  incluye: string[];
  tituloRecursos: string;
  tituloContacto: string;
  imagenes: string[];
};

export const espacios: Espacio[] = [
  {
    slug: "oficinas-privadas",
    nombre: "Oficinas privadas",
    resumen:
      "Con nuestras oficinas privadas, tu empresa prosperará en un entorno profesional y colaborativo.",
    titulo: "Oficinas Privadas en Ovye Business Center: Tu Espacio para Crecer",
    descripcion: [
      "Descubre tu espacio para crear, contratando una de nuestras oficinas privadas en OVYE. Obtén beneficios clave para tu negocio, incluyendo domicilio fiscal y comercial, manejo integral de correspondencia y contestación telefónica personalizada.",
      "Además, disfruta de tiempo completo, horas ilimitadas en la sala de juntas, horario de oficina flexible y acceso mediante huella biométrica para mayor seguridad. Incluimos servicios esenciales como luz, agua y limpieza diaria, así como una barra de café y agua para tu comodidad.",
    ],
    tituloIncluye: "Beneficios",
    incluye: [
      "Domicilio fiscal",
      "Domicilio comercial",
      "Manejo de correspondencia",
      "Contestación telefónica personalizada",
      "Horas de la sala de juntas",
      "Horario de oficina ilimitado",
      "Entrada a la sucursal por medio de huella biométrica",
      "Luz, Agua, Limpieza Diaria",
      "Barra de café y agua",
      "Servicio de escáner",
      "30 impresiones en blanco y negro",
    ],
    tituloRecursos: "Explora los recursos que ofrecemos para nuestras oficinas privadas.",
    tituloContacto: "¿Quieres más información de nuestras oficinas privadas?",
    imagenes: [
      "/img/espacios/oficina-privada.jpeg",
      "/img/espacios/oficina-moderna.jpg",
      "/img/espacios/recepcion.jpeg",
    ],
  },
  {
    slug: "oficinas-virtuales",
    nombre: "Oficinas virtuales",
    resumen:
      "Ofrecemos un servicio de oficinas virtuales flexibles y costos eficientes para profesionales, impulsando tu plan de negocios sin altos costos de operación.",
    titulo: "Impulsa tu Negocio con nuestras Oficinas Virtuales",
    descripcion: [
      "En Ovye Business Center, creemos en brindarte soluciones digitales que se adaptan a tus necesidades profesionales a través de nuestro servicio de oficinas virtuales. Nuestra plataforma te permite impulsar tu plan de negocios sin altos costos de operación. Obtén una dirección comercial y correspondencia, y si lo necesitas, elige una oficina virtual con dirección fiscal. Además, te ofrecemos una secretaria virtual para atención telefónica personalizada.",
      "Nuestro servicio de Oficinas Virtuales cuenta con varios planes, Básico, Pro, Empresarial y Ejecutiva, disfruta de recepción de correspondencia, domicilio fiscal y comercial, atención personalizada de entidades gubernamentales y bancarias, y acceso a horas de salas de juntas. Únete a nosotros y lleva tu empresa al siguiente nivel con nuestros servicios digitales eficientes y versátiles.",
    ],
    tituloIncluye: "Más beneficios",
    incluye: [
      "Contestación Telefónica Personalizada",
      "Transferencia de Llamadas Telefónicas",
      "Horas en las Salas de Juntas",
      "Networking",
      "Línea Telefónica Directa",
      "Horas de Oficina Privada",
    ],
    tituloRecursos: "Explora Nuestros Recursos Completos en nuestros Espacios de Trabajo",
    tituloContacto: "¿Quieres más información de nuestras oficinas virtuales?",
    imagenes: [
      "/img/espacios/virtual-1.jpg",
      "/img/espacios/virtual-2.jpg",
      "/img/espacios/virtual-3.jpg",
    ],
  },
  {
    slug: "salas-de-juntas",
    nombre: "Salas de juntas",
    resumen:
      "Descubre la comodidad y privacidad de nuestras salas de juntas profesionales en Ovye Business Center.",
    titulo: "Impulsa tus Reuniones: Salas de Juntas en Ovye Business Center",
    descripcion: [
      "Ponemos a tu disposición nuestras equipadas salas de juntas en Ovye Business Center. Diseñadas para brindar privacidad y comodidad, son ideales para entrevistas, capacitaciones, videoconferencias y juntas de trabajo. Nuestro ambiente profesional y servicios de calidad, como internet, teléfono, proyector y coffee break, aseguran el éxito de tus reuniones.",
      "Descubre un espacio donde la productividad y la eficiencia se encuentran con la elegancia y la funcionalidad. Contáctanos para solicitar más información sobre nuestras salas de juntas y reservar tu espacio. En Ovye, estamos comprometidos a ofrecerte la mejor experiencia para impulsar el desarrollo de tu empresa.",
    ],
    tituloIncluye: "Beneficios",
    incluye: [
      "Internet de alta velocidad",
      "Teléfono",
      "Proyector",
      "Un área privada",
      "Coffee break",
    ],
    tituloRecursos: "Explora Nuestros Recursos Completos para nuestras Salas de juntas",
    tituloContacto: "¿Quieres más información de nuestras salas de junta?",
    imagenes: [
      "/img/espacios/sala-de-juntas.jpeg",
      "/img/espacios/meeting-room.jpg",
      "/img/espacios/meeting-room-chairs.jpg",
    ],
  },
];

// Los 3 servicios que aparecen en "Beneficios" de oficinas virtuales
export const serviciosVirtuales = [
  {
    nombre: "Dirección comercial",
    detalle: "El servicio es mensual e incluye una dirección comercial y correspondencia.",
  },
  {
    nombre: "Oficina virtual",
    detalle:
      "El servicio es mensual e incluye una dirección comercial, dirección fiscal y correspondencia.",
  },
  {
    nombre: "Secretaria virtual",
    detalle:
      "El servicio es mensual e incluye una contestación telefónica personalizada para tu negocio.",
  },
];

export function buscarEspacio(slug: string) {
  return espacios.find((e) => e.slug === slug);
}
