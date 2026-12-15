import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import FormularioLogin from "@/components/admin/FormularioLogin";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default function PaginaLogin() {
  return (
    <section className="m-auto w-full max-w-md px-5 py-16">
      <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-black/5 sm:p-10">
        <Image src="/img/logo/ovye-logo.png" alt="Ovye Business Center" width={140} height={57} priority className="h-10 w-auto" />
        <h1 className="mt-8 text-2xl font-bold text-ovye-azul">Panel de administración</h1>
        <p className="mt-2 text-ovye-gris">Inicia sesión para editar la información del sitio.</p>

        <FormularioLogin />
      </div>

      <Link href="/" className="mt-6 block text-center text-sm text-ovye-gris hover:text-ovye-azul">
        ← Volver al sitio
      </Link>
    </section>
  );
}
