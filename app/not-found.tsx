import Link from "next/link";
import { MapPinOff } from "lucide-react";

import { espacios } from "@/data/espacios";
import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Título propio para que no se confunda con el inicio
export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

// Página para direcciones que no existen.
// Vive fuera de (sitio), así que agrega el encabezado y el pie por su cuenta
export default function NoEncontrada() {
  return (
    <>
      <a href="#contenido" className="saltar-contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center">
      <span className="grid size-20 place-items-center rounded-3xl bg-ovye-azul-claro text-ovye-azul">
        <MapPinOff className="size-10" strokeWidth={1.5} />
      </span>
      <p className="mt-8 font-titulos text-7xl font-bold text-ovye-azul">404</p>
      <h1 className="mt-2 text-3xl font-bold uppercase text-ovye-negro sm:text-4xl">Esta página no existe</h1>
      <p className="mt-4 max-w-md text-lg text-ovye-gris">
        Puede que el enlace esté mal escrito o que la página ya no esté disponible.
      </p>

      <Link href="/" className="mt-8 rounded-lg bg-ovye-azul px-7 py-3.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro">
        Volver al inicio
      </Link>

      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {espacios.map((e) => (
          <Link key={e.slug} href={`/espacios/${e.slug}`} className="rounded-full border border-black/10 bg-white px-4 py-2 text-ovye-azul transition hover:border-ovye-azul">
            {e.nombre}
          </Link>
        ))}
      </div>
    </section>
      </main>
      <Footer />
    </>
  );
}
