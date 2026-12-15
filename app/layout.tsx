import type { Metadata, Viewport } from "next";
import { Inter, Jost } from "next/font/google";
import "./globals.css";

import { urlSitio, permitirIndexar } from "@/lib/url";
import { ogBase } from "@/lib/seo";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
// Inter en los párrafos: se lee más clara que Mulish, sobre todo en textos chicos
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  // base para que las imágenes y enlaces de abajo sean direcciones completas
  metadataBase: new URL(urlSitio),
  title: {
    // menos de 60 caracteres para que Google no lo corte
    default: "Oficinas y salas de juntas en Monterrey y CDMX | Ovye",
    template: "%s | Ovye Business Center",
  },
  description:
    "Centro de negocios en Monterrey con oficinas privadas, oficinas virtuales, salas de juntas y área común. Domicilio fiscal y comercial también en CDMX.",
  keywords: [
    "oficinas virtuales Monterrey",
    "oficinas privadas Monterrey",
    "renta de salas de juntas",
    "centro de negocios Monterrey",
    "domicilio fiscal CDMX",
    "centro de negocios San Pedro Garza García",
  ],
  // vista previa al compartir el enlace en WhatsApp, Facebook, etc.
  openGraph: { ...ogBase, url: "/" },
  twitter: { card: "summary_large_image" },
  robots: permitirIndexar ? { index: true, follow: true } : { index: false, follow: false },
};

// Color de la barra del navegador en celulares
export const viewport: Viewport = { themeColor: "#395cc7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${jost.variable} ${inter.variable} h-full antialiased`}>
      {/* El encabezado y el pie van en app/(sitio)/layout.tsx; el panel /admin tiene el suyo */}
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
