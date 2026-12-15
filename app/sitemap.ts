import type { MetadataRoute } from "next";

import { urlSitio } from "@/lib/url";
import { espacios } from "@/data/espacios";
import { sedes } from "@/data/sedes";

// Fecha de la última actualización del contenido (cambiarla al publicar cambios grandes)
const ACTUALIZADO = new Date("2026-12-14");

// Mapa del sitio para Google: /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = [
    { ruta: "", prioridad: 1 },
    { ruta: "/nosotros", prioridad: 0.6 },
    { ruta: "/sedes", prioridad: 0.8 },
    { ruta: "/contacto", prioridad: 0.7 },
    { ruta: "/aviso-de-privacidad", prioridad: 0.2 },
    ...espacios.map((e) => ({ ruta: `/espacios/${e.slug}`, prioridad: 0.9 })),
    ...sedes.map((s) => ({ ruta: `/sedes/${s.slug}`, prioridad: 0.6 })),
  ];

  return paginas.map((p) => ({
    url: `${urlSitio}${p.ruta}`,
    lastModified: ACTUALIZADO,
    changeFrequency: "monthly",
    priority: p.prioridad,
  }));
}
