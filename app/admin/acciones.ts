"use server";

import { redirect } from "next/navigation";

import { crearClienteSupabase } from "@/lib/supabase/server";

export type EstadoLogin = { error?: string };

// Inicia sesión con el correo y la contraseña del formulario
export async function iniciarSesion(_estado: EstadoLogin, formData: FormData): Promise<EstadoLogin> {
  const correo = String(formData.get("correo") ?? "").trim();
  const contrasena = String(formData.get("contrasena") ?? "");

  if (!correo || !contrasena) {
    return { error: "Escribe tu correo y tu contraseña." };
  }

  const supabase = await crearClienteSupabase();
  const { error } = await supabase.auth.signInWithPassword({ email: correo, password: contrasena });

  if (error) {
    return { error: "El correo o la contraseña no son correctos." };
  }

  redirect("/admin");
}

export async function cerrarSesion() {
  const supabase = await crearClienteSupabase();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
