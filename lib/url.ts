// Dirección pública del sitio, para enlaces absolutos (Google, redes sociales).
// 1. NEXT_PUBLIC_SITE_URL si se configura en Vercel (ej. https://ovye.com.mx)
// 2. si no, el dominio de producción que Vercel asigna solo
// 3. en la computadora, localhost
export const urlSitio =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
