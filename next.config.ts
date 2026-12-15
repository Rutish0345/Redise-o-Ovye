import type { NextConfig } from "next";

// Direcciones del sitio anterior (WordPress) que deben seguir funcionando,
// para no perder visitas de Google ni enlaces que ya se compartieron
const redirecciones = [
  { source: "/ovye-business-center", destination: "/nosotros" },
  { source: "/oficinas-privadas", destination: "/espacios/oficinas-privadas" },
  { source: "/oficinas-virtuales", destination: "/espacios/oficinas-virtuales" },
  { source: "/salas-de-juntas", destination: "/espacios/salas-de-juntas" },
  { source: "/blog", destination: "/" },

  // Nombres comunes con los que la gente busca el aviso
  { source: "/privacidad", destination: "/aviso-de-privacidad" },
  { source: "/politica-de-privacidad", destination: "/aviso-de-privacidad" },

  // Sedes de Monterrey
  { source: "/ubicaciones/valle-campestre", destination: "/sedes/valle-campestre" },
  { source: "/ubicaciones/obispado", destination: "/sedes/obispado" },
  { source: "/ubicaciones/centrika", destination: "/sedes/centrika" },
  { source: "/ubicaciones/carretera-nacional", destination: "/sedes/carretera-nacional" },
  { source: "/ubicaciones/moll-del-valle", destination: "/sedes/moll-del-valle" },

  // Sedes de CDMX (en el sitio anterior varias tenían el mismo nombre)
  { source: "/ubicaciones/delegacion-benito-juarez", destination: "/sedes/benito-juarez-narvarte" },
  { source: "/ubicaciones/delegacion-benito-juarez-2", destination: "/sedes/benito-juarez-del-valle-centro" },
  { source: "/ubicaciones/delegacion-cuauhtemoc", destination: "/sedes/cuauhtemoc-roma-sur" },

  // Cualquier otra sede vieja va a la lista de ubicaciones
  { source: "/ubicaciones/:ruta*", destination: "/sedes" },
];

const esDesarrollo = process.env.NODE_ENV === "development";

// Política de contenido: de dónde puede cargar cosas el sitio.
// Next necesita scripts en línea; en desarrollo también 'unsafe-eval' (recarga en caliente).
const politicaContenido = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${esDesarrollo ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  // Supabase para el panel de administración
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
  // mapas de Google en las sedes
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'self'",
  // el formulario sin JavaScript termina en WhatsApp
  "form-action 'self' https://wa.me https://api.whatsapp.com",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const cabecerasSeguridad = [
  { key: "Content-Security-Policy", value: politicaContenido },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // En la demo, además de la etiqueta meta, se avisa por cabecera que no se indexe
  ...(process.env.PERMITIR_INDEXAR === "true" ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // evita que tome el package-lock.json de la carpeta de arriba
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // AVIF pesa menos que WebP; los navegadores que no lo aceptan reciben WebP
    formats: ["image/avif", "image/webp"],
    // las imágenes optimizadas se guardan 31 días en lugar de revalidarse en cada visita
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      { source: "/:ruta*", headers: cabecerasSeguridad },
      // fotos y logos originales: casi nunca cambian
      { source: "/img/:ruta*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
  async redirects() {
    // permanent: true (301) le avisa a Google que la página se mudó
    return redirecciones.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
