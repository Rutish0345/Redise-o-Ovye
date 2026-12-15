"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";

type Props = {
  titulo: string;
  src: string;
  enlace: string;
  direccion: string;
  className?: string;
  // Opcional: en el directorio, una vez que se abrió un mapa, los demás cargan directo
  cargado?: boolean;
  alCargar?: () => void;
};

// El mapa de Google pesa casi 1 MB y hace más de 15 peticiones, así que no se carga
// hasta que la persona lo pide. Mientras tanto se muestra la dirección y un enlace a Maps.
export default function MapaDiferido({ titulo, src, enlace, direccion, className = "", cargado, alCargar }: Props) {
  const [cargarPropio, setCargarPropio] = useState(false);
  const cargar = cargado ?? cargarPropio;

  if (cargar) {
    return <iframe title={titulo} src={src} referrerPolicy="no-referrer-when-downgrade" className={className} />;
  }

  return (
    <div className={`grid place-items-center bg-gradient-to-br from-ovye-azul-claro to-white p-6 text-center ${className}`}>
      <div className="max-w-sm">
        <MapPin className="mx-auto size-10 text-ovye-azul" strokeWidth={1.5} />
        <p className="mt-3 text-ovye-negro">{direccion}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => (alCargar ? alCargar() : setCargarPropio(true))}
            className="rounded-lg bg-ovye-azul px-5 py-2.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro"
          >
            Ver mapa aquí
          </button>
          <a
            href={enlace}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-ovye-azul px-5 py-2.5 font-semibold text-ovye-azul transition hover:bg-white"
          >
            <Navigation className="size-4" /> Abrir en Google Maps<span className="sr-only"> (abre en otra pestaña)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
