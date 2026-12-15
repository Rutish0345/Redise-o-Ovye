"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleCheck, Send } from "lucide-react";

import { sitio } from "@/data/sitio";
import { espacios } from "@/data/espacios";
import { sedes, sedesPresenciales, sedesCDMX } from "@/data/sedes";
import { mensajeSolicitud, urlWhatsApp } from "@/lib/whatsapp";
import { enviarPorWhatsApp } from "@/lib/contacto";

// Formulario que no necesita base de datos: al enviar abre WhatsApp
// con los datos ya escritos para que la persona solo presione "Enviar".
type Props = { servicioInicial?: string; sedeInicial?: string };

// Las sedes de CDMX solo ofrecen oficina virtual
const SOLO_VIRTUAL = espacios.find((e) => e.slug === "oficinas-virtuales")?.nombre ?? "Oficinas virtuales";
const esSedeVirtual = (nombre: string) => sedes.find((s) => s.nombre === nombre)?.tipo === "virtual";

export default function FormularioContacto({ servicioInicial = "", sedeInicial = "" }: Props) {
  const [datos, setDatos] = useState({
    nombre: "",
    telefono: "",
    servicio: esSedeVirtual(sedeInicial) ? SOLO_VIRTUAL : servicioInicial,
    sede: sedeInicial,
    mensaje: "",
  });
  // Liga que se abrió, para mostrar la confirmación y un respaldo si el navegador la bloqueó
  const [enviado, setEnviado] = useState<string | null>(null);

  const cambiar = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const nuevo = { ...datos, [e.target.name]: e.target.value };
    // Si elige una sede de CDMX, el único servicio posible es oficina virtual
    if (e.target.name === "sede" && esSedeVirtual(nuevo.sede)) nuevo.servicio = SOLO_VIRTUAL;
    setDatos(nuevo);
  };

  // Con JavaScript: abre WhatsApp en otra pestaña y muestra la confirmación.
  // Sin JavaScript, el formulario usa la acción del servidor (action) como respaldo.
  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const url = urlWhatsApp(mensajeSolicitud(datos));
    window.open(url, "_blank", "noopener,noreferrer");
    setEnviado(url);
  };

  // Para oficinas privadas o salas de juntas solo se muestran las sedes de Monterrey
  const soloPresenciales = datos.servicio !== "" && datos.servicio !== SOLO_VIRTUAL;
  const sedeVirtual = esSedeVirtual(datos.sede);

  const campo =
    "w-full rounded-lg border border-black/45 bg-white px-4 py-3 text-ovye-negro outline-none transition focus:border-ovye-azul focus:ring-2 focus:ring-ovye-azul/30";

  if (enviado) {
    return (
      <div role="status" className="rounded-3xl bg-white p-8 text-ovye-negro shadow-xl">
        <CircleCheck className="size-10 text-ovye-verde-oscuro" />
        <h3 className="mt-4 text-2xl font-bold">Se abrió WhatsApp con tu mensaje</h3>
        <p className="mt-2 text-ovye-gris">
          Revisa la otra pestaña y presiona <strong className="text-ovye-negro">Enviar</strong> para que nos llegue.
          Te respondemos en horario de oficina.
        </p>
        <p className="mt-5 text-sm text-ovye-gris">
          ¿No se abrió?{" "}
          <a href={enviado} target="_blank" rel="noopener noreferrer" className="font-semibold text-ovye-azul underline">
            Abrir WhatsApp<span className="sr-only"> (abre en otra pestaña)</span>
          </a>{" "}
          ·{" "}
          <button type="button" onClick={() => setEnviado(null)} className="font-semibold text-ovye-azul underline">
            Editar mis datos
          </button>
        </p>
      </div>
    );
  }

  return (
    <form
      action={enviarPorWhatsApp}
      onSubmit={enviar}
      className="grid gap-4 rounded-3xl bg-white p-7 text-ovye-negro shadow-xl sm:grid-cols-2"
    >
      <p className="text-sm text-ovye-gris sm:col-span-2">
        Al enviar se abrirá WhatsApp con tu mensaje listo. Los campos con * son obligatorios.
      </p>

      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Nombre *</span>
        <input name="nombre" required value={datos.nombre} onChange={cambiar} autoComplete="name" className={campo} />
      </label>

      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Teléfono *</span>
        <input
          name="telefono"
          type="tel"
          required
          inputMode="numeric"
          pattern="[0-9 ]{10,14}"
          aria-describedby="ayuda-telefono"
          value={datos.telefono}
          onChange={cambiar}
          autoComplete="tel"
          className={campo}
        />
        <span id="ayuda-telefono" className="mt-1 block text-xs text-ovye-gris">
          10 dígitos, por ejemplo 81 1234 5678
        </span>
      </label>

      <label>
        <span className="mb-1.5 block text-sm font-semibold">Servicio</span>
        <select name="servicio" value={datos.servicio} onChange={cambiar} className={campo}>
          <option value="">Selecciona</option>
          {espacios.map((e) => (
            <option key={e.slug} disabled={sedeVirtual && e.nombre !== SOLO_VIRTUAL}>
              {e.nombre}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span className="mb-1.5 block text-sm font-semibold">Sede</span>
        <select name="sede" value={datos.sede} onChange={cambiar} className={campo}>
          <option value="">Selecciona</option>
          <optgroup label="Monterrey">
            {sedesPresenciales.map((s) => (
              <option key={s.slug}>{s.nombre}</option>
            ))}
          </optgroup>
          {!soloPresenciales && (
            <optgroup label="Ciudad de México (solo oficina virtual)">
              {sedesCDMX.map((s) => (
                <option key={s.slug}>{s.nombre}</option>
              ))}
            </optgroup>
          )}
        </select>
      </label>

      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Mensaje</span>
        <textarea name="mensaje" rows={3} value={datos.mensaje} onChange={cambiar} className={campo} />
      </label>

      <button type="submit" className="flex items-center justify-center gap-2 rounded-lg bg-ovye-azul px-6 py-3.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro sm:col-span-2">
        <Send className="size-4" /> Abrir WhatsApp con mi mensaje
      </button>

      {/* Aviso de privacidad simplificado (art. 16 de la ley de datos personales) */}
      <p className="text-xs leading-relaxed text-ovye-gris sm:col-span-2">
        {sitio.nombre} usará tu nombre y teléfono solo para responder tu solicitud. Consulta cómo limitar su uso y
        tus derechos en el{" "}
        <Link href="/aviso-de-privacidad" className="font-semibold text-ovye-azul underline">
          aviso de privacidad
        </Link>
        .
      </p>
    </form>
  );
}
