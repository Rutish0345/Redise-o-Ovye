// Planes de oficina virtual, con los textos del sitio actual.
// Cada plan incluye todo lo del anterior; por eso solo se listan
// los servicios nuevos de cada uno. No hay precios publicados;
// si el cliente los da, se agregan en "precio".

export type Plan = {
  nombre: string;
  precio?: string;
  anterior?: string; // plan cuyo contenido ya incluye
  incluye: string[];
};

export const planes: Plan[] = [
  {
    nombre: "Oficina Virtual Básico",
    incluye: [
      "Atención personalizada al SAT, IMSS, INFONAVIT, e instituciones bancarias",
      "Servicio de recepción, paquetería y correspondencia",
      "Servicio de notificación por correo electrónico",
      "Apoyo en la recepción de documentos",
      "Domicilio Comercial",
    ],
  },
  {
    nombre: "Oficina Virtual Pro",
    anterior: "Básico",
    incluye: ["Dirección fiscal"],
  },
  {
    nombre: "Oficina Virtual Empresarial",
    anterior: "Pro",
    incluye: [
      "20 horas mensuales de área común (cowork y/o sala de juntas)",
      "15 impresiones en blanco y negro",
      "Servicio de agua, luz, limpieza, aire acondicionado",
    ],
  },
  {
    nombre: "Oficina Virtual Ejecutiva",
    anterior: "Empresarial",
    incluye: [
      "10 horas mensuales en uso de oficina privada",
      "Secretaría Virtual Personalizada 24/7",
    ],
  },
];

// Lista completa de un plan: lo de los planes anteriores + lo suyo.
// "nuevo" marca lo que agrega ese plan.
export function serviciosDelPlan(indice: number) {
  return planes.slice(0, indice + 1).flatMap((p, i) =>
    p.incluye.map((texto) => ({ texto, nuevo: i === indice }))
  );
}
