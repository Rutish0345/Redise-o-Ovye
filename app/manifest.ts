import type { MetadataRoute } from "next";

// /manifest.webmanifest: nombre e ícono cuando alguien agrega el sitio a la pantalla de inicio
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ovye Business Center",
    short_name: "Ovye",
    description: "Oficinas privadas, oficinas virtuales y salas de juntas en Monterrey y CDMX.",
    start_url: "/",
    display: "browser",
    background_color: "#fbfbfb",
    theme_color: "#395cc7",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
