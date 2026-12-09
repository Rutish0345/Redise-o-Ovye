"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, Clock, Menu, Phone, X } from "lucide-react";

import { menu } from "@/data/sitio";
import { sedesPresenciales } from "@/data/sedes";

export default function Header() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [telefonos, setTelefonos] = useState(false);
  const [conSombra, setConSombra] = useState(false);

  // Sombra suave en la barra cuando la página ya bajó un poco
  useEffect(() => {
    const revisar = () => setConSombra(window.scrollY > 10);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  // Con el menú lateral abierto: la página de atrás no se mueve y Esc lo cierra
  useEffect(() => {
    if (!abierto) return;
    document.body.style.overflow = "hidden";
    const conEsc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", conEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", conEsc);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  // Marca el link activo, incluyendo subpáginas (/espacios/...)
  const activo = (href: string) => (href === "/" ? ruta === "/" : ruta.startsWith(href));

  // z-[60]: así el menú lateral queda encima del botón de WhatsApp (z-50)
  return (
    <header className="sticky top-0 z-[60]">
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
      <nav className={`border-b border-black/5 bg-white/95 backdrop-blur transition-shadow duration-300 ${conSombra ? "shadow-md" : ""}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link href="/">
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
          <button onClick={() => setAbierto(true)} aria-label="Abrir menú" aria-expanded={abierto} className="text-ovye-azul lg:hidden">
            <Menu className="size-7" />
          </button>
        </div>

      </nav>

      {/* Menú lateral del celular: entra desde la derecha */}
      <div className={`fixed inset-0 z-50 lg:hidden ${abierto ? "" : "pointer-events-none"}`} inert={!abierto}>
        {/* Fondo oscuro: al tocarlo se cierra */}
        <div
          onClick={cerrar}
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${abierto ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          aria-label="Menú"
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            abierto ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
            <Image src="/img/logo/ovye-logo.png" alt="Ovye Business Center" width={140} height={57} className="h-9 w-auto" />
            <button onClick={cerrar} aria-label="Cerrar menú" className="grid size-10 place-items-center rounded-full text-ovye-gris hover:bg-black/5">
              <X className="size-6" />
            </button>
          </div>

          <ul className="flex-1 overflow-y-auto px-3 py-4">
            {menu.map((item) =>
              item.submenu ? (
                <li key={item.href} className="py-2">
                  <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-ovye-gris">{item.nombre}</p>
                  {item.submenu.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={cerrar}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 font-medium ${
                        activo(sub.href) ? "bg-ovye-azul-claro text-ovye-azul" : "text-ovye-negro hover:bg-black/5"
                      }`}
                    >
                      {sub.nombre}
                      <ChevronRight className="size-4 text-ovye-gris-claro" />
                    </Link>
                  ))}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={cerrar}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold ${
                      activo(item.href) ? "bg-ovye-azul-claro text-ovye-azul" : "text-ovye-negro hover:bg-black/5"
                    }`}
                  >
                    {item.nombre}
                    <ChevronRight className="size-4 text-ovye-gris-claro" />
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="border-t border-black/5 p-5">
            <Link href="/contacto" onClick={cerrar} className="block rounded-lg bg-ovye-azul py-3.5 text-center font-semibold text-white">
              Contáctanos
            </Link>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ovye-gris">
              <Clock className="size-4" /> Lun a vie 8:00–18:00 · Sáb 8:00–13:00
            </p>
          </div>
        </aside>
      </div>
    </header>
  );
}
