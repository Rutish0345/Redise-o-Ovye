import type { MetadataRoute } from "next";

import { urlSitio, permitirIndexar } from "@/lib/url";

// /robots.txt: en la demo bloquea todo; en producción deja pasar a los buscadores
// (menos al panel) y les dice dónde está el mapa del sitio
export default function robots(): MetadataRoute.Robots {
  if (!permitirIndexar) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${urlSitio}/sitemap.xml`,
  };
}
