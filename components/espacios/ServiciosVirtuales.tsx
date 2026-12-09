import { CircleCheck, Headset, Mail, MapPinned, type LucideIcon } from "lucide-react";

import { serviciosVirtuales } from "@/data/espacios";

const iconos: LucideIcon[] = [MapPinned, Mail, Headset];

// Un solo bloque: a la izquierda, grandes, los 3 beneficios principales;
// a la derecha, en un cuadro azul, "Más beneficios"
export default function ServiciosVirtuales({ masBeneficios }: { masBeneficios: string[] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <h2 className="text-3xl font-bold uppercase text-ovye-azul sm:text-5xl">Beneficios</h2>

      <div data-aparecer-grupo suppressHydrationWarning className="mt-10 grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          {serviciosVirtuales.map((s, i) => {
            const Icono = iconos[i];
            return (
              <div
                key={s.nombre}
                className="flex items-center gap-6 rounded-3xl border border-black/10 bg-white p-6 transition duration-300 hover:border-ovye-azul hover:shadow-lg"
              >
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-ovye-azul-claro text-ovye-azul">
                  <Icono className="size-8" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-ovye-azul">{s.nombre}</h3>
                  <p className="mt-1 text-ovye-gris">{s.detalle}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-ovye-azul p-8 text-white lg:col-span-2">
          <h3 className="text-2xl font-semibold">Más beneficios</h3>
          <ul className="mt-6 space-y-4">
            {masBeneficios.map((b) => (
              <li key={b} className="flex items-center gap-3 border-b border-white/15 pb-4 last:border-0 last:pb-0">
                <CircleCheck className="size-5 shrink-0 text-ovye-verde" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
