"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Clock, Menu, Phone, X } from "lucide-react";

import { menu } from "@/data/sitio";
import { sedesPresenciales } from "@/data/sedes";

// Cierra un desplegable si se hace clic fuera, se pulsa Esc o el foco sale de él.
// Con Esc el foco regresa al botón que lo abrió.
function useDesplegable() {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement & HTMLLIElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!contenedor.current?.contains(e.target as Node)) setAbierto(false);
    };
    const conEsc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", conEsc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", conEsc);
    };
  }, [abierto]);

  // Solo se cierra cuando el foco se va a algo que está fuera del desplegable
  const alSalirFoco = (e: React.FocusEvent) => {
    if (!contenedor.current?.contains(e.relatedTarget as Node)) setAbierto(false);
  };

  return { abierto, setAbierto, contenedor, boton, alSalirFoco };
}

export default function Header() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [conSombra, setConSombra] = useState(false);
  const {
    abierto: telAbierto,
    setAbierto: setTelAbierto,
    contenedor: telContenedor,
    boton: telBoton,
    alSalirFoco: telAlSalir,
  } = useDesplegable();
  const {
    abierto: espAbierto,
    setAbierto: setEspAbierto,
    contenedor: espContenedor,
    boton: espBoton,
    alSalirFoco: espAlSalir,
  } = useDesplegable();

  const botonMenu = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const botonCerrar = useRef<HTMLButtonElement>(null);

  // Sombra suave en la barra cuando la página ya bajó un poco
  useEffect(() => {
    const revisar = () => setConSombra(window.scrollY > 10);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  // Menú del celular como ventana modal: la página de atrás no se mueve,
  // el foco entra al menú, Tab no se sale de él y Esc lo cierra
  useEffect(() => {
    if (!abierto) return;
    document.body.style.overflow = "hidden";
    botonCerrar.current?.focus();

    const teclas = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonMenu.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const enfocables = panel.current.querySelectorAll<HTMLElement>("a[href], button");
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };
    window.addEventListener("keydown", teclas);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", teclas);
    };
  }, [abierto]);

  // Al cerrar, el foco regresa al botón de menú
  const cerrar = () => {
    setAbierto(false);
    botonMenu.current?.focus();
  };

  // Marca el link activo, incluyendo subpáginas (/espacios/...)
  const activo = (href: string) => (href === "/" ? ruta === "/" : ruta.startsWith(href));

  // La página actual se marca con color y con una línea abajo (no solo con color)
  const claseNav = (href: string) =>
    `font-medium underline-offset-8 ${
      activo(href) ? "text-ovye-verde-oscuro underline decoration-2" : "text-ovye-azul hover:text-ovye-verde-oscuro"
    }`;

  // z-[60]: así el menú lateral queda encima del botón de WhatsApp (z-50).
  // Con poca altura de pantalla (zoom alto) deja de ser fijo para no tapar el contenido.
  return (
    <header className="sticky top-0 z-[60] [@media(max-height:31rem)]:static">
      {/* Barra superior */}
      <div className="bg-ovye-azul text-sm text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-2">
          {/* Llámanos: un teléfono por sede, igual que en el sitio actual */}
          <div ref={telContenedor} onBlur={telAlSalir} className="relative">
            <button
              ref={telBoton}
              onClick={() => setTelAbierto(!telAbierto)}
              aria-expanded={telAbierto}
              aria-controls="lista-telefonos"
              className="flex min-h-11 items-center gap-1.5 font-semibold uppercase tracking-wide text-ovye-verde-claro"
            >
              <Phone className="size-4" />
              Llámanos
              <ChevronDown className={`size-4 transition ${telAbierto ? "rotate-180" : ""}`} />
            </button>
            <ul
              id="lista-telefonos"
              hidden={!telAbierto}
              className="absolute left-0 top-full z-50 w-72 rounded-lg bg-white p-2 text-ovye-negro shadow-lg ring-1 ring-black/5"
            >
              {sedesPresenciales.map((s) => (
                <li key={s.slug}>
                  <a href={`tel:+52${s.telefono?.replace(/\s/g, "")}`} className="flex justify-between gap-4 rounded-md px-3 py-2.5 hover:bg-ovye-azul-claro">
                    <span>{s.nombre}</span>
                    <span className="font-semibold text-ovye-azul">{s.telefono}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="hidden items-center gap-2 sm:flex">
            <Clock className="size-4" />
            Lun a vie 8:00–18:00 · Sáb 8:00–13:00
          </p>
        </div>
      </div>

      {/* Navegación */}
      <nav aria-label="Principal" className={`border-b border-black/5 bg-white/95 backdrop-blur transition-shadow duration-300 ${conSombra ? "shadow-md" : ""}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link href="/">
            <Image src="/img/logo/ovye-logo.png" alt="Ovye Business Center, ir al inicio" width={140} height={57} priority className="h-10 w-auto" />
          </Link>

          {/* Escritorio */}
          <ul className="hidden items-center gap-8 lg:flex">
            {menu.map((item) =>
              item.submenu ? (
                <li
                  key={item.href}
                  ref={espContenedor}
                  onBlur={espAlSalir}
                  onMouseEnter={() => setEspAbierto(true)}
                  onMouseLeave={() => setEspAbierto(false)}
                  className="relative"
                >
                  <button
                    ref={espBoton}
                    onClick={() => setEspAbierto(!espAbierto)}
                    aria-expanded={espAbierto}
                    aria-controls="submenu-espacios"
                    className={`flex items-center gap-1 py-2 ${claseNav(item.href)}`}
                  >
                    {item.nombre}
                    <ChevronDown className={`size-4 transition ${espAbierto ? "rotate-180" : ""}`} />
                  </button>
                  <ul
                    id="submenu-espacios"
                    hidden={!espAbierto}
                    className="absolute left-0 top-full w-56 rounded-lg bg-white p-2 shadow-lg ring-1 ring-black/5"
                  >
                    {item.submenu.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          onClick={() => setEspAbierto(false)}
                          aria-current={ruta === sub.href ? "page" : undefined}
                          className={`block rounded-md px-3 py-2 hover:bg-ovye-azul-claro hover:text-ovye-azul ${
                            ruta === sub.href ? "bg-ovye-azul-claro font-semibold text-ovye-azul" : "text-ovye-negro"
                          }`}
                        >
                          {sub.nombre}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} aria-current={ruta === item.href ? "page" : undefined} className={claseNav(item.href)}>
                    {item.nombre}
                  </Link>
                </li>
              )
            )}
          </ul>

          <Link href="/contacto" className="hidden rounded-md bg-ovye-azul px-5 py-2.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro lg:inline-block">
            Contáctanos
          </Link>

          {/* Botón móvil (44 × 44 px de área táctil) */}
          <button
            ref={botonMenu}
            onClick={() => setAbierto(true)}
            aria-label="Abrir menú"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            className="grid size-11 place-items-center rounded-lg text-ovye-azul lg:hidden"
          >
            <Menu className="size-7" />
          </button>
        </div>
      </nav>

      {/* Menú lateral del celular: entra desde la derecha */}
      <div className={`fixed inset-0 z-50 lg:hidden ${abierto ? "" : "pointer-events-none"}`} inert={!abierto}>
        {/* Fondo oscuro: al tocarlo se cierra */}
        <div
          onClick={cerrar}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${abierto ? "opacity-100" : "opacity-0"}`}
        />

        <div
          ref={panel}
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            abierto ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
            <Image src="/img/logo/ovye-logo.png" alt="Ovye Business Center" width={140} height={57} className="h-9 w-auto" />
            <button ref={botonCerrar} onClick={cerrar} aria-label="Cerrar menú" className="grid size-11 place-items-center rounded-full text-ovye-gris hover:bg-black/5">
              <X className="size-6" />
            </button>
          </div>

          <nav aria-label="Menú del celular" className="flex-1 overflow-y-auto px-3 py-4">
            <ul>
              {menu.map((item) =>
                item.submenu ? (
                  <li key={item.href} className="py-2">
                    <p id="titulo-espacios-movil" className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-ovye-gris">
                      {item.nombre}
                    </p>
                    <ul aria-labelledby="titulo-espacios-movil">
                      {item.submenu.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={() => setAbierto(false)}
                            aria-current={ruta === sub.href ? "page" : undefined}
                            className={`flex items-center justify-between rounded-xl px-3 py-3 font-medium ${
                              activo(sub.href) ? "bg-ovye-azul-claro text-ovye-azul" : "text-ovye-negro hover:bg-black/5"
                            }`}
                          >
                            {sub.nombre}
                            <ChevronRight className="size-4 text-ovye-gris-claro" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setAbierto(false)}
                      aria-current={ruta === item.href ? "page" : undefined}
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
          </nav>

          <div className="border-t border-black/5 p-5">
            <Link href="/contacto" onClick={() => setAbierto(false)} className="block rounded-lg bg-ovye-azul py-3.5 text-center font-semibold text-white">
              Contáctanos
            </Link>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ovye-gris">
              <Clock className="size-4" /> Lun a vie 8:00–18:00 · Sáb 8:00–13:00
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
