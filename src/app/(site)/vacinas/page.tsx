import Image from "next/image";
import Botao, { BotaoWhatsapp } from "@/components/Botao";
import FotoDeFundo from "@/components/FotoDeFundo";
import JsonLd from "@/components/JsonLd";
import Calendario from "@/components/vacinas/Calendario";
import ComoSeVacinar from "@/components/vacinas/ComoSeVacinar";
import PlanosDeVacinacao from "@/components/vacinas/PlanosDeVacinacao";
import { clinica } from "@/content/clinica";
import { pedidoVacinas, planosDeVacinacao, vacinadora } from "@/content/vacinas";
import { metadadosDaPagina, servicoJsonLd, trilhaJsonLd } from "@/lib/seo";
import fachada from "../../../../public/images/fotos/fachada.jpg";
import salaCamara from "../../../../public/images/fotos/sala-vacinacao-camara.jpg";
import salaPoltrona from "../../../../public/images/fotos/sala-vacinacao-poltrona.jpg";

const descricao =
  "Vacinas em Bragança, Pará, para bebês, adolescentes, adultos e idosos: HPV 9, meningite B, herpes zóster, dengue e mais. Na clínica, em casa ou na empresa.";

export const metadata = metadadosDaPagina({
  titulo: "Vacinas em Bragança, PA, do bebê ao idoso | Cuidar-se",
  descricao,
  caminho: "/vacinas",
});

const colunas = "conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-center gap-12 py-[88px]";

export default function Vacinas() {
  const { endereco, horarios } = clinica;
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Vacinas", "/vacinas")} />
      <JsonLd
        dados={servicoJsonLd({
          nome: "Vacinação",
          descricao,
          caminho: "/vacinas",
          ofertas: planosDeVacinacao.map(({ nome }) => ({ nome: `Plano de vacinação ${nome}` })),
        })}
      />
      <section className="relative flex min-h-[640px] items-end overflow-hidden bg-cafe-escuro text-white">
        <FotoDeFundo
          foto={salaCamara}
          alt="Sala de vacinação com câmara conservadora de vacinas"
          posicao="22% 30%"
          preload
        />
        <div className="conteudo relative flex flex-col gap-5 pt-[200px] pb-12">
          <h1 className="font-titulo text-[clamp(40px,6vw,76px)] leading-[1.08] font-light text-balance">
            Vacinas em Bragança, PA
          </h1>
          <p className="text-[clamp(22px,2.2vw,28px)] leading-[1.35] font-bold">
            Quer uma prevenção ampliada? Medo de vacina?
          </p>
          <p className="max-w-[680px] text-[20px] leading-[1.5]">
            Oferecemos o que há de melhor em prevenção e a melhor experiência em imunização.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Botao href="#espaco">Conheça mais</Botao>
            <BotaoWhatsapp pedido={pedidoVacinas}>Agendar vacina</BotaoWhatsapp>
          </div>
        </div>
      </section>

      <section id="espaco" className="bg-salvia">
        <div className={colunas}>
          <div className="flex flex-col gap-5 text-[20px]">
            <h2 className="titulo-secao">O espaço</h2>
            <p>
              A <strong>Clínica Cuidar-se</strong> fica em Bragança, PA, e é especializada em atender{" "}
              <strong>todas as idades</strong>: crianças, adolescentes, adultos e idosos. Contamos com a melhor
              estrutura e práticas em imunização.
            </p>
            <p>Fique tranquilo: cada detalhe foi pensado com carinho para receber você e sua família.</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <BotaoWhatsapp pedido={pedidoVacinas}>Falar com a equipe</BotaoWhatsapp>
              <Botao href="#onde">Como chegar</Botao>
            </div>
          </div>
          <Image
            src={salaPoltrona}
            alt="Sala de vacinação com poltrona, pufes e a recepção ao fundo"
            sizes="(max-width: 895px) 100vw, 552px"
            className="aspect-[4/3] w-full rounded-[28px] object-cover"
          />
        </div>
      </section>

      <Calendario />

      <section id="vacinadora" className="bg-salvia">
        <div className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-14 py-[88px]">
          {/* Espaço reservado: trocar por <Image> quando a clínica enviar a foto. */}
          <div aria-hidden className="aspect-[4/5] w-full max-w-[480px] rounded-[28px] bg-[#d8cbb9]" />
          <div className="flex flex-col gap-5">
            <h2 className="titulo-secao">Quem é nossa vacinadora</h2>
            <div className="flex flex-col gap-2 border-t-2 border-cafe pt-[22px]">
              <h3 className="font-titulo text-[30px] leading-[1.2] font-semibold text-balance text-cafe">
                {vacinadora.nome}
              </h3>
              <p className="font-bold">{vacinadora.registro}</p>
              {vacinadora.sobre.map((texto) => (
                <p key={texto}>{texto}</p>
              ))}
            </div>
            <div>
              <BotaoWhatsapp pedido={pedidoVacinas}>Falar com a equipe</BotaoWhatsapp>
            </div>
          </div>
        </div>
      </section>

      <PlanosDeVacinacao />
      <ComoSeVacinar />

      <section id="onde" className="bg-salvia">
        <div className={colunas}>
          <div className="flex flex-col gap-5 text-[20px]">
            <h2 className="titulo-secao">Onde estamos localizados</h2>
            <p>
              <strong>{endereco.rua}</strong>
              <br />
              {endereco.bairro}, {endereco.cidade}, {endereco.uf}
              <br />
              {endereco.referencia}
            </p>
            <p>
              {horarios.map(({ rotulo, turnos }) => (
                <span key={rotulo} className="block">
                  <strong className="block">{rotulo}</strong>
                  {turnos.map((t) => t.texto).join(" e ")}
                </span>
              ))}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <BotaoWhatsapp pedido={pedidoVacinas}>Falar com a equipe</BotaoWhatsapp>
              <Botao href={clinica.mapaUrl}>Abrir no mapa</Botao>
            </div>
          </div>
          <Image
            src={fachada}
            alt="Fachada verde da Cuidar-se, com o número 62 ao lado da porta"
            sizes="(max-width: 895px) 100vw, 552px"
            className="aspect-square w-full rounded-[28px] object-cover"
          />
        </div>
      </section>
    </>
  );
}
