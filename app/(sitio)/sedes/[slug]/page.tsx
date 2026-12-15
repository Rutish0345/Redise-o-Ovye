import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChevronRight, CircleCheck, Mail, MapPin, Navigation, Phone } from "lucide-react";

import {
  sedes,
  buscarSede,
  direccionCompleta,
  mapaSede,
  comoLlegar,
  fotoSede,
  serviciosSede,
} from "@/data/sedes";
import FormularioContacto from "@/components/ui/FormularioContacto";
import { DatosSede } from "@/components/seo/DatosEstructurados";

// Una sola plantilla para las 12 sedes
export function generateStaticParams() {
  return sedes.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sedes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sede = buscarSede(slug);
  if (!sede) return {};
  return {
    title: `Sede ${sede.nombre}`,
    description: `Ovye Business Center ${sede.nombre}: ${direccionCompleta(sede)}.`,
    alternates: { canonical: `/sedes/${slug}` },
  };
}

// params se lee dentro de Suspense para que la navegación sea instantánea
export default function PaginaSede({ params }: PageProps<"/sedes/[slug]">) {
  return (
    <Suspense fallback={<Cargando />}>
      <ContenidoSede params={params} />
    </Suspense>
  );
}

function Cargando() {
  return (
    <div className="mx-auto min-h-svh max-w-6xl animate-pulse px-5 pt-12 pb-16">
      <div className="h-4 w-48 rounded bg-black/10" />
      <div className="mt-6 h-12 w-1/2 rounded bg-black/10" />
      <div className="mt-10 aspect-[16/7] rounded-3xl bg-black/10" />
    </div>
  );
}

async function ContenidoSede({ params }: { params: PageProps<"/sedes/[slug]">["params"] }) {
  const { slug } = await params;
  const sede = buscarSede(slug);
  if (!sede) notFound();
  const foto = fotoSede(sede);

  return (
    <>
      <DatosSede sede={sede} />
      {/* Encabezado */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-10">
        <nav aria-label="Ruta" className="flex flex-wrap items-center gap-1 text-sm text-ovye-gris">
          <Link href="/" className="hover:text-ovye-azul">Inicio</Link>
          <ChevronRight className="size-4" />
          <Link href={`/sedes#${sede.ciudad === "CDMX" ? "cdmx" : "monterrey"}`} className="hover:text-ovye-azul">Ubicaciones</Link>
          <ChevronRight className="size-4" />
          <span className="text-ovye-negro">{sede.nombre}</span>
        </nav>

        <span className="mt-6 inline-block rounded-full bg-ovye-azul-claro px-3 py-1 text-sm font-semibold text-ovye-azul">
          {sede.ciudad === "CDMX" ? "Ciudad de México" : "Monterrey"}
        </span>
        <h1 className="mt-3 text-4xl font-bold uppercase text-ovye-azul sm:text-6xl">{sede.nombre}</h1>
      </section>

      {/* Foto + datos */}
      <section className={`mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-5 ${foto ? "pb-12" : "pb-20"}`}>
        {foto ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-3">
            <Image src={foto} alt={`Sede ${sede.nombre}`} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
        ) : (
          // Sedes de CDMX: el mapa toma el lugar de la foto
          <iframe
            title={`Mapa de la sede ${sede.nombre}`}
            src={mapaSede(sede)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full rounded-3xl border border-black/10 lg:col-span-3"
          />
        )}

        <div className="flex flex-col rounded-3xl border border-black/10 bg-white p-8 lg:col-span-2">
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-ovye-azul" />
              <span className="text-ovye-negro">{direccionCompleta(sede)}</span>
            </li>
            {sede.telefono && (
              <li>
                <a href={`tel:+52${sede.telefono.replace(/\s/g, "")}`} className="flex gap-3 font-semibold text-ovye-azul hover:underline">
                  <Phone className="size-5 shrink-0" /> {sede.telefono}
                </a>
              </li>
            )}
            {sede.correo && (
              <li>
                <a href={`mailto:${sede.correo}`} className="flex gap-3 text-ovye-azul hover:underline">
                  <Mail className="size-5 shrink-0" /> {sede.correo}
                </a>
              </li>
            )}
          </ul>

          <h2 className="mt-8 text-lg font-semibold text-ovye-negro">Servicios en esta sede</h2>
          <ul className="mt-3 mb-8 space-y-2">
            {serviciosSede(sede).map((s) => (
              <li key={s} className="flex items-center gap-2 text-ovye-negro">
                <CircleCheck className="size-4 text-ovye-verde-oscuro" /> {s}
              </li>
            ))}
          </ul>

          <a
            href={comoLlegar(sede)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center justify-center gap-2 rounded-lg border border-ovye-azul px-5 py-3 font-semibold text-ovye-azul transition hover:bg-ovye-azul hover:text-white lg:mt-auto"
          >
            <Navigation className="size-4" /> Cómo llegar<span className="sr-only"> (abre en otra pestaña)</span>
          </a>
        </div>
      </section>

      {/* Mapa (en las de CDMX ya va arriba) */}
      {foto && (
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <iframe
          title={`Mapa de la sede ${sede.nombre}`}
          src={mapaSede(sede)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full rounded-3xl border border-black/10"
        />
      </section>
      )}

      {/* Formulario con la sede ya elegida */}
      <section className="bg-ovye-azul text-white">
        <div data-aparecer-grupo suppressHydrationWarning className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-white/90">Contáctanos</p>
            <h2 className="mt-2 text-3xl font-bold uppercase leading-tight sm:text-4xl">
              ¿Quieres más información de la sede {sede.nombre}?
            </h2>
          </div>
          <FormularioContacto sedeInicial={sede.nombre} />
        </div>
      </section>
    </>
  );
}
