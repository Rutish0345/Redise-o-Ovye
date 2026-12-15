"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LayoutDashboard, MessageSquareQuote, Phone, Tags } from "lucide-react";

// Secciones del panel. "listo: false" se muestra apagado hasta que se programe.
export const seccionesAdmin = [
  { nombre: "Inicio", href: "/admin", icono: LayoutDashboard, listo: true },
  { nombre: "Sedes", href: "/admin/sedes", icono: Building2, listo: false },
  { nombre: "Planes", href: "/admin/planes", icono: Tags, listo: false },
  { nombre: "Testimonios", href: "/admin/testimonios", icono: MessageSquareQuote, listo: false },
  { nombre: "Contacto", href: "/admin/contacto", icono: Phone, listo: false },
];

export default function MenuAdmin() {
  const ruta = usePathname();

  return (
    <nav aria-label="Secciones del panel" className="flex gap-1 overflow-x-auto lg:flex-col">
      {seccionesAdmin.map(({ nombre, href, icono: Icono, listo }) => {
        const activa = ruta === href;
        const clases = "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 font-semibold transition";

        if (!listo) {
          return (
            <span key={href} className={`${clases} cursor-not-allowed text-white/50`}>
              <Icono className="size-5" />
              {nombre}
              <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium">Pronto</span>
            </span>
          );
        }

        return (
          <Link
            key={href}
            href={href}
            aria-current={activa ? "page" : undefined}
            className={`${clases} ${activa ? "bg-white text-ovye-azul" : "text-white hover:bg-white/10"}`}
          >
            <Icono className="size-5" />
            {nombre}
          </Link>
        );
      })}
    </nav>
  );
}
