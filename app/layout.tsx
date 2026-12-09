import type { Metadata } from "next";
import { Inter, Jost } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BotonWhatsApp from "@/components/layout/BotonWhatsApp";
import AnimarAlScroll from "@/components/layout/AnimarAlScroll";
import { urlSitio } from "@/lib/url";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
// Inter en los párrafos: se lee más clara que Mulish, sobre todo en textos chicos
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  // base para que las imágenes y enlaces de abajo sean direcciones completas
  metadataBase: new URL(urlSitio),
  title: {
    default: "Ovye Business Center | Oficinas privadas, virtuales y salas de juntas",
    template: "%s | Ovye Business Center",
  },
  description:
    "Centro de negocios en Monterrey con oficinas privadas, oficinas virtuales, salas de juntas y coworking. Domicilio fiscal y comercial también en CDMX.",
  keywords: [
    "oficinas virtuales Monterrey",
    "oficinas privadas Monterrey",
    "renta de salas de juntas",
    "coworking Monterrey",
    "domicilio fiscal CDMX",
    "centro de negocios San Pedro Garza García",
  ],
  // vista previa al compartir el enlace en WhatsApp, Facebook, etc.
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Ovye Business Center",
    images: [{ url: "/img/espacios/recepcion.jpeg", width: 1147, height: 860, alt: "Recepción de Ovye Business Center" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${jost.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BotonWhatsApp />
        <AnimarAlScroll />
      </body>
    </html>
  );
}
