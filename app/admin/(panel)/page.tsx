import type { Metadata } from "next";
import { Building2, MessageSquareQuote, Phone, Tags } from "lucide-react";

import { sedes } from "@/data/sedes";
import { planes } from "@/data/planes";
import { testimonios } from "@/data/contenido";

export const metadata: Metadata = { title: "Inicio" };

// Resumen de lo que se podrá administrar desde el panel
const tarjetas = [
  { nombre: "Sedes", detalle: `${sedes.length} sedes registradas`, texto: "Dirección, teléfono, foto y servicios de cada sede.", icono: Building2 },
  { nombre: "Planes", detalle: `${planes.length} planes`, texto: "Nombre de cada plan y lo que incluye.", icono: Tags },
  { nombre: "Testimonios", detalle: `${testimonios.length} testimonios`, texto: "Agregar, editar o quitar opiniones de clientes.", icono: MessageSquareQuote },
  { nombre: "Contacto", detalle: "WhatsApp, correo y horario", texto: "Datos que aparecen en el encabezado, el pie y la página de contacto.", icono: Phone },
];

export default function InicioPanel() {
  return (
    <>
      <h1 className="text-3xl font-bold text-ovye-azul">Bienvenido al panel</h1>
      <p className="mt-2 max-w-2xl text-ovye-gris">
        Desde aquí se podrá actualizar la información del sitio sin tocar el código. Las secciones se irán activando conforme estén listas.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        {tarjetas.map(({ nombre, detalle, texto, icono: Icono }) => (
          <article key={nombre} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-xl bg-ovye-azul-claro text-ovye-azul">
                <Icono className="size-6" />
              </span>
              <span className="rounded-full bg-ovye-azul-claro px-3 py-1 text-xs font-semibold text-ovye-azul">Pronto</span>
            </div>
            <h2 className="mt-5 text-xl font-bold text-ovye-negro">{nombre}</h2>
            <p className="mt-1 text-sm font-semibold text-ovye-verde-oscuro">{detalle}</p>
            <p className="mt-3 text-sm text-ovye-gris">{texto}</p>
          </article>
        ))}
      </div>
    </>
  );
}
