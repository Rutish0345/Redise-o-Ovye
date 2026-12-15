import type { Metadata } from "next";

import { metaDePagina } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Eye, Target } from "lucide-react";

import { nosotros } from "@/data/contenido";
import BannerContacto from "@/components/ui/BannerContacto";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Ovye Business Center: centro de negocios con oficinas virtuales, coworking y salas de reuniones. Conoce nuestra misión y visión.",
  ...metaDePagina("/nosotros"),
};

export default function PaginaNosotros() {
  const { antetitulo, titulo, texto, misionVision, mision, vision, cta } = nosotros;

  return (
    <>
      {/* Presentación: texto a la izquierda y foto a la derecha */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-20">
        <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-ovye-gris">
          <Link href="/" className="hover:text-ovye-azul">Inicio</Link>
          <ChevronRight className="size-4" />
          <span className="text-ovye-negro">Nosotros</span>
        </nav>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-ovye-gris">{antetitulo}</p>
            <h1 className="mt-2 text-4xl font-bold uppercase leading-tight text-ovye-azul sm:text-5xl">{titulo}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ovye-gris">{texto}</p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl">
            <Image src="/img/espacios/nosotros.jpg" alt="Ovye Business Center" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Misión y visión: el texto largo a la izquierda y las versiones cortas en cuadros */}
      <section className="bg-ovye-azul-claro">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-ovye-gris">{misionVision.antetitulo}</p>
            <h2 className="mt-2 text-3xl font-bold uppercase leading-tight text-ovye-azul sm:text-4xl">{misionVision.titulo}</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-ovye-gris">
              {misionVision.parrafos.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>

          <div data-aparecer-grupo suppressHydrationWarning className="space-y-6">
            {[
              { Icono: Target, nombre: "Misión", texto: mision },
              { Icono: Eye, nombre: "Visión", texto: vision },
            ].map(({ Icono, nombre, texto }) => (
              <div key={nombre} className="flex gap-5 rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ovye-azul text-white">
                  <Icono className="size-7" />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-ovye-azul">{nombre}</h3>
                  <p className="mt-2 leading-relaxed text-ovye-negro">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BannerContacto titulo={cta} />
    </>
  );
}
