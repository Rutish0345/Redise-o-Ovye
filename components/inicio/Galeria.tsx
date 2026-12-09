import Image from "next/image";

import { inicio } from "@/data/contenido";

// Las 4 fotos del sitio original con su título arriba.
// En computadora, al pasar el mouse la foto crece y sube su nombre;
// en celular el nombre siempre se ve.
export default function Galeria() {
  const { fotos, titulo } = inicio.galeria;

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <h2 data-aparecer suppressHydrationWarning className="mx-auto max-w-3xl text-center text-3xl font-bold uppercase leading-tight text-ovye-azul sm:text-4xl">
        {titulo}
      </h2>

      <div data-aparecer-grupo suppressHydrationWarning className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {fotos.map((f) => (
          <figure
            key={f.titulo}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:aspect-[3/4]"
          >
            <Image
              src={f.src}
              alt={f.titulo}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ovye-azul/90 via-ovye-azul/50 to-transparent p-5 pt-16 font-titulos text-xl font-semibold text-white transition duration-300 lg:translate-y-full lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
              {f.titulo}
            </figcaption>
          </figure>
        ))}
      </div>

    </section>
  );
}
