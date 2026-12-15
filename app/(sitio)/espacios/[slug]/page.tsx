import type { Metadata } from "next";

import { metaDePagina } from "@/lib/seo";
import { notFound } from "next/navigation";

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
    ...metaDePagina(`/espacios/${slug}`, { url: espacio.imagenes[0], alt: espacio.nombre }),
  };
}

// Las 3 páginas ya se generan completas al compilar (generateStaticParams), así que
// se leen los params sin Suspense: el HTML llega con todo el contenido visible desde
// el principio (antes quedaba escondido hasta que cargaba JavaScript). instant = false
// le avisa a Next que está bien esperar al servidor al navegar a esta ruta.
export const instant = false;

export default async function PaginaEspacio({ params }: PageProps<"/espacios/[slug]">) {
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
      <RecursosCompactos titulo={espacio.tituloRecursos} sinSalas={slug === "salas-de-juntas"} />

      {/* En el sitio original, oficinas virtuales muestra las ubicaciones */}
      {esVirtual && <Sedes filtroInicial="virtuales" />}

      <ContactoEspacio titulo={espacio.tituloContacto} servicio={espacio.nombre} />
    </>
  );
}
