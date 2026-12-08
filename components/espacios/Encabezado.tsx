import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = {
  nombre: string;
  resumen: string;
  imagenes: string[];
};

// Título de la página con su ruta (Inicio > ...) y las 3 fotos del espacio
export default function Encabezado({ nombre, resumen, imagenes }: Props) {
  const [principal, ...otras] = imagenes;

  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 pb-16">
      <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-ovye-gris">
        <Link href="/" className="hover:text-ovye-azul">Inicio</Link>
        <ChevronRight className="size-4" />
        <span className="text-ovye-negro">{nombre}</span>
      </nav>

      <h1 className="mt-4 text-4xl font-bold uppercase text-ovye-azul sm:text-6xl">{nombre}</h1>
      <p className="mt-4 max-w-2xl text-lg text-ovye-gris">{resumen}</p>

      {/* Una foto grande y dos chicas, como en el sitio original */}
      <div className="mt-10 grid gap-4 md:grid-cols-3 md:grid-rows-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:aspect-auto">
          <Image src={principal} alt={nombre} fill priority sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" />
        </div>
        {otras.map((src) => (
          <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={src} alt={nombre} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
