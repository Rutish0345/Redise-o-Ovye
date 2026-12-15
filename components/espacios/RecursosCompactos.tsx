import { Building2, Car, Coffee, Globe, ShieldCheck, Users, type LucideIcon } from "lucide-react";

import { beneficios } from "@/data/contenido";

const iconos: Record<string, LucideIcon> = { Globe, Users, Car, Coffee, Building2, ShieldCheck };

// Versión corta de "Recursos" para las páginas de espacios: solo icono y nombre.
// La versión completa, con descripción, está en el inicio.
export default function RecursosCompactos({ titulo, sinSalas = false }: { titulo: string; sinSalas?: boolean }) {
  const lista = sinSalas ? beneficios.filter((b) => b.icono !== "Users") : beneficios;
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-center text-2xl font-bold text-ovye-azul sm:text-3xl">{titulo}</h2>
        <ul data-aparecer-grupo suppressHydrationWarning className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {lista.map((b) => {
            const Icono = iconos[b.icono];
            return (
              <li key={b.titulo} className="flex flex-col items-center text-center">
                <span className="grid size-14 place-items-center rounded-2xl bg-ovye-azul-claro text-ovye-azul">
                  <Icono className="size-7" strokeWidth={1.5} />
                </span>
                <span className="mt-3 text-sm font-semibold leading-snug text-ovye-negro">{b.titulo}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
