"use client";

import { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";

import { sitio } from "@/data/sitio";
import { espacios } from "@/data/espacios";
import { sedesPresenciales, sedesCDMX } from "@/data/sedes";

// Formulario que no necesita servidor: al enviar abre WhatsApp
// con todos los datos ya escritos para el número de Ovye
type Props = { servicioInicial?: string; sedeInicial?: string };

export default function FormularioContacto({ servicioInicial = "", sedeInicial = "" }: Props) {
  const [datos, setDatos] = useState({
    nombre: "",
    telefono: "",
    servicio: servicioInicial,
    sede: sedeInicial,
    mensaje: "",
  });

  const cambiar = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const lineas = [
      "¡Hola! Quisiera recibir más información.",
      `Nombre: ${datos.nombre}`,
      `Teléfono: ${datos.telefono}`,
      datos.servicio && `Servicio: ${datos.servicio}`,
      datos.sede && `Sede: ${datos.sede}`,
      datos.mensaje && `Mensaje: ${datos.mensaje}`,
    ].filter(Boolean);
    const url = `https://wa.me/${sitio.whatsapp.numero}?text=${encodeURIComponent(lineas.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const campo =
    "w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-ovye-negro outline-none transition focus:border-ovye-azul focus:ring-2 focus:ring-ovye-azul/20";

  return (
    <form onSubmit={enviar} className="grid gap-4 rounded-3xl bg-white p-7 text-ovye-negro shadow-xl sm:grid-cols-2">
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
          title="Escribe tu número a 10 dígitos"
          value={datos.telefono}
          onChange={cambiar}
          autoComplete="tel"
          className={campo}
        />
      </label>

      <label>
        <span className="mb-1.5 block text-sm font-semibold">Servicio</span>
        <select name="servicio" value={datos.servicio} onChange={cambiar} className={campo}>
          <option value="">Selecciona</option>
          {espacios.map((e) => (
            <option key={e.slug}>{e.nombre}</option>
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
          <optgroup label="Ciudad de México">
            {sedesCDMX.map((s) => (
              <option key={s.slug}>{s.nombre}</option>
            ))}
          </optgroup>
        </select>
      </label>

      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Mensaje</span>
        <textarea name="mensaje" rows={3} value={datos.mensaje} onChange={cambiar} className={campo} />
      </label>

      <button type="submit" className="flex items-center justify-center gap-2 rounded-lg bg-ovye-azul px-6 py-3.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro sm:col-span-2">
        <Send className="size-4" /> Enviar por WhatsApp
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
