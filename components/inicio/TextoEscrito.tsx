"use client";

import { useEffect, useState } from "react";

type Props = {
  palabras: string[];
  className?: string;
};

// Escribe y borra cada palabra, como en el hero del sitio actual de Ovye
export default function TextoEscrito({ palabras, className = "" }: Props) {
  const [indice, setIndice] = useState(0);
  const [letras, setLetras] = useState(palabras[0].length);
  const [borrando, setBorrando] = useState(false);

  useEffect(() => {
    // Si la persona pidió menos animaciones en su sistema, se queda fija
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const palabra = palabras[indice];
    let espera = borrando ? 60 : 110;

    // Pausa cuando la palabra ya está completa o ya se borró
    if (!borrando && letras === palabra.length) espera = 1800;
    if (borrando && letras === 0) espera = 300;

    const t = setTimeout(() => {
      if (!borrando && letras === palabra.length) {
        setBorrando(true);
      } else if (borrando && letras === 0) {
        setBorrando(false);
        setIndice((indice + 1) % palabras.length);
      } else {
        setLetras(letras + (borrando ? -1 : 1));
      }
    }, espera);

    return () => clearTimeout(t);
  }, [letras, borrando, indice, palabras]);

  return (
    <span className={className}>
      {/* Los lectores de pantalla leen todas las palabras, no la animación */}
      <span className="sr-only">{palabras.join(", ")}</span>
      <span aria-hidden="true">
        {palabras[indice].slice(0, letras)}
        <span className="ml-1 inline-block w-[3px] animate-pulse bg-current align-middle" style={{ height: "0.9em" }} />
      </span>
    </span>
  );
}
