import type { Metadata } from "next";

import { metaDePagina } from "@/lib/seo";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import DirectorioSedes from "@/components/sedes/DirectorioSedes";
import { inicio } from "@/data/contenido";

export const metadata: Metadata = {
  title: "Ubicaciones",
  description:
    "Sedes de Ovye Business Center: 5 en Monterrey y San Pedro Garza García, y 7 ubicaciones para oficina virtual en la Ciudad de México.",
  ...metaDePagina("/sedes"),
};

export default function PaginaSedes() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-10">
        <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-ovye-gris">
          <Link href="/" className="hover:text-ovye-azul">Inicio</Link>
          <ChevronRight className="size-4" />
          <span className="text-ovye-negro">Ubicaciones</span>
        </nav>
        <p className="mt-6 font-semibold text-ovye-gris">{inicio.ubicaciones.antetitulo}</p>
        <h1 className="mt-1 text-4xl font-bold uppercase text-ovye-azul sm:text-6xl">{inicio.ubicaciones.titulo}</h1>
      </section>

      <DirectorioSedes />
    </>
  );
}
