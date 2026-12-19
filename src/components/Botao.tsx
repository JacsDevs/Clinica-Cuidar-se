import Link from "next/link";
import { whatsappUrl } from "@/content/clinica";
import { IconeWhatsapp } from "./icones";

const base =
  "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full px-8 py-3 text-center text-[18px] font-bold hover:opacity-[.88]";

/** Botão branco de navegação. Links externos abrem em outra aba. */
export default function Botao({ href, children }: { href: string; children: React.ReactNode }) {
  const classe = `${base} bg-white text-cafe`;
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classe}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classe}>
      {children}
    </Link>
  );
}

/** Botão verde que abre a conversa no WhatsApp. `pedido` completa "Vim pelo site e ...". */
export function BotaoWhatsapp({ pedido, children }: { pedido?: string; children: React.ReactNode }) {
  return (
    <a
      href={whatsappUrl(pedido)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-whatsapp text-whatsapp-tinta`}
    >
      <IconeWhatsapp className="size-[22px]" />
      {children}
    </a>
  );
}
