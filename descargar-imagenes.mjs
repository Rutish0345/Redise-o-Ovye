// Descarga las imágenes del sitio actual a public/img
// Uso: node descargar-imagenes.mjs  (desde la raíz del proyecto)

import { access, mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const base = "https://ovye.com.mx/wp-content/uploads/2023/08/";

const imagenes = {
  // logos
  "logo/ovye-logo.png": "Ovye_Logotipo-13.png",
  "logo/ovye-logo-blanco.png": "Ovye_Logotipo-10.png",

  // fotos reales de las oficinas
  "espacios/oficina-privada.jpeg": "oficina-privada.jpeg",
  "espacios/oficina-moderna.jpg": "modern-workplace-with-laptop-private-business-office-.jpg",
  "espacios/recepcion.jpeg": "235281-e1692424395318.jpeg",
  "espacios/espacio-trabajo.jpg": "image002-scaled-e1692424053551-768x1024.jpg",
  "espacios/sala-junta-2.jpg": "image003-scaled-e1692424333666.jpg",
  "espacios/oficina-equipada.jpg": "image001-scaled-e1692424513608.jpg",
  "espacios/nosotros.jpg": "office-682x1024.jpg",

  // salas de juntas
  "espacios/sala-de-juntas.jpeg": "sala-de-juntas.jpeg",
  "espacios/meeting-room.jpg": "meeting-room.jpg",
  "espacios/meeting-room-chairs.jpg": "meeting-room-chairs.jpg",

  // inicio: mosaico y fondo de testimonios
  "espacios/servicios-digitales.jpg": "contemporary-women-enjoying-coffee-in-outdoor-cafe-e1618552855931.jpg",
  "espacios/testimonios-fondo.jpg": "home-office-desk-with-keyboard-computer-smartphone-notebook-houseplants-working-space-at-home.jpg",

  // oficinas virtuales (fotos de banco, se pueden cambiar)
  "espacios/virtual-1.jpg": "happy-middle-eastern-man-freelancer-working-from-home.jpg",
  "espacios/virtual-2.jpg": "businesswoman-working-from-home-on-her-computer.jpg",
  "espacios/virtual-3.jpg": "working-from-home-is-my-luxury.jpg",

  // logos de clientes
  "clientes/logo-1.png": "logo-1-2x.png",
  "clientes/logo-2.png": "logo-2-2x.png",
  "clientes/logo-6.png": "logo-6-2x.png",
  "clientes/logo-7.png": "logo-7-2x.png",
  "clientes/logo-8.png": "logo-8-2x.png",
};

for (const [destino, archivo] of Object.entries(imagenes)) {
  const ruta = `public/img/${destino}`;
  // si ya se descargó antes, se salta
  const existe = await access(ruta).then(() => true, () => false);
  if (existe) {
    console.log("ya está", ruta);
    continue;
  }
  try {
    const res = await fetch(base + archivo);
    if (!res.ok) throw new Error(res.status);
    await mkdir(dirname(ruta), { recursive: true });
    await writeFile(ruta, Buffer.from(await res.arrayBuffer()));
    console.log("ok   ", ruta);
  } catch (e) {
    console.log("falló", archivo, e.message);
  }
}
