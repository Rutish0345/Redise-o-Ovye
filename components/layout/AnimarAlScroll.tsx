"use client";

import { useEffect } from "react";

const SELECTOR = "[data-aparecer], [data-aparecer-grupo]";

// Hace aparecer suavemente los elementos marcados con data-aparecer
// (o data-aparecer-grupo, para tarjetas en cascada) cuando llegan a la pantalla.
// Cada elemento se anima una sola vez y se marca con el atributo data-visible.
// Como a veces se marca antes de que React termine de hidratar esa sección, cada
// elemento animado lleva suppressHydrationWarning (solo ignora ese atributo).
//
// Antes se buscaban los elementos al cambiar de página, pero al navegar con un enlace
// el contenido nuevo llega un momento después y se quedaba invisible. Ahora un
// MutationObserver avisa cada vez que entra contenido nuevo a la página.
export default function AnimarAlScroll() {
  useEffect(() => {
    // Si la persona pidió menos movimiento en su sistema, no se anima nada
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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

    // Lo que ya está en pantalla se muestra directo; lo de abajo espera a que se llegue a él
    const registrar = (el: Element) => {
      if (el.hasAttribute("data-visible")) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        el.setAttribute("data-visible", "");
      } else {
        observador.observe(el);
      }
    };

    const revisar = (raiz: ParentNode) => {
      if (raiz instanceof Element && raiz.matches(SELECTOR)) registrar(raiz);
      raiz.querySelectorAll(SELECTOR).forEach(registrar);
    };

    revisar(document);
    document.documentElement.classList.add("animar");

    // Cada vez que entra contenido nuevo (otra página, una pestaña, un filtro)
    const cambios = new MutationObserver((lista) => {
      for (const cambio of lista) {
        cambio.addedNodes.forEach((nodo) => {
          if (nodo instanceof Element) revisar(nodo);
        });
      }
    });
    cambios.observe(document.body, { childList: true, subtree: true });

    return () => {
      cambios.disconnect();
      observador.disconnect();
    };
  }, []);

  return null;
}
