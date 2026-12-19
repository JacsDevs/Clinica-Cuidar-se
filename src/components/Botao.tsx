import Link from "next/link";
import { whatsappUrl } from "@/content/clinica";
import { IconeWhatsapp } from "./icones";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full text-center font-bold hover:opacity-[.88]";
const grande = "min-h-14 px-8 py-3 text-[18px]";
const medio = "min-h-[50px] px-6 py-2.5";

/** Botão branco de navegação. Links externos abrem em outra aba. */
export default function Botao({ href, children }: { href: string; children: React.ReactNode }) {
  const classe = `${base} ${grande} bg-white text-cafe`;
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
export function BotaoWhatsapp({
  pedido,
  compacto,
  children,
}: {
  pedido?: string;
  compacto?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={whatsappUrl(pedido)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${compacto ? `${medio} text-[17px]` : grande} bg-whatsapp text-whatsapp-tinta`}
    >
      <IconeWhatsapp className="size-[22px]" />
      {children}
    </a>
  );
}

/** Botão só com contorno, para links externos de menor destaque. */
export function BotaoContorno({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${medio} border-2 border-cafe text-cafe ${className}`}
    >
      {children}
    </a>
  );
}
