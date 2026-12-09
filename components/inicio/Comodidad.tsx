import Image from "next/image";

import { inicio } from "@/data/contenido";

// "Trabaja con Comodidad": texto a la izquierda y foto a la derecha
export default function Comodidad() {
  const { antetitulo, titulo, parrafos, imagen } = inicio.comodidad;

  return (
    <section id="comodidad" data-aparecer-grupo suppressHydrationWarning className="mx-auto grid max-w-6xl scroll-mt-32 items-center gap-12 px-5 py-20 lg:grid-cols-2">
      <div>
        <p className="font-semibold text-ovye-gris">{antetitulo}</p>
        <h2 className="mt-2 text-3xl font-bold uppercase leading-tight text-ovye-azul sm:text-4xl">{titulo}</h2>
        <div className="mt-6 space-y-4 text-ovye-gris">
          {parrafos.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </div>

      <div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
          <Image src={imagen.src} alt={imagen.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
