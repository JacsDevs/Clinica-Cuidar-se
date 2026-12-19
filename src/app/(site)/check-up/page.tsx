import Image from "next/image";
import AtendimentoParticular from "@/components/AtendimentoParticular";
import Botao, { BotaoWhatsapp } from "@/components/Botao";
import JsonLd from "@/components/JsonLd";
import Passos from "@/components/Passos";
import Modalidades from "@/components/check-up/Modalidades";
import { modalidades, passosCheckUp } from "@/content/check-up";
import { draLueine } from "@/content/profissionais";
import { metadadosDaPagina, servicoJsonLd, trilhaJsonLd } from "@/lib/seo";
import consultorio from "../../../../public/images/fotos/consultorio-cardiologia.jpg";

const descricao =
  "Check-up cardiológico em Bragança, Pará: consulta médica, exames laboratoriais, MAPA 24 horas e ECG em um só lugar. Veja as modalidades, os exames e os valores.";

export const metadata = metadadosDaPagina({
  titulo: "Check-up cardiológico em Bragança, PA | Cuidar-se",
  descricao,
  caminho: "/check-up",
});

const pedido = "gostaria de agendar um check-up.";

export default function CheckUp() {
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Check-up", "/check-up")} />
      <JsonLd
        dados={servicoJsonLd({ nome: "Check-up cardiológico", descricao, caminho: "/check-up", ofertas: modalidades })}
      />
      <section className="bg-salvia">
        <div className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-14 pt-[72px] pb-20">
          <div className="flex flex-col gap-6">
            <h1 className="font-titulo text-[clamp(40px,5vw,62px)] leading-[1.08] font-light text-balance">
              Check-up cardiológico em Bragança, PA
            </h1>
            <p className="text-[22px] leading-[1.4] font-bold">Consulta e exames em um só lugar.</p>
            <p className="text-[19px]">
              Pressão alta, colesterol elevado, diabetes e aterosclerose podem avançar sem dar sinais. O check-up
              procura esses riscos cedo e termina com uma orientação feita para você.
            </p>
            <div className="flex flex-wrap gap-3">
              <Botao href="#modalidades">Conheça as modalidades</Botao>
              <BotaoWhatsapp pedido={pedido}>Agendar</BotaoWhatsapp>
            </div>
            <AtendimentoParticular className="text-[17px]" />
          </div>
          <Image
            src={consultorio}
            alt="Consultório da Cuidar-se, com mesa de madeira e modelo de coração"
            preload
            fetchPriority="high"
            sizes="(max-width: 943px) 100vw, 548px"
            className="aspect-[5/4] w-full rounded-[28px] object-cover"
          />
        </div>
      </section>

      <section className="conteudo flex flex-col gap-11 py-[88px]">
        <h2 className="titulo-secao text-cafe">Como funciona o check-up</h2>
        <Passos passos={passosCheckUp} />
      </section>

      <Modalidades />

      <section className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-14 py-[88px]">
        <Image
          src={draLueine.foto}
          alt={draLueine.altFoto}
          sizes="(max-width: 528px) 100vw, 480px"
          className="aspect-[4/5] w-full max-w-[480px] rounded-[28px] object-cover"
        />
        <div className="flex flex-col gap-[22px]">
          <h2 className="titulo-secao text-cafe">Quem realiza o check-up</h2>
          <p>
            A Dra. Lueine Barradas faz a consulta e lê os seus exames junto com a sua história. Assim, cada recomendação
            é definida para você.
          </p>
          <div className="flex flex-col gap-2 border-t-[3px] border-salvia pt-[22px]">
            <h3 className="font-titulo text-[30px] leading-[1.2] font-semibold text-cafe">{draLueine.nome}</h3>
            <p className="font-bold">{draLueine.registro}</p>
            <p>{draLueine.resumo}</p>
          </div>
          <div>
            <BotaoWhatsapp pedido={pedido}>Agendar check-up</BotaoWhatsapp>
          </div>
        </div>
      </section>
    </>
  );
}
