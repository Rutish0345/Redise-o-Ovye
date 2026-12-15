import type { Metadata } from "next";

import { metaDePagina } from "@/lib/seo";
import Link from "next/link";
import { ChevronRight, TriangleAlert } from "lucide-react";

import { sitio } from "@/data/sitio";
import { legal, avisoEsBorrador, PENDIENTE } from "@/data/legal";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Cómo trata Ovye Business Center los datos personales que nos compartes por el sitio, WhatsApp, teléfono o correo.",
  ...metaDePagina("/aviso-de-privacidad"),
};

// Muestra el dato o un aviso visible de que falta
function Dato({ valor }: { valor: string }) {
  if (valor === PENDIENTE) {
    return <mark className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900">[pendiente]</mark>;
  }
  return <>{valor}</>;
}

// Aviso de privacidad integral. Sigue el contenido mínimo del artículo 15 de la
// Ley Federal de Protección de Datos Personales en Posesión de los Particulares (2025).
export default function AvisoPrivacidad() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-12 pb-20">
      <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-ovye-gris">
        <Link href="/" className="hover:text-ovye-azul">Inicio</Link>
        <ChevronRight className="size-4" />
        <span className="text-ovye-negro">Aviso de privacidad</span>
      </nav>

      <h1 className="mt-6 text-4xl font-bold text-ovye-azul">Aviso de privacidad</h1>
      <p className="mt-2 text-sm text-ovye-gris">Última actualización: {legal.actualizado}</p>

      {avisoEsBorrador && (
        <p className="mt-6 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <TriangleAlert className="size-5 shrink-0" />
          Borrador en revisión: faltan datos de la empresa que debe confirmar {sitio.nombre}.
        </p>
      )}

      <div className="mt-10 space-y-10 leading-relaxed text-ovye-gris [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ovye-negro [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-1.5">
        <section>
          <h2>1. Quién es responsable de tus datos</h2>
          <p>
            <Dato valor={legal.razonSocial} />, que opera con el nombre comercial {sitio.nombre}, con domicilio en{" "}
            <Dato valor={legal.domicilio} />, es responsable del tratamiento de los datos personales que nos
            proporcionas.
          </p>
        </section>

        <section>
          <h2>2. Qué datos usamos</h2>
          <p>Por el formulario del sitio, WhatsApp, teléfono o correo podemos recibir:</p>
          <ul className="mt-3">
            <li>Nombre.</li>
            <li>Número de teléfono.</li>
            <li>El servicio y la sede que te interesan.</li>
            <li>Lo que escribas en tu mensaje.</li>
          </ul>
          <p className="mt-3">No pedimos datos personales sensibles. Te pedimos no incluirlos en tu mensaje.</p>
        </section>

        <section>
          <h2>3. Para qué los usamos</h2>
          <p>Usamos tus datos únicamente para:</p>
          <ul className="mt-3">
            <li>Responder tu solicitud de información.</li>
            <li>Enviarte la cotización o los detalles del servicio que pediste.</li>
            <li>Agendar una visita a nuestras sedes, si así lo pides.</li>
          </ul>
          <p className="mt-3">
            Estas finalidades son necesarias para atenderte. No usamos tus datos para publicidad ni para otros fines.
          </p>
        </section>

        <section>
          <h2>4. Cómo llegan tus datos y quién más los ve</h2>
          <p>
            Este sitio no guarda la información del formulario. Al enviarlo, se abre WhatsApp con tu mensaje ya
            escrito y eres tú quien decide enviarlo. Desde ese momento, el mensaje también queda sujeto al aviso de
            privacidad de WhatsApp (Meta). No vendemos ni compartimos tus datos con otras empresas.
          </p>
        </section>

        <section>
          <h2>5. Cómo limitar el uso de tus datos</h2>
          <p>
            Si quieres que dejemos de contactarte o que no usemos tus datos para algo en particular, escríbenos a{" "}
            <a href={`mailto:${legal.correoDatos}`} className="font-semibold text-ovye-azul underline">{legal.correoDatos}</a>.
          </p>
        </section>

        <section>
          <h2>6. Tus derechos ARCO</h2>
          <p>
            Puedes pedir <strong className="text-ovye-negro">acceder</strong> a tus datos,{" "}
            <strong className="text-ovye-negro">rectificarlos</strong>, <strong className="text-ovye-negro">cancelarlos</strong>{" "}
            u <strong className="text-ovye-negro">oponerte</strong> a su uso. Envía tu solicitud a{" "}
            <a href={`mailto:${legal.correoDatos}`} className="font-semibold text-ovye-azul underline">{legal.correoDatos}</a>{" "}
            con:
          </p>
          <ul className="mt-3">
            <li>Tu nombre y un medio para responderte.</li>
            <li>Un documento que acredite tu identidad o, en su caso, la de tu representante.</li>
            <li>La descripción clara de los datos y del derecho que quieres ejercer.</li>
          </ul>
          <p className="mt-3">
            Te responderemos en un plazo máximo de 20 días y, si procede, lo haremos efectivo dentro de los 15 días
            siguientes. El trámite es gratuito. Si no recibes respuesta, puedes acudir a la Secretaría Anticorrupción y
            Buen Gobierno.
          </p>
        </section>

        <section>
          <h2>7. Cambios a este aviso</h2>
          <p>
            Cualquier cambio se publicará en esta misma página, con su fecha de actualización al inicio.
          </p>
        </section>
      </div>
    </article>
  );
}
