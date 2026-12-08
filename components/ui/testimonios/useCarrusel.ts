"use client";

import { useEffect, useState } from "react";

// Cambia de elemento cada cierto tiempo; si la persona usa las flechas
// el contador se reinicia
export function useCarrusel(total: number, ms = 6000) {
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setActual((actual + 1) % total), ms);
    return () => clearTimeout(t);
  }, [actual, total, ms]);

  const mover = (paso: number) => setActual((actual + paso + total) % total);

  return { actual, setActual, mover };
}
