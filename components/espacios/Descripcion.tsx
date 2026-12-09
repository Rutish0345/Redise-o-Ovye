import { CircleCheck } from "lucide-react";

type Props = {
  titulo: string;
  parrafos: string[];
  tituloLista?: string;
  lista?: string[];
};

// Texto del espacio a la izquierda y lo que incluye en un cuadro a la derecha.
// Si no hay lista, el texto ocupa todo el ancho.
export default function Descripcion({ titulo, parrafos, tituloLista, lista }: Props) {
  return (
    <section data-aparecer-grupo suppressHydrationWarning className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 lg:grid-cols-5">
      <div className={lista ? "lg:col-span-3" : "lg:col-span-5 lg:max-w-4xl"}>
        <h2 className="text-3xl font-bold uppercase leading-tight text-ovye-azul sm:text-4xl">{titulo}</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ovye-gris">
          {parrafos.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </div>

      {lista && (
      <div className="rounded-3xl border border-black/10 bg-white p-8 lg:col-span-2">
        <h3 className="text-2xl font-semibold text-ovye-azul">{tituloLista}</h3>
        <ul className="mt-6 space-y-3">
          {lista.map((item) => (
            <li key={item} className="flex gap-3 text-ovye-negro">
              <CircleCheck className="mt-0.5 size-5 shrink-0 text-ovye-verde-oscuro" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      )}
    </section>
  );
}
