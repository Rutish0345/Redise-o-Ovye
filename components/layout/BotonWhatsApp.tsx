import { linkWhatsApp } from "@/data/sitio";
import { IconoWhatsApp } from "@/components/ui/IconosRedes";

export default function BotonWhatsApp() {
  return (
    <a
      href={linkWhatsApp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp (abre en otra pestaña)"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105"
    >
      <IconoWhatsApp className="size-7" />
    </a>
  );
}
