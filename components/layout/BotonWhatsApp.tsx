"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { linkWhatsApp } from "@/data/sitio";
import { IconoWhatsApp } from "@/components/ui/IconosRedes";

// Botón flotante de WhatsApp. Se esconde cuando en pantalla ya hay otra forma de
// escribir por WhatsApp (un formulario, el pie de página o el hero con sus botones),
// para no tapar ese contenido.
export default function BotonWhatsApp() {
  const ruta = usePathname();
  const [oculto, setOculto] = useState(false);

  useEffect(() => {
    const zonas = document.querySelectorAll("main form, footer, [data-sin-whatsapp]");
    if (!zonas.length) return;
    const visibles = new Set<Element>();
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
      setOculto(visibles.size > 0);
    });
    zonas.forEach((z) => obs.observe(z));
    return () => obs.disconnect();
  }, [ruta]);

  return (
    <a
      href={linkWhatsApp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp (abre en otra pestaña)"
      aria-hidden={oculto || undefined}
      tabIndex={oculto ? -1 : undefined}
      className={`fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition duration-300 hover:scale-105 ${
        oculto ? "pointer-events-none translate-y-4 opacity-0" : ""
      }`}
    >
      <IconoWhatsApp className="size-7" />
    </a>
  );
}
