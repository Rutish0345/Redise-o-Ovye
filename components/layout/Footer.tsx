import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

import { sitio, linkWhatsApp } from "@/data/sitio";
import { legal, PENDIENTE } from "@/data/legal";
import { espacios } from "@/data/espacios";
import { sedesPresenciales, sedesCDMX } from "@/data/sedes";
import { IconoFacebook, IconoInstagram, IconoWhatsApp } from "@/components/ui/IconosRedes";

// Con cacheComponents activo no se puede usar new Date() aquí, por eso va fijo
const ANIO = 2026;

// Una opción por ciudad en lugar de listar las 12 sedes
const ciudades = [
  { nombre: "Monterrey", total: sedesPresenciales.length, href: "/sedes#monterrey" },
  { nombre: "Ciudad de México", total: sedesCDMX.length, href: "/sedes#cdmx" },
];

export default function Footer() {
  return (
    <footer className="bg-ovye-footer text-white/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Marca y redes (WhatsApp va en Contacto) */}
        <div>
          <Image src="/img/logo/ovye-logo-blanco.png" alt="Ovye Business Center" width={160} height={65} className="h-12 w-auto" />
          <p className="mt-4 text-sm leading-relaxed">{sitio.descripcionCorta}</p>
          <div className="mt-5 flex gap-3">
            <a href={sitio.redes.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook (abre en otra pestaña)" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-ovye-azul">
              <IconoFacebook className="size-4" />
            </a>
            <a href={sitio.redes.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (abre en otra pestaña)" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-ovye-azul">
              <IconoInstagram className="size-4" />
            </a>
          </div>
        </div>

        {/* Espacios */}
        <div>
          <h2 className="text-lg font-semibold text-white">Espacios</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {espacios.map((e) => (
              <li key={e.slug}>
                <Link href={`/espacios/${e.slug}`} className="hover:text-ovye-verde">{e.nombre}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Sedes por ciudad */}
        <div>
          <h2 className="text-lg font-semibold text-white">Sedes</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {ciudades.map((c) => (
              <li key={c.nombre}>
                <Link href={c.href} className="flex items-center gap-2 hover:text-ovye-verde">
                  <MapPin className="size-4 shrink-0" />
                  {c.nombre}
                  <span className="text-white/70">({c.total})</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h2 className="text-lg font-semibold text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={linkWhatsApp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-ovye-verde">
                <IconoWhatsApp className="size-4" /> WhatsApp {sitio.whatsapp.mostrar}<span className="sr-only"> (abre en otra pestaña)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${sitio.correoGeneral}`} className="flex items-center gap-2 hover:text-ovye-verde">
                <Mail className="size-4" /> {sitio.correoGeneral}
              </a>
            </li>
            {sitio.horario.map((h) => (
              <li key={h.dias} className="flex justify-between gap-4 border-b border-white/10 pb-1">
                <span>{h.dias}</span>
                <span className="text-white">{h.horas}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-white/70 sm:flex-row">
          <p>
            © {ANIO} {sitio.nombre}
            {legal.razonSocial !== PENDIENTE && ` · ${legal.razonSocial}`}. Todos los derechos reservados.
          </p>
          <Link href="/aviso-de-privacidad" className="inline-block py-2 underline hover:text-white">
            Aviso de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
