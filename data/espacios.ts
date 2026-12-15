// Los tres servicios principales. Textos basados en el sitio actual, ajustados según
// la auditoría: títulos cortos, sin promesas que choquen con el horario publicado
// (pendiente de confirmar con Ovye) y sin anglicismos.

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
      "Oficinas amuebladas y listas para usar, con domicilio fiscal, recepción y sala de juntas.",
    titulo: "Tu oficina privada en Ovye",
    descripcion: [
      "Al contratar una oficina privada en Ovye obtienes domicilio fiscal y comercial, manejo de correspondencia y contestación telefónica personalizada para tu negocio.",
      "Además, incluye horas de sala de juntas y entrada con huella biométrica. Luz, agua, limpieza diaria y barra de café ya están incluidos.",
    ],
    tituloIncluye: "Beneficios",
    incluye: [
      "Domicilio fiscal",
      "Domicilio comercial",
      "Manejo de correspondencia",
      "Contestación telefónica personalizada",
      "Horas de la sala de juntas",
      "Acceso en horario de oficina",
      "Entrada a la sucursal por medio de huella biométrica",
      "Luz, agua y limpieza diaria",
      "Barra de café y agua",
      "Servicio de escáner",
      "30 impresiones en blanco y negro",
    ],
    tituloRecursos: "Recursos para tu oficina",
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
      "Domicilio comercial y fiscal, correspondencia y atención telefónica, sin pagar una oficina física.",
    titulo: "Oficina virtual para tu negocio",
    descripcion: [
      "Con una oficina virtual en Ovye obtienes una dirección comercial y recepción de correspondencia sin los costos de una oficina física. Si lo necesitas, puedes elegir un plan con dirección fiscal y una secretaria virtual para atención telefónica personalizada.",
      "Hay cuatro planes: Básico, Pro, Empresarial y Ejecutivo. Según el plan, incluyen recepción de correspondencia, domicilio fiscal y comercial, atención ante instituciones de gobierno y bancos, y horas de sala de juntas.",
    ],
    tituloIncluye: "Más beneficios",
    incluye: [
      "Contestación telefónica personalizada",
      "Transferencia de llamadas",
      "Horas en las salas de juntas",
      "Eventos para conocer a otros clientes",
      "Línea telefónica directa",
      "Horas de oficina privada",
    ],
    tituloRecursos: "Recursos incluidos",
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
      "Salas privadas y equipadas para juntas, entrevistas, capacitaciones y videoconferencias.",
    titulo: "Salas de juntas equipadas",
    descripcion: [
      "Nuestras salas de juntas son privadas y cómodas, ideales para entrevistas, capacitaciones, videoconferencias y juntas de trabajo. Incluyen internet, teléfono, proyector y café de cortesía.",
      "Escríbenos para conocer la disponibilidad y reservar tu sala.",
    ],
    tituloIncluye: "Beneficios",
    incluye: [
      "Internet de alta velocidad",
      "Teléfono",
      "Proyector",
      "Un área privada",
      "Café de cortesía",
    ],
    tituloRecursos: "Recursos para tus reuniones",
    tituloContacto: "¿Quieres más información de nuestras salas de juntas?",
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
