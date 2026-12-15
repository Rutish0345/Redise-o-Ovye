import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Se ejecuta antes de cada página del panel (/admin):
// renueva la sesión de Supabase y, si nadie ha iniciado sesión, manda al login.
// Las páginas públicas no pasan por aquí (ver "matcher" abajo).
export async function proxy(request: NextRequest) {
  const enLogin = request.nextUrl.pathname === "/admin/login";

  // Si todavía no se configuró Supabase (variables de entorno), no se intenta
  // validar nada: se manda al login, que muestra un aviso en lugar de fallar.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return enLogin ? NextResponse.next() : NextResponse.redirect(new URL("/admin/login", request.url));
  }

  let respuesta = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          respuesta = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => respuesta.cookies.set(name, value, options));
        },
      },
    },
  );

  // getUser consulta a Supabase y valida la sesión de verdad (no solo lee la cookie)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !enLogin) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  if (user && enLogin) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return respuesta;
}

export const config = {
  matcher: ["/admin", "/admin/:ruta*"],
};
