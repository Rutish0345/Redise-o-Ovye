import Image from "next/image";
import Link from "next/link";
import { ClipboardList, Monitor, PenTool, type LucideIcon } from "lucide-react";

import { inicio } from "@/data/contenido";
import TextoEscrito from "./TextoEscrito";

const iconos: Record<string, LucideIcon> = { Monitor, PenTool, ClipboardList };

// Hero con imagen de fondo, título que se escribe solo y las 3 tarjetas del sitio original
export default function Hero() {
  const { antetitulo, titulo, palabras } = inicio.hero;

  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/img/espacios/recepcion.jpeg"
        alt="Recepción de Ovye Business Center"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />

      <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-5 pt-24 pb-16 text-center text-white">
        <p className="font-semibold uppercase tracking-[0.2em] text-white/80">{antetitulo}</p>

        <h1 className="mt-4 text-5xl font-bold uppercase leading-none sm:text-7xl">
          {titulo}
          {/* altura fija para que lo de abajo no brinque al escribir */}
          <span className="mt-2 block min-h-[1.1em] text-ovye-verde">
            <TextoEscrito palabras={palabras} />
          </span>
        </h1>
      </div>

      {/* Tarjetas: Oficinas equipadas, Servicios digitales, Salas de juntas */}
      <div className="mx-auto grid max-w-6xl gap-4 px-5 pb-12 md:grid-cols-3">
        {inicio.tarjetas.map((t, i) => {
          const Icono = iconos[t.icono];
          return (
            <Link
              key={t.titulo}
              href={t.href}
              className="group flex items-start gap-4 rounded-xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <span className={`grid size-14 shrink-0 place-items-center rounded-lg ${i === 1 ? "bg-ovye-azul text-white" : "bg-white text-ovye-azul"}`}>
                <Icono className="size-7" />
              </span>
              <span>
                <span className="block font-titulos text-xl font-semibold">{t.titulo}</span>
                <span className="mt-1 block text-sm text-white/80">{t.texto}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
