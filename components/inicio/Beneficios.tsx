import { Building2, Car, Coffee, Globe, ShieldCheck, Users, type LucideIcon } from "lucide-react";

import { beneficios } from "@/data/contenido";

// En data/contenido.ts el icono va como texto; aquí se convierte en componente
const iconos: Record<string, LucideIcon> = { Globe, Users, Car, Coffee, Building2, ShieldCheck };

type Props = { antetitulo?: string; titulo: string };

// "Explora Nuestros Recursos Completos": cada recurso en su cuadro,
// con el icono al centro. Al pasar el mouse el cuadro se marca en azul.
export default function Beneficios({ antetitulo = "Impulsa tu negocio", titulo }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:py-20">
      <p className="text-center font-semibold text-ovye-gris">{antetitulo}</p>
      <h2 data-aparecer suppressHydrationWarning className="mx-auto mt-2 max-w-4xl text-center text-3xl font-bold leading-tight text-ovye-azul sm:text-5xl">
        {titulo}
      </h2>

      <div data-aparecer-grupo suppressHydrationWarning className="mt-8 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-6 lg:grid-cols-3 3xl:grid-cols-6">
        {beneficios.map((b) => {
          const Icono = iconos[b.icono];
          return (
            <div
              key={b.titulo}
              className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-3 sm:block sm:rounded-3xl sm:px-8 sm:py-10 sm:text-center transition duration-300 hover:-translate-y-1 hover:border-ovye-azul hover:shadow-lg"
            >
              <Icono className="size-7 shrink-0 text-ovye-azul sm:mx-auto sm:size-16" strokeWidth={1.3} />
              <h3 className="hyphens-auto break-words text-sm font-semibold leading-tight text-ovye-azul sm:mt-6 sm:text-xl">{b.titulo}</h3>
              <p className="mt-3 hidden leading-relaxed text-ovye-gris sm:block">{b.texto}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
