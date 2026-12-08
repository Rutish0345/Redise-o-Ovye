"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Clock, Menu, Phone, X } from "lucide-react";

import { menu } from "@/data/sitio";
import { sedesPresenciales } from "@/data/sedes";

export default function Header() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [telefonos, setTelefonos] = useState(false);

  // Marca el link activo, incluyendo subpáginas (/espacios/...)
  const activo = (href: string) => (href === "/" ? ruta === "/" : ruta.startsWith(href));

  return (
    <header className="sticky top-0 z-40">
      {/* Barra superior */}
      <div className="bg-ovye-azul text-white text-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2">
          {/* Llámanos a la izquierda y horario a la derecha */}
          <div className="flex w-full items-center justify-between gap-5">
            {/* Llámanos: un teléfono por sede, igual que en el sitio actual */}
            <div className="relative">
              <button
                onClick={() => setTelefonos(!telefonos)}
                onBlur={() => setTimeout(() => setTelefonos(false), 150)}
                className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-ovye-verde-claro"
              >
                <Phone className="size-4" />
                Llámanos
                <ChevronDown className={`size-4 transition ${telefonos ? "rotate-180" : ""}`} />
              </button>
              {telefonos && (
                <ul className="absolute left-0 top-full z-50 mt-2 w-72 rounded-lg bg-white p-2 text-ovye-negro shadow-lg ring-1 ring-black/5">
                  {sedesPresenciales.map((s) => (
                    <li key={s.slug}>
                      <a href={`tel:+52${s.telefono?.replace(/\s/g, "")}`} className="flex justify-between gap-4 rounded-md px-3 py-2 hover:bg-ovye-azul-claro">
                        <span>{s.nombre}</span>
                        <span className="font-semibold text-ovye-azul">{s.telefono}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="hidden items-center gap-2 sm:flex">
              <Clock className="size-4" />
              Lun a vie 8:00–18:00 · Sáb 8:00–13:00
            </p>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <nav className="border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link href="/" onClick={() => setAbierto(false)}>
            <Image src="/img/logo/ovye-logo.png" alt="Ovye Business Center" width={140} height={57} priority className="h-10 w-auto" />
          </Link>

          {/* Escritorio */}
          <ul className="hidden items-center gap-8 lg:flex">
            {menu.map((item) =>
              item.submenu ? (
                <li key={item.href} className="group relative">
                  <button className={`flex items-center gap-1 py-2 font-medium ${activo(item.href) ? "text-ovye-verde-oscuro" : "text-ovye-azul hover:text-ovye-verde-oscuro"}`}>
                    {item.nombre}
                    <ChevronDown className="size-4 transition group-hover:rotate-180" />
                  </button>
                  <ul className="invisible absolute left-0 top-full w-56 rounded-lg bg-white p-2 opacity-0 shadow-lg ring-1 ring-black/5 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {item.submenu.map((sub) => (
                      <li key={sub.href}>
                        <Link href={sub.href} className="block rounded-md px-3 py-2 text-ovye-negro hover:bg-ovye-azul-claro hover:text-ovye-azul">
                          {sub.nombre}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={`font-medium ${activo(item.href) ? "text-ovye-verde-oscuro" : "text-ovye-azul hover:text-ovye-verde-oscuro"}`}>
                    {item.nombre}
                  </Link>
                </li>
              )
            )}
          </ul>

          <Link href="/contacto" className="hidden rounded-md bg-ovye-azul px-5 py-2.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro lg:inline-block">
            Contáctanos
          </Link>

          {/* Botón móvil */}
          <button onClick={() => setAbierto(!abierto)} aria-label={abierto ? "Cerrar menú" : "Abrir menú"} className="text-ovye-azul lg:hidden">
            {abierto ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>

        {/* Menú móvil */}
        {abierto && (
          <ul className="border-t border-black/5 bg-white px-5 pb-5 lg:hidden">
            {menu.map((item) => (
              <li key={item.href} className="border-b border-black/5">
                {item.submenu ? (
                  <>
                    <p className="pt-3 text-sm font-semibold uppercase tracking-wide text-ovye-gris">{item.nombre}</p>
                    {item.submenu.map((sub) => (
                      <Link key={sub.href} href={sub.href} onClick={() => setAbierto(false)} className="block py-2 pl-3 text-ovye-azul">
                        {sub.nombre}
                      </Link>
                    ))}
                  </>
                ) : (
                  <Link href={item.href} onClick={() => setAbierto(false)} className={`block py-3 font-medium ${activo(item.href) ? "text-ovye-verde-oscuro" : "text-ovye-azul"}`}>
                    {item.nombre}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-4">
              <Link href="/contacto" onClick={() => setAbierto(false)} className="block rounded-md bg-ovye-azul py-3 text-center font-semibold text-white">
                Contáctanos
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
