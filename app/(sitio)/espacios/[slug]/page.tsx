import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { espacios, buscarEspacio } from "@/data/espacios";
import Encabezado from "@/components/espacios/Encabezado";
import Descripcion from "@/components/espacios/Descripcion";
import ServiciosVirtuales from "@/components/espacios/ServiciosVirtuales";
import Planes from "@/components/espacios/Planes";
import ContactoEspacio from "@/components/espacios/ContactoEspacio";
import RecursosCompactos from "@/components/espacios/RecursosCompactos";
import Sedes from "@/components/inicio/Sedes";

// Una sola plantilla para las 3 páginas: oficinas privadas, virtuales y salas de juntas
export function generateStaticParams() {
  return espacios.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/espacios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const espacio = buscarEspacio(slug);
  if (!espacio) return {};
  return {
    title: espacio.nombre,
    description: espacio.resumen,
    alternates: { canonical: `/espacios/${slug}` },
    openGraph: { images: [{ url: espacio.imagenes[0], alt: espacio.nombre }] },
  };
}

// La página no lee params directamente: lo hace el contenido dentro de Suspense,
// así Next comparte la misma "carcasa" entre los 3 espacios y la navegación es instantánea
export default function PaginaEspacio({ params }: PageProps<"/espacios/[slug]">) {
  return (
    <Suspense fallback={<Cargando />}>
      <ContenidoEspacio params={params} />
    </Suspense>
  );
}

// Lo que se ve el instante en que carga (casi no se alcanza a notar)
function Cargando() {
  return (
    <div className="mx-auto min-h-svh max-w-6xl animate-pulse px-5 pt-12 pb-16">
      <div className="h-4 w-40 rounded bg-black/10" />
      <div className="mt-6 h-12 w-2/3 rounded bg-black/10" />
      <div className="mt-10 aspect-[16/7] rounded-3xl bg-black/10" />
    </div>
  );
}

async function ContenidoEspacio({ params }: { params: PageProps<"/espacios/[slug]">["params"] }) {
  const { slug } = await params;
  const espacio = buscarEspacio(slug);
  if (!espacio) notFound();

  const esVirtual = slug === "oficinas-virtuales";

  return (
    <>
      <Encabezado nombre={espacio.nombre} resumen={espacio.resumen} imagenes={espacio.imagenes} />

      {/* 1. Contenido del espacio */}
      {esVirtual ? (
        <>
          {/* Virtuales: texto, luego los 3 beneficios principales y "Más beneficios" */}
          <Descripcion titulo={espacio.titulo} parrafos={espacio.descripcion} />
          <ServiciosVirtuales masBeneficios={espacio.incluye} />
          <Planes />
        </>
      ) : (
        <Descripcion
          titulo={espacio.titulo}
          parrafos={espacio.descripcion}
          tituloLista={espacio.tituloIncluye}
          lista={espacio.incluye}
        />
      )}

      {/* 2. Lo que comparten todos los espacios, en versión corta.
          Los testimonios se quedan solo en el inicio. */}
      <RecursosCompactos titulo={espacio.tituloRecursos} />

      {/* En el sitio original, oficinas virtuales muestra las ubicaciones */}
      {esVirtual && <Sedes filtroInicial="virtuales" />}

      <ContactoEspacio titulo={espacio.tituloContacto} servicio={espacio.nombre} />
    </>
  );
}
