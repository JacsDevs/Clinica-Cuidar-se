import Image from "next/image";

/**
 * Páginas enviadas por link aos pacientes: sem menu nem rodapé, para ninguém sair no
 * meio e perder as respostas. Ficam fora do menu, do sitemap e do Google.
 */
export default function PreAtendimentoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-marfim text-[17px]">
      <header className="bg-cafe px-[max(5vw,16px)] py-4">
        <Image
          src="/images/marca/logo-horizontal.svg"
          alt="Cuidar-se, Clínica Médica e Vacinação"
          width={168}
          height={46}
          unoptimized
          loading="eager"
          className="block h-[46px] w-auto"
        />
      </header>
      {children}
    </div>
  );
}
