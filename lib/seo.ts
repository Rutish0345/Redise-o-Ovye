import type { Metadata } from "next";

// Datos de Open Graph que comparten todas las páginas. Next reemplaza el bloque
// openGraph completo cuando una página define el suyo, por eso cada página
// parte de esta base y solo agrega su url (y su imagen si tiene una propia).
export const ogBase = {
  type: "website",
  locale: "es_MX",
  siteName: "Ovye Business Center",
  images: [{ url: "/img/espacios/recepcion.jpeg", width: 1147, height: 860, alt: "Recepción de Ovye Business Center" }],
} satisfies Metadata["openGraph"];

// canonical + og:url de una página en una sola llamada
export function metaDePagina(ruta: string, imagen?: { url: string; alt: string }): Metadata {
  return {
    alternates: { canonical: ruta },
    openGraph: { ...ogBase, url: ruta, ...(imagen && { images: [imagen] }) },
  };
}
