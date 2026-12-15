"use client";

import { useActionState } from "react";
import { LogIn } from "lucide-react";

import { iniciarSesion, type EstadoLogin } from "@/app/admin/acciones";

export default function FormularioLogin() {
  const [estado, enviar, enviando] = useActionState<EstadoLogin, FormData>(iniciarSesion, {});

  return (
    <form action={enviar} className="mt-8 space-y-5">
      <div>
        <label htmlFor="correo" className="block text-sm font-semibold text-ovye-negro">
          Correo
        </label>
        <input
          id="correo"
          name="correo"
          type="email"
          autoComplete="email"
          required
          className="mt-2 w-full rounded-lg border border-black/15 bg-white px-4 py-3 outline-none transition focus:border-ovye-azul focus:ring-2 focus:ring-ovye-azul/20"
        />
      </div>

      <div>
        <label htmlFor="contrasena" className="block text-sm font-semibold text-ovye-negro">
          Contraseña
        </label>
        <input
          id="contrasena"
          name="contrasena"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 w-full rounded-lg border border-black/15 bg-white px-4 py-3 outline-none transition focus:border-ovye-azul focus:ring-2 focus:ring-ovye-azul/20"
        />
      </div>

      {estado.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {estado.error}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-ovye-azul px-6 py-3.5 font-semibold text-white transition hover:bg-ovye-azul-oscuro disabled:opacity-60"
      >
        <LogIn className="size-5" />
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
