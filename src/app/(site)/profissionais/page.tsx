import Image from "next/image";
import AtendimentoParticular from "@/components/AtendimentoParticular";
import { BotaoContorno, BotaoWhatsapp } from "@/components/Botao";
import Ilustracao from "@/components/Ilustracao";
import JsonLd from "@/components/JsonLd";
import ListaCerta from "@/components/ListaCerta";
import { IconeEstrela } from "@/components/icones";
import { whatsappUrl } from "@/content/clinica";
import { draLueine } from "@/content/profissionais";
import { medicaJsonLd, metadadosDaPagina, trilhaJsonLd } from "@/lib/seo";

export const metadata = metadadosDaPagina({
  titulo: "Dra. Lueine Barradas, médica em Bragança, PA | Cuidar-se",
  descricao:
    "Conheça a Dra. Lueine Barradas, médica da Cuidar-se em Bragança, Pará: formação, áreas de atuação em coração e obesidade e atendimento presencial ou online.",
  caminho: "/profissionais",
});

const atendimentos = [
  { titulo: "Para prevenir", itens: draLueine.prevenir, ilustracao: "coracao-prevenir", cor: "bg-areia-escura" },
  { titulo: "Para tratar e acompanhar", itens: draLueine.tratar, ilustracao: "coracao-tratar", cor: "bg-salvia" },
];

export default function Profissionais() {
  const { avaliacoes } = draLueine;
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Profissionais", "/profissionais")} />
      <JsonLd dados={medicaJsonLd} />
      <div className="conteudo flex flex-col gap-3.5 pt-20 pb-8">
        <h1 className="font-titulo text-[clamp(44px,6vw,76px)] leading-[1.04] font-light text-cafe">Profissionais</h1>
        <p className="text-[22px]">Conheça quem cuida de você. Atendimento presencial em Bragança e online.</p>
      </div>

      <section id="lueine" className="conteudo flex flex-col gap-6 pt-10 pb-[72px]">
        <div className="flex flex-wrap overflow-hidden rounded-[28px] bg-cafe text-white">
          <div className="relative min-h-[430px] min-w-0 flex-[1_1_320px] bg-[#c5bbae] min-[761px]:min-h-[600px]">
            <Image
              src={draLueine.foto}
              alt={draLueine.altFoto}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 788px) 100vw, 480px"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <div className="flex min-w-[min(100%,300px)] flex-[1.35_1_420px] flex-col justify-center gap-[18px] px-[clamp(24px,4.6vw,64px)] py-[clamp(36px,5vw,72px)]">
            <h2 className="font-titulo text-[clamp(40px,5vw,64px)] leading-[1.04] font-light text-balance text-creme">
              {draLueine.nome}
            </h2>
            <p className="text-[24px] leading-[1.3] font-semibold text-[#c6cdbb]">{draLueine.atuacao}</p>
            <p className="font-mono">{draLueine.registro}</p>
            <div className="mt-1.5 flex flex-col gap-2 border-t border-[#c6cdbb] pt-[22px] text-[19px]">
              <h3 className="font-titulo text-[26px] leading-[1.2] text-creme">Sobre mim</h3>
              {draLueine.sobre.map((paragrafo) => (
                <p key={paragrafo} className="mt-1.5 first-of-type:mt-0">
                  {paragrafo}
                </p>
              ))}
            </div>
            <div className="mt-2.5">
              <BotaoWhatsapp pedido="gostaria de agendar uma consulta com a Dra. Lueine.">Agendar consulta</BotaoWhatsapp>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-6">
          {atendimentos.map(({ titulo, itens, ilustracao, cor }) => (
            <div key={titulo} className={`flex flex-col gap-6 rounded-[28px] px-[clamp(24px,3vw,40px)] py-10 ${cor}`}>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-titulo text-[clamp(32px,3.2vw,42px)] leading-[1.08] font-light text-balance text-cafe">
                  {titulo}
                </h3>
                <Ilustracao nome={ilustracao} proporcao={[300, 280]} className="w-[104px] shrink-0" />
              </div>
              <ListaCerta itens={itens} className="text-[19px]" classeItem="border-t border-cafe/28 py-3" />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-[28px] border border-linha bg-marfim px-[clamp(24px,3vw,40px)] py-7">
          <div className="flex flex-wrap items-center gap-x-[22px] gap-y-3">
            <span className="pt-2 font-titulo text-[60px] leading-none font-light text-cafe">{avaliacoes.nota}</span>
            <div className="flex flex-col gap-1.5">
              <span aria-hidden className="inline-flex gap-[3px] text-bronze">
                {[1, 2, 3, 4, 5].map((n) => (
                  <IconeEstrela key={n} className="size-[26px]" />
                ))}
              </span>
              <span>{avaliacoes.total} avaliações no Google</span>
            </div>
          </div>
          <BotaoContorno href={avaliacoes.url}>Ver avaliações no Google</BotaoContorno>
        </div>
      </section>

      <div className="conteudo flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8">
        <AtendimentoParticular />
        <p>
          Quer integrar nossa equipe?{" "}
          <a
            href={whatsappUrl("quero integrar a equipe da Cuidar-se como profissional de saúde.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-bold text-cafe underline hover:opacity-[.88]"
          >
            Envie uma mensagem
          </a>
        </p>
      </div>
    </>
  );
}
