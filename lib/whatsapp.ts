import { sitio } from "@/data/sitio";

export type DatosSolicitud = {
  nombre: string;
  telefono: string;
  servicio?: string;
  sede?: string;
  mensaje?: string;
};

// Arma el texto que se manda por WhatsApp con lo que escribió la persona
export function mensajeSolicitud(d: DatosSolicitud) {
  return [
    "¡Hola! Vengo del sitio web y quisiera recibir información.",
    `Nombre: ${d.nombre}`,
    `Teléfono: ${d.telefono}`,
    d.servicio && `Servicio: ${d.servicio}`,
    d.sede && `Sede: ${d.sede}`,
    d.mensaje && `Mensaje: ${d.mensaje}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function urlWhatsApp(texto: string) {
  return `https://wa.me/${sitio.whatsapp.numero}?text=${encodeURIComponent(texto)}`;
}
