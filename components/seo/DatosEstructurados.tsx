import { sitio } from "@/data/sitio";
import { direccionCompleta, type Sede } from "@/data/sedes";
import { urlSitio } from "@/lib/url";

// Datos estructurados (JSON-LD): le dicen a Google qué es el negocio,
// su dirección, teléfono y horario, para mostrarlo en Maps y en resultados enriquecidos.

const horarioGoogle = [
  { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
  { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "13:00" },
];

function Script({ datos }: { datos: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify no deja pasar etiquetas; el contenido viene de data/, no del usuario
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}

// Para el inicio: la empresa en general
export function DatosEmpresa() {
  return (
    <Script
      datos={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: sitio.nombre,
        url: urlSitio,
        logo: `${urlSitio}/img/logo/ovye-logo.png`,
        email: sitio.correoGeneral,
        sameAs: [sitio.redes.facebook, sitio.redes.instagram],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+52 ${sitio.whatsapp.mostrar}`,
          contactType: "customer service",
          areaServed: "MX",
          availableLanguage: "es",
        },
      }}
    />
  );
}

// Para la página de cada sede: un negocio local con su dirección
export function DatosSede({ sede }: { sede: Sede }) {
  return (
    <Script
      datos={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${sitio.nombre} ${sede.nombre}`,
        url: `${urlSitio}/sedes/${sede.slug}`,
        image: `${urlSitio}/img/espacios/recepcion.jpeg`,
        ...(sede.telefono && { telephone: `+52 ${sede.telefono}` }),
        ...(sede.correo && { email: sede.correo }),
        address: {
          "@type": "PostalAddress",
          streetAddress: sede.direccion,
          // "San Pedro Garza García, N.L." → localidad y estado por separado
          addressLocality: sede.municipio.split(",")[0].trim(),
          addressRegion: sede.municipio.split(",")[1]?.trim() ?? (sede.ciudad === "CDMX" ? "CDMX" : "N.L."),
          ...(sede.cp && { postalCode: sede.cp }),
          addressCountry: "MX",
        },
        description: direccionCompleta(sede),
        ...(sede.tipo === "presencial" && { openingHoursSpecification: horarioGoogle }),
        parentOrganization: { "@type": "Organization", name: sitio.nombre, url: urlSitio },
      }}
    />
  );
}
