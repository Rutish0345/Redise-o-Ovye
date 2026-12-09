import type { MetadataRoute } from "next";

import { urlSitio } from "@/lib/url";

// /robots.txt: deja pasar a los buscadores y les dice dónde está el mapa del sitio
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${urlSitio}/sitemap.xml`,
  };
}
