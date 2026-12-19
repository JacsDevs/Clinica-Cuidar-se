import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";
import BotaoWhatsappFixo from "@/components/BotaoWhatsappFixo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-cafe"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">{children}</main>
      <Rodape />
      <aside aria-label="Atendimento">
        <BotaoWhatsappFixo />
      </aside>
    </>
  );
}
