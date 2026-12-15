import Image from "next/image";
import Link from "next/link";

import { inicio } from "@/data/contenido";

// "¡Contáctanos Hoy!" que se repite al final de varias páginas
// titulo es opcional: Nosotros usa uno distinto al del inicio
export default function BannerContacto({ titulo = inicio.cta.titulo }: { titulo?: string }) {
  const { texto, boton } = inicio.cta;

  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/img/espacios/sala-de-juntas.jpeg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      {/* Velo más oscuro para que el texto blanco tenga buen contraste sobre la foto */}
      <div className="absolute inset-0 -z-10 bg-ovye-azul-oscuro/90" />

      <div data-aparecer suppressHydrationWarning className="mx-auto max-w-3xl px-5 py-20 text-center text-white">
        <h2 className="text-3xl font-bold uppercase leading-tight sm:text-4xl">{titulo}</h2>
        <p className="mt-4 text-lg text-white">{texto}</p>
        <Link href="/contacto" className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-ovye-azul transition hover:bg-ovye-verde hover:text-ovye-negro">
          {boton}
        </Link>
      </div>
    </section>
  );
}
