// Datos legales de la empresa. Los que dicen PENDIENTE los tiene que dar Ovye;
// en cuanto se llenen, el aviso deja de mostrar el recuadro de "borrador".

export const PENDIENTE = "PENDIENTE";

export const legal = {
  // Nombre de la empresa ante el SAT (ej. "Ovye Business Center, S.A. de C.V.")
  razonSocial: PENDIENTE,
  // Domicilio para oír y recibir notificaciones
  domicilio: PENDIENTE,
  // Correo donde se reciben las solicitudes sobre datos personales
  correoDatos: "asesoria@ovye.com.mx",
  // Fecha de la última versión del aviso (cambiarla cada vez que se modifique)
  actualizado: "14 de diciembre de 2026",
};

export const avisoEsBorrador = Object.values(legal).includes(PENDIENTE);
