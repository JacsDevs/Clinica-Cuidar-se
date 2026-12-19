import AtendimentoParticular from "@/components/AtendimentoParticular";
import { BotaoWhatsapp } from "@/components/Botao";
import Ilustracao from "@/components/Ilustracao";
import JsonLd from "@/components/JsonLd";
import { whatsappUrl } from "@/content/clinica";
import { exames } from "@/content/exames";
import { metadadosDaPagina, servicoJsonLd, trilhaJsonLd } from "@/lib/seo";

const descricao =
  "Exames em Bragança, Pará: eletrocardiograma, MAPA 24h, Holter 24h, polissonografia, espirometria, bioimpedância, laboratoriais e preventivo. Agende pelo WhatsApp.";

export const metadata = metadadosDaPagina({
  titulo: "Exames em Bragança, PA: ECG, MAPA, Holter e mais | Cuidar-se",
  descricao,
  caminho: "/exames",
});

export default function Exames() {
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Exames", "/exames")} />
      <JsonLd
        dados={servicoJsonLd({
          nome: "Exames",
          descricao,
          caminho: "/exames",
          ofertas: exames.map(({ nome, nomeCompleto = nome }) => ({ nome: nomeCompleto })),
        })}
      />
      <div className="bg-areia">
        <div className="conteudo flex flex-col gap-9 pt-14 pb-[72px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-2.5">
              <h1 className="font-titulo text-[clamp(44px,5.4vw,64px)] leading-[1.05] font-light text-cafe">Exames</h1>
              <p className="text-[20px]">Escolha o exame e agende pelo WhatsApp.</p>
            </div>
            <BotaoWhatsapp pedido="gostaria de agendar um exame.">Agendar exame</BotaoWhatsapp>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3 min-[1000px]:grid-cols-4 min-[1000px]:gap-5">
            {exames.map(({ nome, area, ilustracao, nomeCompleto = nome }) => (
              <li key={nome}>
                <a
                  href={whatsappUrl(`gostaria de agendar: ${nomeCompleto}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-center overflow-hidden rounded-[20px] bg-white transition-transform hover:-translate-y-1 motion-reduce:transition-none min-[1000px]:flex-col min-[1000px]:items-stretch min-[1000px]:rounded-3xl"
                >
                  <Ilustracao
                    nome={ilustracao}
                    className="h-[88px] w-28 shrink-0 object-cover min-[1000px]:aspect-[4/3] min-[1000px]:h-auto min-[1000px]:w-full"
                  />
                  <span className="flex flex-col gap-0.5 px-4 py-2.5 min-[1000px]:px-5 min-[1000px]:pt-4 min-[1000px]:pb-[18px]">
                    <span className="font-titulo text-[22px] leading-[1.2] text-cafe min-[1000px]:text-[25px]">
                      <span className="sr-only">Agendar </span>
                      {nome}
                    </span>
                    <span className="text-[17px] leading-[1.4]">{area}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <AtendimentoParticular className="text-[17px]" />
        </div>
      </div>
    </>
  );
}
