import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BotonWhatsApp from "@/components/layout/BotonWhatsApp";
import AnimarAlScroll from "@/components/layout/AnimarAlScroll";

// Estructura de las páginas públicas: encabezado, contenido y pie
export default function LayoutSitio({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <BotonWhatsApp />
      <AnimarAlScroll />
    </>
  );
}
