import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";

import MenuAdmin from "@/components/admin/MenuAdmin";
import { cerrarSesion } from "@/app/admin/acciones";
import { crearClienteSupabase } from "@/lib/supabase/server";

// Estructura del panel: barra lateral azul con el menú y el contenido a la derecha
export default function LayoutPanel({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="flex flex-col gap-6 bg-ovye-azul p-5 text-white lg:sticky lg:top-0 lg:h-svh lg:w-72 lg:p-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/admin" className="rounded-lg bg-white px-3 py-2">
            <Image src="/img/logo/ovye-logo.png" alt="Ovye Business Center" width={140} height={57} className="h-8 w-auto" />
          </Link>
          <Link href="/" target="_blank" className="flex items-center gap-1.5 text-sm text-white/80 hover:text-white lg:hidden">
            Ver sitio <ExternalLink className="size-4" />
          </Link>
        </div>

        <MenuAdmin />

        <div className="mt-auto hidden space-y-3 border-t border-white/15 pt-5 lg:block">
          <Suspense fallback={<p className="h-5 animate-pulse rounded bg-white/10" />}>
            <UsuarioActual />
          </Suspense>
          <Link href="/" target="_blank" className="flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <ExternalLink className="size-4" /> Ver sitio
          </Link>
          <form action={cerrarSesion}>
            <button type="submit" className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
              <LogOut className="size-4" /> Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      <div className="flex-1 px-5 py-8 lg:px-10 lg:py-10">
        {children}

        {/* En celular el botón de salir va al final del contenido */}
        <form action={cerrarSesion} className="mt-12 lg:hidden">
          <button type="submit" className="flex items-center gap-2 font-semibold text-ovye-gris hover:text-ovye-azul">
            <LogOut className="size-5" /> Cerrar sesión
          </button>
        </form>
      </div>
    </div>
  );
}

// Correo de quien inició sesión. Lee las cookies, por eso va dentro de Suspense.
async function UsuarioActual() {
  const supabase = await crearClienteSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <p className="truncate text-sm text-white/80" title={user?.email}>{user?.email}</p>;
}
