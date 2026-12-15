"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin, Phone } from "lucide-react";

import { sedesPresenciales, sedesCDMX, direccionCompleta, mapaSede, comoLlegar, type Sede } from "@/data/sedes";
import MapaDiferido from "./MapaDiferido";

const ciudades = [
  { id: "monterrey", nombre: "Monterrey", nota: "Oficinas privadas, oficinas virtuales y salas de juntas", lista: sedesPresenciales },
  { id: "cdmx", nombre: "Ciudad de México", nota: "Oficinas virtuales", lista: sedesCDMX },
] as const;

type Ciudad = (typeof ciudades)[number]["id"];

// Lista de sedes a la izquierda y mapa a la derecha.
// Al elegir una sede, el mapa se mueve a esa dirección.
export default function DirectorioSedes() {
  const [ciudad, setCiudad] = useState<Ciudad>("monterrey");
  const [elegida, setElegida] = useState<Sede>(sedesPresenciales[0]);
  // El mapa de Google solo se carga cuando la persona lo pide la primera vez
  const [mapaActivo, setMapaActivo] = useState(false);

  // Los enlaces del pie de página llegan con #monterrey o #cdmx
  useEffect(() => {
    const leerHash = () => {
      const id = window.location.hash.replace("#", "");
      const c = ciudades.find((x) => x.id === id);
      if (c) {
        setCiudad(c.id);
        setElegida(c.lista[0]);
      }
    };
    leerHash();
    window.addEventListener("hashchange", leerHash);
    return () => window.removeEventListener("hashchange", leerHash);
  }, []);

  const actual = ciudades.find((c) => c.id === ciudad)!;

  const cambiarCiudad = (id: Ciudad) => {
    const c = ciudades.find((x) => x.id === id)!;
    setCiudad(id);
    setElegida(c.lista[0]);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-20">
      {/* Anclas reales para /sedes#monterrey y /sedes#cdmx (funcionan aun sin JavaScript) */}
      <span id="monterrey" className="absolute top-0" />
      <span id="cdmx" className="absolute top-0" />
      {/* Pestañas de ciudad */}
      <div role="group" aria-label="Ciudad" className="flex flex-wrap gap-3">
        {ciudades.map((c) => (
          <button
            key={c.id}
            onClick={() => cambiarCiudad(c.id)}
            aria-pressed={ciudad === c.id}
            className={`rounded-lg border px-5 py-2.5 font-medium transition ${
              ciudad === c.id
                ? "border-ovye-azul bg-ovye-azul text-white"
                : "border-ovye-gris-claro bg-white text-ovye-negro hover:border-ovye-azul hover:text-ovye-azul"
            }`}
          >
            {c.nombre} ({c.lista.length})
          </button>
        ))}
      </div>
      <p className="mt-4 text-ovye-gris">{actual.nota}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* Lista */}
        <h2 className="sr-only">Sedes en {actual.nombre}</h2>
        <ul className="space-y-3 lg:col-span-2 lg:max-h-[34rem] lg:overflow-y-auto lg:pr-2">
          {actual.lista.map((s) => {
            const activa = s.slug === elegida.slug;
            return (
              <li key={s.slug}>
                <button
                  onClick={() => setElegida(s)}
                  aria-pressed={activa}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    activa ? "border-ovye-azul bg-ovye-azul-claro" : "border-black/10 bg-white hover:border-ovye-azul"
                  }`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-lg font-bold text-ovye-negro">{s.nombre}</span>
                    <MapPin className={`size-5 shrink-0 ${activa ? "text-ovye-azul" : "text-ovye-gris-claro"}`} />
                  </span>
                  <span className="mt-2 block text-sm text-ovye-gris">{direccionCompleta(s)}</span>
                  {s.telefono && (
                    <span className="mt-2 flex items-center gap-2 text-sm font-semibold text-ovye-azul">
                      <Phone className="size-4" /> {s.telefono}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mapa de la sede elegida */}
        <div className="flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white lg:col-span-3">
          <h2 className="sr-only">Mapa de la sede {elegida.nombre}</h2>
          <MapaDiferido
            key={elegida.slug}
            titulo={`Mapa de la sede ${elegida.nombre}`}
            src={mapaSede(elegida)}
            enlace={comoLlegar(elegida)}
            direccion={direccionCompleta(elegida)}
            cargado={mapaActivo}
            alCargar={() => setMapaActivo(true)}
            className="h-80 w-full flex-1 lg:h-auto lg:min-h-[26rem]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <p className="font-titulos text-xl font-semibold text-ovye-azul">{elegida.nombre}</p>
            <Link
              href={`/sedes/${elegida.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-ovye-azul px-5 py-2.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro"
            >
              Ver ubicación <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
