"use client";

import { useEffect, useState } from "react";

type Props = { palabras: string[] };

// Escribe y borra cada palabra, como en el hero del sitio original.
// Es solo adorno: pasa una vez por las palabras y se queda en la última.
// Dura menos de 5 segundos, así que no necesita botón de pausa (WCAG 2.2.2),
// y los lectores de pantalla no lo leen porque el título real es el h1.
export default function TextoEscrito({ palabras }: Props) {
  const [indice, setIndice] = useState(0);
  const [letras, setLetras] = useState(palabras[0].length);
  const [borrando, setBorrando] = useState(false);

  const ultima = indice === palabras.length - 1;
  const terminado = ultima && !borrando && letras === palabras[indice].length;

  useEffect(() => {
    if (terminado) return;
    // Si la persona pidió menos animaciones en su sistema, se queda fija
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const palabra = palabras[indice];
    let espera = borrando ? 40 : 70;

    // Pausa corta cuando la palabra ya está completa o ya se borró
    if (!borrando && letras === palabra.length) espera = 800;
    if (borrando && letras === 0) espera = 150;

    const t = setTimeout(() => {
      if (!borrando && letras === palabra.length) {
        setBorrando(true);
      } else if (borrando && letras === 0) {
        setBorrando(false);
        setIndice(indice + 1);
      } else {
        setLetras(letras + (borrando ? -1 : 1));
      }
    }, espera);

    return () => clearTimeout(t);
  }, [letras, borrando, indice, palabras, terminado]);

  return (
    <span aria-hidden="true">
      {palabras[indice].slice(0, letras)}
      {!terminado && (
        <span
          className="ml-1 inline-block w-[3px] animate-pulse bg-current align-middle motion-reduce:hidden"
          style={{ height: "0.9em" }}
        />
      )}
    </span>
  );
}
