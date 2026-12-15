// Datos generales del negocio que se repiten en header, footer y contacto

export const sitio = {
  nombre: "Ovye Business Center",
  eslogan: "Un espacio para crecer",
  descripcionCorta:
    "Oficinas, domicilio fiscal y salas de juntas en Monterrey y la Ciudad de México.",

  whatsapp: {
    // formato actual de wa.me: 52 + 10 dígitos (sin el "1" que se usaba antes)
    numero: "528140053887",
    mostrar: "81 4005 3887",
    mensaje: "¡Hola! Quisiera recibir más información",
  },

  redes: {
    facebook: "https://www.facebook.com/OVYEBusinesscenter",
    instagram: "https://www.instagram.com/ovyebusinesscenter/",
  },

  correoGeneral: "asesoria@ovye.com.mx",

  horario: [
    { dias: "Lunes a viernes", horas: "8:00 a 18:00" },
    { dias: "Sábado", horas: "8:00 a 13:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],
};

// Link listo para los botones de WhatsApp
export const linkWhatsApp = `https://wa.me/${sitio.whatsapp.numero}?text=${encodeURIComponent(
  sitio.whatsapp.mensaje
)}`;

export const menu = [
  { nombre: "Inicio", href: "/" },
  { nombre: "Nosotros", href: "/nosotros" },
  {
    nombre: "Espacios",
    href: "/espacios",
    submenu: [
      { nombre: "Oficinas privadas", href: "/espacios/oficinas-privadas" },
      { nombre: "Oficinas virtuales", href: "/espacios/oficinas-virtuales" },
      { nombre: "Salas de juntas", href: "/espacios/salas-de-juntas" },
    ],
  },
  { nombre: "Sedes", href: "/sedes" },
  // "Contacto" no va en el menú: ya está el botón "Contáctanos" a la derecha
];
