import { Quote } from "lucide-react";

import { testimonios } from "@/data/contenido";

// Las 3 opiniones a la vista, en cuadros como los de "Recursos"
export default function Testimonios() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 data-aparecer suppressHydrationWarning className="text-center text-3xl font-bold uppercase text-ovye-azul sm:text-5xl">Testimonios</h2>

      <div data-aparecer-grupo suppressHydrationWarning className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonios.map((t) => (
          <figure
            key={t.nombre}
            className="flex flex-col rounded-3xl border border-black/10 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-ovye-azul hover:shadow-lg"
          >
            <Quote className="size-10 text-ovye-verde" />
            <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ovye-negro">{t.texto}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-black/10 pt-5">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-ovye-azul font-titulos text-lg font-semibold text-white">
                {t.nombre[0]}
              </span>
              <span className="font-semibold text-ovye-azul">{t.nombre}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
