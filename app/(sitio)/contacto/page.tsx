import type { Metadata } from "next";

import { metaDePagina } from "@/lib/seo";
import Link from "next/link";
import { ChevronRight, Clock, Mail, Phone } from "lucide-react";

import { sitio, linkWhatsApp } from "@/data/sitio";
import { sedesPresenciales } from "@/data/sedes";
import FormularioContacto from "@/components/ui/FormularioContacto";
import { IconoWhatsApp } from "@/components/ui/IconosRedes";

export const metadata: Metadata = {
  title: "Queremos estar en contacto contigo",
  description:
    "Escríbenos o llámanos para conocer nuestras oficinas privadas, oficinas virtuales y salas de juntas en Monterrey y la Ciudad de México.",
  ...metaDePagina("/contacto"),
};

export default function PaginaContacto() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 pb-20">
      <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-ovye-gris">
        <Link href="/" className="hover:text-ovye-azul">Inicio</Link>
        <ChevronRight className="size-4" />
        <span className="text-ovye-negro">Contacto</span>
      </nav>

      {/* Textos del Contacto original */}
      <p className="mt-6 font-semibold text-ovye-gris">Contáctanos</p>
      <h1 className="mt-1 text-4xl font-bold uppercase text-ovye-azul sm:text-6xl">Queremos escucharte</h1>
      <p className="mt-4 max-w-2xl text-lg text-ovye-gris">
        ¿Tienes dudas o quisieras visitarnos para conocer nuestras oficinas? Escríbenos con el
        formulario: se abrirá WhatsApp con tu mensaje listo y te respondemos en horario de oficina.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        {/* Datos de contacto */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-3xl border border-black/10 bg-white p-7">
            <ul className="space-y-4">
              <li>
                <a href={linkWhatsApp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold text-ovye-negro hover:text-ovye-azul">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#25d366] text-white">
                    <IconoWhatsApp className="size-5" />
                  </span>
                  WhatsApp {sitio.whatsapp.mostrar}<span className="sr-only"> (abre en otra pestaña)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${sitio.correoGeneral}`} className="flex items-center gap-3 font-semibold text-ovye-negro hover:text-ovye-azul">
                  <span className="grid size-10 place-items-center rounded-xl bg-ovye-azul text-white">
                    <Mail className="size-5" />
                  </span>
                  {sitio.correoGeneral}
                </a>
              </li>
            </ul>
          </div>

          {/* Un teléfono por sede, como el "Llámanos" del sitio original */}
          <div className="rounded-3xl border border-black/10 bg-white p-7">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-ovye-azul">
              <Phone className="size-5" /> Llámanos
            </h2>
            <ul className="mt-4 divide-y divide-black/5">
              {sedesPresenciales.map((s) => (
                <li key={s.slug}>
                  <a href={`tel:+52${s.telefono?.replace(/\s/g, "")}`} className="flex justify-between gap-4 py-3 hover:text-ovye-azul">
                    <span className="text-ovye-negro">{s.nombre}</span>
                    <span className="font-semibold text-ovye-azul">{s.telefono}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-ovye-azul-claro p-7">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-ovye-azul">
              <Clock className="size-5" /> Horario
            </h2>
            <ul className="mt-4 space-y-2">
              {sitio.horario.map((h) => (
                <li key={h.dias} className="flex justify-between">
                  <span className="text-ovye-negro">{h.dias}</span>
                  <span className="font-semibold text-ovye-negro">{h.horas}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Formulario por WhatsApp */}
        <div className="lg:col-span-3">
          <FormularioContacto />
        </div>
      </div>
    </section>
  );
}
