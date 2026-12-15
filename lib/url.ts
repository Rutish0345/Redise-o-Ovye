// Dirección pública del sitio, para enlaces absolutos (Google, redes sociales).
// Es la ÚNICA fuente de la URL: canonical, Open Graph, sitemap, robots y JSON-LD salen de aquí.
// 1. NEXT_PUBLIC_SITE_URL si se configura en Vercel (ej. https://ovye.com.mx)
// 2. si no, el dominio de producción que Vercel asigna solo
// 3. en la computadora, localhost
export const urlSitio =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

// Este rediseño es una demo y no debe competir en Google con ovye.com.mx.
// Solo se deja indexar cuando en Vercel se configure PERMITIR_INDEXAR=true
// (cuando el sitio ya esté en el dominio real).
export const permitirIndexar = process.env.PERMITIR_INDEXAR === "true";
