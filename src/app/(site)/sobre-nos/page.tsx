import Image from "next/image";
import Carrossel from "@/components/Carrossel";
import JsonLd from "@/components/JsonLd";
import { metadadosDaPagina, trilhaJsonLd } from "@/lib/seo";
import consultorio from "../../../../public/images/fotos/consultorio-logo.jpg";
import recepcao from "../../../../public/images/fotos/recepcao-sala-vacinacao.jpg";
import salaEspera from "../../../../public/images/fotos/sala-espera.jpg";

export const metadata = metadadosDaPagina({
  titulo: "Sobre a Cuidar-se | Clínica médica em Bragança, PA",
  descricao:
    "Conheça a Cuidar-se: missão, valores e o espaço da clínica em Bragança, Pará, com consultórios, sala de vacinação, sala de exames e coleta laboratorial.",
  caminho: "/sobre-nos",
});

const valores = [
  { nome: "Humanização", texto: "escuta, respeito e acolhimento." },
  { nome: "Prevenção", texto: "promover saúde e longevidade." },
  { nome: "Ciência", texto: "decisões fundamentadas em evidências." },
  { nome: "Excelência", texto: "compromisso com a qualidade assistencial." },
  { nome: "Ética", texto: "responsabilidade em cada decisão." },
];

const espaco = [
  {
    foto: recepcao,
    alt: "Recepção e porta da sala de vacinação",
    posicao: "38% 12%",
    texto:
      "Em Bragança, no Pará, a Cuidar-se conta com uma estrutura moderna, funcional e acolhedora, cuidadosamente planejada para proporcionar conforto, segurança e privacidade.",
  },
  {
    foto: consultorio,
    alt: "Consultório com maca e parede verde com o logo",
    posicao: "50% 78%",
    texto:
      "Nosso espaço dispõe de consultórios médicos, sala de vacinação, sala de exames diagnósticos, sala de coleta laboratorial e recepção.",
  },
  {
    foto: salaEspera,
    alt: "Sala de espera com bancos claros e uma árvore de madeira",
    posicao: "60% 20%",
    texto: "Cada ambiente foi pensado para tornar sua experiência de cuidado mais tranquila, confortável e humanizada.",
  },
];

const cartao = "flex flex-col gap-5 rounded-[28px] px-8 py-10";
const tituloCartao = "font-titulo text-[34px] leading-[1.12] text-balance";

export default function SobreNos() {
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Sobre nós", "/sobre-nos")} />
      <div className="conteudo flex flex-col gap-10 pt-[72px] pb-[88px]">
        <h1 className="font-titulo text-[clamp(40px,5.4vw,64px)] leading-[1.08] font-light text-cafe">Sobre nós</h1>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6">
          <section className={`${cartao} bg-cafe text-white`}>
            <h2 className={tituloCartao}>Nossa missão</h2>
            <p>
              Promover saúde e longevidade por meio de uma medicina preventiva, individualizada e fundamentada em
              evidências científicas, oferecendo um cuidado que vai além do tratamento das doenças.
            </p>
          </section>
          <section className={`${cartao} bg-areia`}>
            <h2 className={`${tituloCartao} text-cafe`}>Nossos valores</h2>
            <ul className="flex flex-col gap-3">
              {valores.map(({ nome, texto }) => (
                <li key={nome}>
                  <strong>{nome}:</strong> {texto}
                </li>
              ))}
            </ul>
          </section>
          <section className={`${cartao} bg-salvia`}>
            <h2 className={tituloCartao}>Cuidar é mais do que tratar</h2>
            <p>
              Acreditamos que cada paciente possui uma história, necessidades e objetivos únicos. Nosso propósito é
              oferecer um acompanhamento integral, com foco na saúde cardiovascular, na prevenção de doenças e na
              qualidade de vida em todas as suas fases.
            </p>
          </section>
        </div>
      </div>

      <Carrossel
        rotulo="Nosso espaço"
        intervalo={9000}
        className="h-[600px]"
        classeConteudo="bottom-[104px]"
        slides={espaco.map(({ texto, ...foto }, i) => {
          const Titulo = i === 0 ? "h2" : "p";
          return {
            ...foto,
            conteudo: (
              <>
                <Titulo className="mb-3.5 font-titulo text-[24px] leading-[1.2] text-creme">O espaço</Titulo>
                <p className="max-w-[940px] font-titulo text-[clamp(26px,3.2vw,42px)] leading-[1.2] font-light text-pretty text-white">
                  {texto}
                </p>
              </>
            ),
          };
        })}
      />

      <div className="conteudo flex flex-col items-center gap-5 pt-[72px] pb-[88px]">
        <Image src="/images/marca/simbolo.svg" alt="" width={112} height={112} unoptimized className="h-auto w-28" />
        <p className="text-center font-titulo text-[clamp(28px,3.6vw,42px)] leading-[1.2] text-balance text-cafe italic">
          Cuidar com presença, ciência e propósito.
        </p>
      </div>
    </>
  );
}
