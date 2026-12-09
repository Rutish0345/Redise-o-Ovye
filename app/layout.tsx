import type { Metadata } from "next";
import { Jost, Mulish } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BotonWhatsApp from "@/components/layout/BotonWhatsApp";
import AnimarAlScroll from "@/components/layout/AnimarAlScroll";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const mulish = Mulish({ variable: "--font-mulish", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Ovye Business Center | Oficinas privadas, virtuales y salas de juntas",
    template: "%s | Ovye Business Center",
  },
  description:
    "Centro de negocios en Monterrey con oficinas privadas, oficinas virtuales, salas de juntas y coworking. Domicilio fiscal y comercial también en CDMX.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${jost.variable} ${mulish.variable} h-full antialiased`}>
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
