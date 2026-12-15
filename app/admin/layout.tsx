import type { Metadata } from "next";

// Todo lo que está dentro de /admin: no aparece en Google
export const metadata: Metadata = {
  title: { default: "Panel", template: "%s | Panel Ovye" },
  robots: { index: false, follow: false },
};

export default function LayoutAdmin({ children }: LayoutProps<"/admin">) {
  return <div className="flex min-h-svh flex-1 flex-col bg-ovye-azul-claro/40">{children}</div>;
}
