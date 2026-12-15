import Image from "next/image";

import { inicio } from "@/data/contenido";

// Las 4 fotos del sitio original con su título arriba.
// El nombre siempre se ve; al pasar el mouse la foto crece.
export default function Galeria() {
  const { fotos, titulo } = inicio.galeria;

  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 sm:pb-20">
      <h2 data-aparecer suppressHydrationWarning className="mx-auto max-w-3xl text-center text-3xl font-bold leading-tight text-ovye-azul sm:text-4xl">
        {titulo}
      </h2>

      <div data-aparecer-grupo suppressHydrationWarning className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
        {fotos.map((f) => (
          <figure
            key={f.titulo}
            className="group relative aspect-square overflow-hidden rounded-2xl sm:aspect-[4/3] sm:rounded-3xl shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:aspect-[3/4]"
          >
            <Image
              src={f.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ovye-azul/90 via-ovye-azul/50 to-transparent p-3 pt-10 font-titulos sm:p-5 sm:pt-16 text-base font-semibold text-white sm:text-xl">
              {f.titulo}
            </figcaption>
          </figure>
        ))}
      </div>

    </section>
  );
}
