"use server";

import { redirect } from "next/navigation";

import { mensajeSolicitud, urlWhatsApp } from "@/lib/whatsapp";

// Respaldo para cuando el navegador no carga JavaScript: el formulario se envía
// por POST (los datos no quedan en la barra de direcciones) y aquí se redirige
// a WhatsApp con el mensaje armado. Con JavaScript se usa la versión del cliente.
export async function enviarPorWhatsApp(formData: FormData) {
  const texto = (campo: string) => String(formData.get(campo) ?? "").trim();

  redirect(
    urlWhatsApp(
      mensajeSolicitud({
        nombre: texto("nombre"),
        telefono: texto("telefono"),
        servicio: texto("servicio"),
        sede: texto("sede"),
        mensaje: texto("mensaje"),
      }),
    ),
  );
}
