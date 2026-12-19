import { whatsappUrl } from "@/content/clinica";
import { IconeWhatsapp } from "./icones";

export default function BotaoWhatsappFixo() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      className="fixed right-5 bottom-5 z-20 flex size-16 items-center justify-center rounded-full bg-whatsapp text-whatsapp-tinta hover:opacity-[.88]"
    >
      <IconeWhatsapp className="size-[34px]" />
    </a>
  );
}
