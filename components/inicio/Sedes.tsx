"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Phone } from "lucide-react";

import { sedes, sedesPresenciales, fotoSede, direccionCompleta } from "@/data/sedes";
import { inicio } from "@/data/contenido";

// Igual que el menú "Ubicaciones" del sitio original: Presenciales y Virtuales.
// Las 5 de Monterrey aparecen en ambas, por eso Virtuales son 12.
const filtros = [
  { valor: "presenciales", texto: "Presenciales", lista: sedesPresenciales },
  { valor: "virtuales", texto: "Virtuales", lista: sedes },
] as const;


// Separación real entre tarjetas (gap-6 está en rem y crece en pantallas grandes)
const separacion = (el: HTMLElement) => parseFloat(getComputedStyle(el).columnGap) || 0;

type Filtro = "presenciales" | "virtuales";

// filtroInicial: en la página de oficinas virtuales empieza en "Virtuales"
export default function Sedes({ filtroInicial = "presenciales" }: { filtroInicial?: Filtro }) {
  const [filtro, setFiltro] = useState<Filtro>(filtroInicial);
  const lista = filtros.find((f) => f.valor === filtro)!.lista;

  // Carrusel: se mueve con las flechas o deslizando con el dedo
  const pista = useRef<HTMLDivElement>(null);
  const [vista, setVista] = useState({ desde: 1, hasta: 4 });

  // Calcula qué tarjetas se están viendo para el contador y las flechas
  const medir = () => {
    const el = pista.current;
    if (!el || !el.firstElementChild) return;
    const gap = separacion(el);
    const paso = (el.firstElementChild as HTMLElement).offsetWidth + gap;
    const visibles = Math.max(1, Math.round((el.clientWidth + gap) / paso));
    // Si todas caben (ej. las 5 presenciales en cuadrícula), no hay nada que desplazar
    const todas = el.scrollWidth <= el.clientWidth + 1;
    const desde = todas ? 1 : Math.round(el.scrollLeft / paso) + 1;
    const hasta = todas ? lista.length : Math.min(desde + visibles - 1, lista.length);
    // solo actualiza si cambió, para no volver a dibujar de más
    setVista((v) => (v.desde === desde && v.hasta === hasta ? v : { desde, hasta }));
  };

  // Vuelve a medir cuando cambia el tamaño de la pantalla
  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, [filtro]); // eslint-disable-line react-hooks/exhaustive-deps

  const mover = (dir: number) => {
    const el = pista.current;
    if (!el || !el.firstElementChild) return;
    const paso = (el.firstElementChild as HTMLElement).offsetWidth + separacion(el);
    el.scrollBy({ left: dir * paso, behavior: "smooth" });
  };

  const cambiarFiltro = (valor: Filtro) => {
    setFiltro(valor);
    pista.current?.scrollTo({ left: 0 });
  };

  // Las 5 presenciales caben en computadora como cuadrícula (3 + 2), sin flechas
  const enCuadricula = lista.length <= 5;
  const alInicio = vista.desde <= 1;
  const alFinal = vista.hasta >= lista.length;

  return (
    <section className="bg-ovye-azul-claro">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-20">
        <p className="text-center font-semibold text-ovye-gris">{inicio.ubicaciones.antetitulo}</p>
        <h2 data-aparecer suppressHydrationWarning className="mt-2 text-center text-3xl font-bold text-ovye-azul sm:text-5xl">
          {inicio.ubicaciones.titulo}
        </h2>

        {/* aria-pressed le dice al lector de pantalla cuál filtro está activo */}
        <div role="group" aria-label="Tipo de sede" className="mt-6 flex sm:mt-8 flex-wrap justify-center gap-3">
          {filtros.map((f) => (
            <button
              key={f.valor}
              onClick={() => cambiarFiltro(f.valor)}
              aria-pressed={filtro === f.valor}
              className={`rounded-lg border px-5 py-2.5 font-medium transition ${
                filtro === f.valor
                  ? "border-ovye-azul bg-ovye-azul text-white"
                  : "border-ovye-gris-claro bg-white text-ovye-negro hover:border-ovye-azul hover:text-ovye-azul"
              }`}
            >
              {f.texto} ({f.lista.length})
            </button>
          ))}
        </div>

        <div data-aparecer suppressHydrationWarning role="region" aria-roledescription="carrusel" aria-label="Sedes" className="relative mt-6 sm:mt-10">
          {/* Flecha izquierda, a un lado de las tarjetas */}
          <button
            onClick={() => mover(-1)}
            disabled={alInicio}
            aria-label="Ver sedes anteriores"
            className="absolute -left-3 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ovye-azul shadow-lg ring-1 ring-black/5 transition hover:bg-ovye-azul hover:text-white disabled:pointer-events-none disabled:opacity-0 xl:-left-16"
          >
            <ChevronLeft className="size-6" />
          </button>

          {/* 5 tarjetas a la vista en monitores grandes, 4 en computadora, 2 en tablet y 1 en celular */}
          <div
            ref={pista}
            onScroll={medir}
            className={`flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              enCuadricula ? "lg:flex-wrap lg:justify-center lg:overflow-visible" : ""
            }`}
          >
            {lista.map((s) => (
              // "relative": así el texto oculto para lectores (sr-only) se queda dentro de la tarjeta
              // y no ensancha la página cuando la tarjeta está fuera de vista
              <article
                key={s.slug}
                // Si el foco llega a una tarjeta escondida (con Tab), el carrusel se mueve hasta ella
                onFocus={(e) => e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" })}
                className={`relative flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 sm:w-[calc((100%-1.5rem)/2)] ${
                  enCuadricula ? "lg:w-[calc((100%-3rem)/3)] 3xl:w-[calc((100%-6rem)/5)]" : "lg:w-[calc((100%-4.5rem)/4)] 3xl:w-[calc((100%-6rem)/5)]"
                }`}
              >
                <div className="relative aspect-[16/9] sm:aspect-[4/3]">
                  {fotoSede(s) ? (
                    <Image src={fotoSede(s)!} alt="" fill sizes="(min-width: 2560px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  ) : (
                    // Sedes de CDMX: solo domicilio, sin foto de oficina
                    <div className="grid h-full place-items-center bg-gradient-to-br from-ovye-azul to-ovye-azul-oscuro text-white">
                      <span className="flex flex-col items-center gap-2">
                        <MapPin className="size-10" strokeWidth={1.5} />
                        <span className="text-sm font-semibold">Oficina virtual</span>
                      </span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ovye-azul">
                    {s.ciudad}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold text-ovye-negro">{s.nombre}</h3>
                  <p className="mt-3 flex gap-2 text-sm text-ovye-gris">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-ovye-azul" />
                    {direccionCompleta(s)}
                  </p>
                  {s.telefono && (
                    <a href={`tel:+52${s.telefono.replace(/\s/g, "")}`} className="mt-1 flex items-center gap-2 py-1.5 text-sm font-semibold text-ovye-azul">
                      <Phone className="size-4" /> {s.telefono}
                    </a>
                  )}
                  <Link href={`/sedes/${s.slug}`} className="mt-auto pt-5 font-semibold text-ovye-negro hover:text-ovye-azul">
                    Ver sede<span className="sr-only"> {s.nombre}</span> <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Flecha derecha */}
          <button
            onClick={() => mover(1)}
            disabled={alFinal}
            aria-label="Ver más sedes"
            className="absolute -right-3 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ovye-azul shadow-lg ring-1 ring-black/5 transition hover:bg-ovye-azul hover:text-white disabled:pointer-events-none disabled:opacity-0 xl:-right-16"
          >
            <ChevronRight className="size-6" />
          </button>
        </div>

        {/* Contador */}
        <p aria-live="polite" className="mt-4 text-center sm:mt-8 text-sm text-ovye-gris">
          {vista.desde}–{vista.hasta} de {lista.length}
        </p>
      </div>
    </section>
  );
}
