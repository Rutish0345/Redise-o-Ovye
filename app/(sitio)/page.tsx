import Hero from "@/components/inicio/Hero";
import Comodidad from "@/components/inicio/Comodidad";
import Galeria from "@/components/inicio/Galeria";
import Testimonios from "@/components/ui/Testimonios";
import Beneficios from "@/components/inicio/Beneficios";
import Sedes from "@/components/inicio/Sedes";
import BannerContacto from "@/components/ui/BannerContacto";
import { inicio } from "@/data/contenido";
import { DatosEmpresa } from "@/components/seo/DatosEstructurados";
import type { Metadata } from "next";

import { metaDePagina } from "@/lib/seo";

export const metadata: Metadata = metaDePagina("/");

// Mismo orden de secciones que el inicio del sitio actual
export default function Inicio() {
  return (
    <>
      <DatosEmpresa />
      <Hero />
      <Comodidad />
      <Galeria />
      <Testimonios />
      <Beneficios antetitulo={inicio.recursos.antetitulo} titulo={inicio.recursos.titulo} />
      <Sedes />
      <BannerContacto />
    </>
  );
}
