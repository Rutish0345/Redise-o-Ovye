import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { espacios } from "@/data/espacios";

export default function Servicios() {
  return (
    <section id="espacios" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-20">
      <p className="text-center font-semibold uppercase tracking-wide text-ovye-verde-oscuro">
        Nuestros espacios
      </p>
      <h2 className="mt-2 text-center text-3xl font-bold text-ovye-negro sm:text-4xl">
        Elige cómo quieres trabajar
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {espacios.map((e) => (
          <Link
            key={e.slug}
            href={`/espacios/${e.slug}`}
            className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[4/3]">
              <Image src={e.imagenes[0]} alt={e.nombre} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-ovye-azul">{e.nombre}</h3>
              <p className="mt-3 text-ovye-gris">{e.resumen}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-ovye-negro group-hover:text-ovye-azul">
                Ver detalles <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
