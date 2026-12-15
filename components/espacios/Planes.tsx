"use client";

import { useRef, useState } from "react";
import { ArrowRight, CircleCheck, X } from "lucide-react";

import { planes, serviciosDelPlan } from "@/data/planes";
import { sitio } from "@/data/sitio";

// El botón de cada plan abre WhatsApp con el nombre del plan ya escrito
function linkPlan(plan: string) {
  const mensaje = `¡Hola! Quisiera recibir información del plan ${plan}`;
  return `https://wa.me/${sitio.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

// Quita "Oficina Virtual" para las tarjetas y pestañas: "Básico", "Pro"...
const corto = (nombre: string) => nombre.replace("Oficina Virtual ", "");

// Tarjetas cortas de cada plan; al dar clic se abre una ventana
// con todos sus servicios y pestañas arriba para pasar a los otros planes
export default function Planes() {
  const ventana = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState(0);

  const abrir = (i: number) => {
    setActual(i);
    ventana.current?.showModal();
  };

  const plan = planes[actual];
  const servicios = serviciosDelPlan(actual);

  return (
    <section className="bg-ovye-azul-claro">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold uppercase text-ovye-azul sm:text-5xl">
          Nuestros planes de Oficinas Virtuales
        </h2>

        <div data-aparecer-grupo suppressHydrationWarning className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {planes.map((p, i) => (
            <button
              key={p.nombre}
              onClick={() => abrir(i)}
              className="group flex flex-col items-start rounded-3xl bg-white p-7 text-left ring-1 ring-black/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-ovye-azul"
            >
              <span className="text-sm font-semibold text-ovye-gris">Plan {i + 1}</span>
              <span className="mt-1 font-titulos text-3xl font-bold text-ovye-azul">{corto(p.nombre)}</span>
              {p.precio && <span className="mt-2 text-xl font-bold text-ovye-negro">{p.precio}</span>}
              <span className="mt-3 text-ovye-gris">{serviciosDelPlan(i).length} servicios incluidos</span>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-ovye-negro group-hover:text-ovye-azul">
                Ver beneficios <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Ventana del plan (dialog nativo: se cierra con Esc o con el fondo) */}
      <dialog
        ref={ventana}
        aria-labelledby="titulo-plan"
        onClick={(e) => e.target === ventana.current && ventana.current?.close()}
        className="m-auto w-[min(92vw,40rem)] rounded-3xl p-0 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[85vh] flex-col">
          {/* Pestañas para cambiar de plan sin cerrar */}
          <div className="flex items-center gap-2 border-b border-black/10 p-4">
            <div role="group" aria-label="Planes" className="flex flex-1 gap-1 overflow-x-auto rounded-xl bg-ovye-azul-claro p-1">
              {planes.map((p, i) => (
                <button
                  key={p.nombre}
                  onClick={() => setActual(i)}
                  aria-pressed={i === actual}
                  className={`flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    i === actual ? "bg-ovye-azul text-white shadow" : "text-ovye-azul hover:bg-white"
                  }`}
                >
                  {corto(p.nombre)}
                </button>
              ))}
            </div>
            <button onClick={() => ventana.current?.close()} aria-label="Cerrar" className="grid size-10 shrink-0 place-items-center rounded-full text-ovye-gris hover:bg-black/5">
              <X className="size-5" />
            </button>
          </div>

          <div className="overflow-y-auto p-7">
            <h3 id="titulo-plan" className="text-2xl font-bold text-ovye-azul">{plan.nombre}</h3>
            {plan.precio && <p className="mt-1 text-xl font-bold text-ovye-negro">{plan.precio}</p>}

            <ul className="mt-6 space-y-3">
              {servicios.map((s) => (
                <li key={s.texto} className={`flex gap-3 ${s.nuevo ? "font-semibold text-ovye-negro" : "text-ovye-gris"}`}>
                  <CircleCheck className={`mt-0.5 size-5 shrink-0 ${s.nuevo ? "text-ovye-verde-oscuro" : "text-ovye-gris-claro"}`} />
                  {s.texto}
                </li>
              ))}
            </ul>
            {plan.anterior && (
              <p className="mt-5 text-sm text-ovye-gris">En gris, lo que ya incluye el plan {plan.anterior}.</p>
            )}
          </div>

          <div className="border-t border-black/10 p-5">
            <a
              href={linkPlan(plan.nombre)}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg bg-ovye-azul px-5 py-3.5 text-center font-semibold text-white transition hover:bg-ovye-azul-oscuro"
            >
              Solicitar información por WhatsApp<span className="sr-only"> (abre en otra pestaña)</span>
            </a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
