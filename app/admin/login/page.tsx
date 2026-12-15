import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import FormularioLogin from "@/components/admin/FormularioLogin";

export const metadata: Metadata = { title: "Iniciar sesión" };

// Sin las variables de Supabase no tiene caso mostrar el formulario
const panelConfigurado = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

export default function PaginaLogin() {
  return (
    <section className="m-auto w-full max-w-md px-5 py-16">
      <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-black/5 sm:p-10">
        <Image src="/img/logo/ovye-logo.png" alt="Ovye Business Center" width={140} height={57} priority className="h-10 w-auto" />
        <h1 className="mt-8 text-2xl font-bold text-ovye-azul">Panel de administración</h1>
        <p className="mt-2 text-ovye-gris">Inicia sesión para editar la información del sitio.</p>

        {panelConfigurado ? (
          <FormularioLogin />
        ) : (
          <p role="status" className="mt-8 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
            El panel todavía no está configurado. Faltan las variables de Supabase en el servidor.
          </p>
        )}
      </div>

      <Link href="/" className="mt-6 block text-center text-sm text-ovye-gris hover:text-ovye-azul">
        ← Volver al sitio
      </Link>
    </section>
  );
}
