import Image from "next/image";
import Botao, { BotaoWhatsapp } from "@/components/Botao";
import JsonLd from "@/components/JsonLd";
import Passos from "@/components/Passos";
import { IconeSeta } from "@/components/icones";
import { incluidos, passosPlano, pedidoCuidarse180, perguntas } from "@/content/planos";
import { metadadosDaPagina, perguntasJsonLd, servicoJsonLd, trilhaJsonLd } from "@/lib/seo";
import prato from "../../../../public/images/fotos/plano-180-prato.jpg";

const descricao =
  "Cuidar-se 180: plano de seis meses para perda de peso em Bragança, Pará, com consultas médicas, nutrição, bioimpedância mensal e acompanhamento pelo WhatsApp.";

export const metadata = metadadosDaPagina({
  titulo: "Cuidar-se 180: plano para perda de peso em Bragança, PA",
  descricao,
  caminho: "/planos",
});

const tituloMenor = "font-titulo text-[clamp(34px,4vw,50px)] leading-[1.08] font-light";
const cartaoIncluido =
  "flex min-h-[84px] items-center gap-[18px] rounded-[22px] bg-white px-5 py-2 min-[900px]:min-h-[104px] min-[900px]:px-[22px] min-[900px]:py-3.5";

export default function Planos() {
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Planos", "/planos")} />
      <JsonLd dados={servicoJsonLd({ nome: "Cuidar-se 180", descricao, caminho: "/planos" })} />
      <JsonLd dados={perguntasJsonLd(perguntas)} />
      <section className="bg-salvia">
        <div className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-14 pt-[72px] pb-20">
          <div className="flex flex-col gap-6">
            <h1 className="font-titulo text-[clamp(54px,7vw,92px)] leading-none font-light text-balance">
              Cuidar-se 180
            </h1>
            <p className="text-[22px] leading-[1.4] font-bold">
              Plano de acompanhamento para perda de peso em Bragança, PA.
            </p>
            <p className="text-[19px]">
              Acompanhamento médico e nutricional durante 180 dias, voltado ao controle do peso, à saúde metabólica e à
              construção de hábitos saudáveis.
            </p>
            <div className="flex flex-wrap gap-3">
              <Botao href="#incluido">Veja o que está incluído</Botao>
              <BotaoWhatsapp pedido={pedidoCuidarse180}>Falar com a equipe</BotaoWhatsapp>
            </div>
          </div>
          <Image
            src={prato}
            alt="Prato com salada, legumes, arroz integral e frango, ao lado de um diário de hábitos"
            sizes="(max-width: 943px) 100vw, 548px"
            preload
            fetchPriority="high"
            className="aspect-[5/4] w-full rounded-[28px] object-cover"
          />
        </div>
      </section>

      <section className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-x-14 gap-y-5 pt-20">
        <h2 className="titulo-secao text-cafe">Para quem é indicado?</h2>
        <p className="text-[21px] leading-[1.5]">
          Para adultos com sobrepeso ou obesidade que desejam perder peso com acompanhamento profissional, tratamento
          individualizado e mudanças sustentáveis no estilo de vida.
        </p>
      </section>

      <section className="conteudo flex flex-col gap-11 py-[88px]">
        <h2 className="titulo-secao text-cafe">Como funciona?</h2>
        <Passos passos={passosPlano} />
      </section>

      <section id="incluido" className="bg-areia">
        <div className="conteudo flex flex-col gap-[30px] py-[60px]">
          <h2 className="titulo-secao text-cafe">O que está incluído</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-2.5 min-[900px]:grid-cols-3 min-[900px]:gap-3.5">
            {incluidos.map(({ quantidade, nome, detalhe }) => (
              <li key={nome} className={cartaoIncluido}>
                <span className="w-9 shrink-0 pt-2 font-titulo text-[60px] leading-none font-light text-cafe">
                  {quantidade}
                </span>
                <span className="flex flex-col">
                  <strong className="leading-[1.3]">{nome}</strong>
                  {detalhe && <span className="text-[16px] leading-[1.4]">{detalhe}</span>}
                </span>
              </li>
            ))}
            <li className={cartaoIncluido}>
              <Image src="/images/marca/simbolo.svg" alt="" width={56} height={56} unoptimized className="-mx-2.5 h-auto w-14 shrink-0" />
              <strong className="leading-[1.3]">Kit de boas-vindas Cuidar{"\u2011"}se</strong>
            </li>
          </ul>
        </div>
      </section>

      <div className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-x-14 gap-y-12 py-[88px]">
        <section className="flex flex-col gap-7 rounded-[28px] bg-cafe px-[clamp(24px,4vw,48px)] py-11 text-white">
          <div className="flex flex-col gap-4">
            <h2 className={`${tituloMenor} text-balance`}>Como participar</h2>
            <p className="text-[20px] leading-[1.5]">
              Fale com a nossa equipe pelo WhatsApp para tirar dúvidas e conhecer as condições do programa.
            </p>
          </div>
          <BotaoWhatsapp pedido={pedidoCuidarse180}>Quero iniciar meu acompanhamento</BotaoWhatsapp>
        </section>
        <section className="flex flex-col gap-[22px]">
          <h2 className={`${tituloMenor} text-cafe`}>Perguntas frequentes</h2>
          <div className="border-b border-linha">
            {perguntas.map(({ pergunta, resposta }) => (
              <details key={pergunta} className="group border-t border-linha">
                <summary className="flex min-h-16 items-center justify-between gap-4 py-2 text-[19px] leading-[1.35] font-bold text-cafe [&::-webkit-details-marker]:hidden">
                  {pergunta}
                  <IconeSeta className="size-[22px] transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="pr-[38px] pb-[22px]">{resposta}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-salvia">
        <div className="conteudo flex flex-col items-center gap-6 py-20 text-center">
          <h2 className="titulo-secao">Comece sua jornada de cuidado</h2>
          <p className="max-w-[700px] text-[21px] text-balance">
            Mais do que perder peso, nosso propósito é cuidar da sua saúde com ciência, acompanhamento profissional e
            respeito à sua individualidade.
          </p>
          <BotaoWhatsapp pedido={pedidoCuidarse180}>Quero iniciar meu acompanhamento</BotaoWhatsapp>
        </div>
      </section>
    </>
  );
}
