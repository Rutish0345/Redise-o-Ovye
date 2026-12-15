import FormularioContacto from "@/components/ui/FormularioContacto";

type Props = { titulo: string; servicio: string };

// Cierre de cada página de espacio: pregunta a la izquierda y formulario a la derecha
export default function ContactoEspacio({ titulo, servicio }: Props) {
  return (
    <section className="bg-ovye-azul text-white">
      <div data-aparecer-grupo suppressHydrationWarning className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-white/90">Contáctanos</p>
          <h2 className="mt-2 text-3xl font-bold uppercase leading-tight sm:text-4xl">{titulo}</h2>
          <p className="mt-4 max-w-md text-white/90">
            Déjanos tus datos y se abrirá WhatsApp con tu mensaje listo para enviarnos. Te respondemos en horario de oficina.
          </p>
        </div>

        <FormularioContacto servicioInicial={servicio} />
      </div>
    </section>
  );
}
