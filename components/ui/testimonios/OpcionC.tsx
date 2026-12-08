"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { testimonios } from "@/data/contenido";
import { useCarrusel } from "./useCarrusel";

// Opción C: foto real de Ovye a un lado y la opinión con flechas al otro
export default function OpcionC() {
  const { actual, setActual, mover } = useCarrusel(testimonios.length);
  const t = testimonios[actual];

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
        <Image src="/img/espacios/recepcion.jpeg" alt="Recepción de Ovye Business Center" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>

      <div>
        <p className="font-semibold text-ovye-gris">Ovye Business Center</p>
        <h2 className="mt-2 text-3xl font-bold uppercase text-ovye-azul sm:text-5xl">Testimonios</h2>

        <figure key={actual} className="mt-8 animate-[aparecer_0.5s_ease-out]">
          <Quote className="size-10 text-ovye-verde" />
          <blockquote className="mt-4 text-xl leading-relaxed text-ovye-negro">{t.texto}</blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-ovye-azul font-titulos text-lg font-semibold text-white">
              {t.nombre[0]}
            </span>
            <span className="font-semibold text-ovye-azul">{t.nombre}</span>
          </figcaption>
        </figure>

        <div className="mt-8 flex items-center gap-4">
          <button onClick={() => mover(-1)} aria-label="Testimonio anterior" className="grid size-11 place-items-center rounded-full border border-ovye-azul text-ovye-azul transition hover:bg-ovye-azul hover:text-white">
            <ChevronLeft className="size-5" />
          </button>
          <button onClick={() => mover(1)} aria-label="Siguiente testimonio" className="grid size-11 place-items-center rounded-full border border-ovye-azul text-ovye-azul transition hover:bg-ovye-azul hover:text-white">
            <ChevronRight className="size-5" />
          </button>
          <div className="ml-2 flex gap-2">
            {testimonios.map((x, i) => (
              <button
                key={x.nombre}
                onClick={() => setActual(i)}
                aria-label={`Ver testimonio de ${x.nombre}`}
                className={`h-2 rounded-full transition-all ${i === actual ? "w-8 bg-ovye-verde" : "w-2 bg-ovye-gris-claro hover:bg-ovye-gris"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
