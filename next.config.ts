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
  async redirects() {
    // permanent: true (301) le avisa a Google que la página se mudó
    return redirecciones.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
