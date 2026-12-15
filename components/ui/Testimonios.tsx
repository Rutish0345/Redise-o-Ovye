import { Quote } from "lucide-react";

import { testimonios } from "@/data/contenido";

// Las 3 opiniones en cuadros. En computadora se ven las 3; en celular se deslizan de lado.
export default function Testimonios() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:py-20">
      <h2 data-aparecer suppressHydrationWarning className="text-center text-3xl font-bold text-ovye-azul sm:text-5xl">Testimonios</h2>

      <div data-aparecer-grupo suppressHydrationWarning className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mt-12 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {testimonios.map((t) => (
          <figure
            key={t.nombre}
            className="flex w-[85%] shrink-0 snap-center flex-col rounded-3xl border border-black/10 bg-white p-6 transition sm:p-8 md:w-auto duration-300 hover:-translate-y-1 hover:border-ovye-azul hover:shadow-lg"
          >
            <Quote className="size-8 text-ovye-verde sm:size-10" />
            <blockquote className="mt-4 flex-1 leading-relaxed text-ovye-negro sm:mt-5 sm:text-lg">{t.texto}</blockquote>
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
