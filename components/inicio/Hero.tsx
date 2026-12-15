import Image from "next/image";
import Link from "next/link";
import { ClipboardList, MapPin, Monitor, PenTool, type LucideIcon } from "lucide-react";

import { inicio } from "@/data/contenido";
import TextoEscrito from "./TextoEscrito";

const iconos: Record<string, LucideIcon> = { Monitor, PenTool, ClipboardList };

// Primera pantalla: qué ofrece Ovye y dónde, dos botones de acción y las 3 tarjetas de servicios
export default function Hero() {
  const { antetitulo, titulo, frase, palabras } = inicio.hero;

  return (
    <section data-sin-whatsapp className="relative isolate overflow-hidden">
      <Image
        src="/img/espacios/recepcion.jpeg"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pt-10 pb-6 text-center text-white sm:pt-14 sm:pb-8">
        <p className="font-semibold uppercase tracking-[0.2em] text-white/90">{antetitulo}</p>

        <h1 className="mt-3 text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">{titulo}</h1>

        {/* Adorno del sitio original; el título real es el h1 de arriba */}
        <p className="mt-4 text-xl font-semibold sm:text-2xl">
          <span className="text-white/90">{frase} </span>
          <span className="text-ovye-verde">
            <TextoEscrito palabras={palabras} />
          </span>
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contacto"
            className="rounded-lg bg-ovye-verde px-7 py-3.5 font-semibold text-ovye-negro transition hover:bg-ovye-verde-claro"
          >
            Solicitar información
          </Link>
          <Link
            href="/sedes"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/60 px-7 py-3.5 font-semibold text-white transition hover:bg-white/15"
          >
            <MapPin className="size-5" /> Ver sedes
          </Link>
        </div>
      </div>

      {/* Tarjetas con los tres servicios */}
      {/* En celular: solo icono y nombre, para que la primera pantalla no se alargue */}
      <div className="mx-auto grid max-w-6xl gap-3 px-5 pb-8 sm:gap-4 sm:pb-12 md:grid-cols-3">
        {inicio.tarjetas.map((t, i) => {
          const Icono = iconos[t.icono];
          return (
            <Link
              key={t.titulo}
              href={t.href}
              className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/10 p-3 text-white backdrop-blur-md transition hover:bg-white/20 sm:items-start sm:p-5"
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-lg ${i === 1 ? "bg-ovye-azul text-white" : "bg-white text-ovye-azul"}`}>
                <Icono className="size-6" />
              </span>
              <span>
                <span className="block font-titulos text-xl font-semibold">{t.titulo}</span>
                <span className="mt-1 hidden text-sm text-white/90 sm:block">{t.texto}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
