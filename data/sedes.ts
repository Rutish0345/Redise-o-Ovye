// Sedes de Ovye. Las 5 de Monterrey son presenciales y también dan oficina virtual.
// Las 7 de CDMX solo ofrecen oficina virtual (domicilio fiscal/comercial).
// En total son 12 ubicaciones para oficina virtual.

export type Sede = {
  slug: string;
  nombre: string;
  ciudad: "Monterrey" | "CDMX";
  tipo: "presencial" | "virtual";
  direccion: string;
  colonia: string;
  municipio: string;
  cp: string;
  telefono?: string;
  correo?: string;
  fotos?: string[];
};

export const sedes: Sede[] = [
  // ---- Monterrey (presenciales) ----
  {
    slug: "moll-del-valle",
    nombre: "Moll del Valle",
    ciudad: "Monterrey",
    tipo: "presencial",
    direccion: "Calz. del Valle 400, Local 19",
    colonia: "Col. Del Valle",
    municipio: "San Pedro Garza García, N.L.",
    cp: "66220",
    telefono: "81 8378 4583",
    correo: "asesoria@ovye.com.mx",
  },
  {
    slug: "obispado",
    nombre: "Obispado",
    ciudad: "Monterrey",
    tipo: "presencial",
    direccion: "Santos Degollado Sur 1800, Local A-6",
    colonia: "Col. Obispado",
    municipio: "Monterrey, N.L.",
    cp: "64060",
    telefono: "81 8123 1008",
    correo: "obispado@ovye.com.mx",
  },
  {
    slug: "centrika",
    nombre: "Céntrika",
    ciudad: "Monterrey",
    tipo: "presencial",
    direccion: "Av. Guerrero 2035, Plaza Crisoles",
    colonia: "Col. Céntrika",
    municipio: "Monterrey, N.L.",
    cp: "", // falta en el sitio actual, pedirlo al cliente
    telefono: "81 2473 6497",
    correo: "centrika@ovye.com.mx",
  },
  {
    slug: "carretera-nacional",
    nombre: "Carretera Nacional",
    ciudad: "Monterrey",
    tipo: "presencial",
    direccion: "Carretera Nacional 5002, Piso 8, BB01",
    colonia: "Villas La Rioja",
    municipio: "Monterrey, N.L.",
    cp: "64984",
    telefono: "81 2510 0390",
    correo: "larioja@ovye.com.mx",
  },
  {
    slug: "valle-campestre",
    nombre: "Valle Campestre",
    ciudad: "Monterrey",
    tipo: "presencial",
    direccion: "Av. José Vasconcelos 630, Piso 1, Int. 4",
    colonia: "Col. Valle del Campestre",
    municipio: "San Pedro Garza García, N.L.",
    cp: "66265",
    telefono: "81 8378 6188",
    correo: "valle@ovye.com.mx",
  },

  // ---- CDMX (solo oficina virtual) ----
  {
    slug: "benito-juarez-narvarte",
    nombre: "Benito Juárez · Narvarte",
    ciudad: "CDMX",
    tipo: "virtual",
    direccion: "Calle San Borja 1208, Int. 08",
    colonia: "Col. Narvarte Poniente",
    municipio: "Benito Juárez, CDMX",
    cp: "03020",
  },
  {
    slug: "benito-juarez-del-valle-centro",
    nombre: "Benito Juárez · Del Valle Centro",
    ciudad: "CDMX",
    tipo: "virtual",
    direccion: "Calle Eugenia 831, Int. 604-A",
    colonia: "Col. Del Valle Centro",
    municipio: "Benito Juárez, CDMX",
    cp: "03100",
  },
  {
    slug: "benito-juarez-del-valle-sur",
    nombre: "Benito Juárez · Del Valle Sur",
    ciudad: "CDMX",
    tipo: "virtual",
    direccion: "Manuel López Cotilla 1216, Int. 1",
    colonia: "Col. Del Valle Sur",
    municipio: "Benito Juárez, CDMX",
    cp: "03104",
  },
  {
    slug: "benito-juarez-letran-valle",
    nombre: "Benito Juárez · Letrán Valle",
    ciudad: "CDMX",
    tipo: "virtual",
    direccion: "Calle Pilares 1022, Int. 7",
    colonia: "Col. Letrán Valle",
    municipio: "Benito Juárez, CDMX",
    cp: "03650",
  },
  {
    slug: "cuauhtemoc-roma-sur",
    nombre: "Cuauhtémoc · Roma Sur",
    ciudad: "CDMX",
    tipo: "virtual",
    direccion: "Tlacotalpan 13, Int. 02",
    colonia: "Col. Roma Sur",
    municipio: "Cuauhtémoc, CDMX",
    cp: "06760",
  },
  {
    slug: "cuauhtemoc-condesa",
    nombre: "Cuauhtémoc · Hipódromo Condesa",
    ciudad: "CDMX",
    tipo: "virtual",
    direccion: "Calle Campeche 429, Int. 06",
    colonia: "Col. Hipódromo Condesa",
    municipio: "Cuauhtémoc, CDMX",
    cp: "06100",
  },
  {
    slug: "miguel-hidalgo-escandon",
    nombre: "Miguel Hidalgo · Escandón",
    ciudad: "CDMX",
    tipo: "virtual",
    direccion: "Benjamín Franklin 186",
    colonia: "Col. Escandón",
    municipio: "Miguel Hidalgo, CDMX",
    cp: "11800",
  },
];

// Dirección en una sola línea (para tarjetas y para el mapa)
export function direccionCompleta(s: Sede) {
  const cp = s.cp ? `, C.P. ${s.cp}` : "";
  return `${s.direccion}, ${s.colonia}, ${s.municipio}${cp}`;
}

// Mapa de Google sin API key
export function mapaSede(s: Sede) {
  return `https://www.google.com/maps?q=${encodeURIComponent(
    direccionCompleta(s)
  )}&output=embed`;
}

// Link para abrir la ruta en Google Maps desde el celular
export function comoLlegar(s: Sede) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(direccionCompleta(s))}`;
}

// Servicios que se pueden contratar en cada tipo de sede
export function serviciosSede(s: Sede) {
  return s.tipo === "presencial"
    ? ["Oficinas privadas", "Oficinas virtuales", "Salas de juntas"]
    : ["Oficinas virtuales"];
}

export const sedesPresenciales = sedes.filter((s) => s.tipo === "presencial");
export const sedesCDMX = sedes.filter((s) => s.ciudad === "CDMX");

// Todas sirven para oficina virtual: 5 de Monterrey + 7 de CDMX = 12
export const sedesOficinaVirtual = sedes;

// Fotos reales que se reparten entre las sedes de Monterrey mientras el
// cliente manda fotos de cada una. Las de CDMX son solo domicilio de
// oficina virtual, así que no llevan foto (se muestra el mapa).
const fotosGenericas = [
  "/img/espacios/recepcion.jpeg",
  "/img/espacios/oficina-privada.jpeg",
  "/img/espacios/sala-de-juntas.jpeg",
  "/img/espacios/oficina-equipada.jpg",
  "/img/espacios/espacio-trabajo.jpg",
];

export function fotoSede(s: Sede): string | null {
  if (s.fotos?.length) return s.fotos[0];
  if (s.tipo === "virtual") return null;
  return fotosGenericas[sedesPresenciales.indexOf(s) % fotosGenericas.length];
}

export function buscarSede(slug: string) {
  return sedes.find((s) => s.slug === slug);
}
