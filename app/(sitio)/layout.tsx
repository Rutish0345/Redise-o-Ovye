import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BotonWhatsApp from "@/components/layout/BotonWhatsApp";
import AnimarAlScroll from "@/components/layout/AnimarAlScroll";

// Estructura de las páginas públicas: encabezado, contenido y pie
export default function LayoutSitio({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Primer elemento con Tab: brinca el menú y va directo al contenido */}
      <a href="#contenido" className="saltar-contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer />
      <aside aria-label="Contacto rápido">
        <BotonWhatsApp />
      </aside>
      <AnimarAlScroll />
    </>
  );
}
