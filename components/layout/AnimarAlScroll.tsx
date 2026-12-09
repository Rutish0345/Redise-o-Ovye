"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Hace aparecer suavemente los elementos marcados con data-aparecer
// (o data-aparecer-grupo, para tarjetas en cascada) cuando llegan a la pantalla.
// Cada elemento se anima una sola vez.
// Se marca con el atributo data-visible. Como a veces se agrega antes de que React
// termine de hidratar esa sección, cada elemento animado lleva suppressHydrationWarning
// para que React no lo marque como error (solo ignora ese atributo, no sus hijos).
export default function AnimarAlScroll() {
  const ruta = usePathname();

  useEffect(() => {
    // Si la persona pidió menos movimiento en su sistema, no se anima nada
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elementos = [...document.querySelectorAll<HTMLElement>("[data-aparecer], [data-aparecer-grupo]")].filter(
      (el) => !el.hasAttribute("data-visible")
    );

    // Lo que ya está en pantalla al cargar se muestra directo, sin parpadeo
    const alto = window.innerHeight;
    const pendientes = elementos.filter((el) => {
      const arriba = el.getBoundingClientRect().top;
      if (arriba < alto * 0.9) {
        el.setAttribute("data-visible", "");
        return false;
      }
      return true;
    });

    document.documentElement.classList.add("animar");

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-visible", "");
            observador.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    pendientes.forEach((el) => observador.observe(el));

    return () => observador.disconnect();
  }, [ruta]);

  return null;
}
