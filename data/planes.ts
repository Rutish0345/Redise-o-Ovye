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
    nombre: "Plan Básico",
    incluye: [
      "Atención personalizada al SAT, IMSS, INFONAVIT, e instituciones bancarias",
      "Servicio de recepción, paquetería y correspondencia",
      "Servicio de notificación por correo electrónico",
      "Apoyo en la recepción de documentos",
      "Domicilio comercial",
    ],
  },
  {
    nombre: "Plan Pro",
    anterior: "Básico",
    incluye: ["Dirección fiscal"],
  },
  {
    nombre: "Plan Empresarial",
    anterior: "Pro",
    incluye: [
      "20 horas mensuales de área común o sala de juntas",
      "15 impresiones en blanco y negro",
      "Servicio de agua, luz, limpieza, aire acondicionado",
    ],
  },
  {
    nombre: "Plan Ejecutivo",
    anterior: "Empresarial",
    incluye: [
      "10 horas mensuales en uso de oficina privada",
      // "24/7" en el sitio original: pendiente de confirmar con Ovye
      "Secretaria virtual personalizada",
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
