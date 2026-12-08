"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { testimonios } from "@/data/contenido";
import { useCarrusel } from "./useCarrusel";

// Opción B: carrusel compacto sobre el azul de Ovye, sin foto de fondo
export default function OpcionB() {
  const { actual, setActual, mover } = useCarrusel(testimonios.length);
  const t = testimonios[actual];

  return (
    <section className="bg-ovye-azul text-white">
      <div className="relative mx-auto max-w-4xl px-16 py-16 text-center">
        <Quote className="mx-auto size-10 text-ovye-verde" />

        <figure key={actual} className="animate-[aparecer_0.5s_ease-out]">
          <blockquote className="mt-5 text-xl leading-relaxed sm:text-2xl">{t.texto}</blockquote>
          <figcaption className="mt-5 font-titulos text-lg font-semibold text-white/75">{t.nombre}</figcaption>
        </figure>

        <div className="mt-6 flex justify-center gap-2">
          {testimonios.map((x, i) => (
            <button
              key={x.nombre}
              onClick={() => setActual(i)}
              aria-label={`Ver testimonio de ${x.nombre}`}
              className={`h-2 rounded-full transition-all ${i === actual ? "w-8 bg-ovye-verde" : "w-2 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>

        <button onClick={() => mover(-1)} aria-label="Testimonio anterior" className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/15 transition hover:bg-white/30">
          <ChevronLeft className="size-5" />
        </button>
        <button onClick={() => mover(1)} aria-label="Siguiente testimonio" className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/15 transition hover:bg-white/30">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
