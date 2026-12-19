import { BotaoWhatsapp } from "@/components/Botao";
import ListaCerta from "@/components/ListaCerta";
import { modalidades, type Modalidade } from "@/content/check-up";

const reais = (valor: number) => `R$ ${valor.toLocaleString("pt-BR")}`;

function Detalhes({ titulo, itens, linha }: { titulo: string; itens: string[]; linha: string }) {
  return (
    <details className={`border-t py-3.5 ${linha}`}>
      <summary className="min-h-7 font-bold">{titulo}</summary>
      <ul className="mt-3 mb-1 grid list-disc grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-5 gap-y-1 pl-5 text-[16px]">
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}

function Cartao({ nome, indicacao, inclui, exames, avaliado, observacao, parcelas, valor, destaque }: Modalidade) {
  const titulo = destaque ? "text-white" : "text-cafe";
  const linha = destaque ? "border-[#84644b]" : "border-linha";
  return (
    <article
      className={`flex flex-col gap-[22px] rounded-[28px] px-[clamp(24px,3vw,36px)] py-10 ${
        destaque ? "bg-cafe text-white" : "bg-white"
      }`}
    >
      <h3 className={`font-titulo text-[clamp(30px,3.4vw,38px)] leading-[1.1] text-balance ${titulo}`}>{nome}</h3>
      <p>
        <strong>Para quem:</strong> {indicacao}
      </p>
      <ListaCerta
        itens={inclui}
        className="flex flex-col gap-2 font-semibold"
        classeIcone={destaque ? "text-salvia" : undefined}
      />
      <div className={`border-b ${linha}`}>
        <Detalhes titulo={`Ver os ${exames.length} exames laboratoriais`} itens={exames} linha={linha} />
        <Detalhes titulo="O que é avaliado na consulta" itens={avaliado} linha={linha} />
      </div>
      {observacao && <p className="text-[16px]">{observacao}</p>}
      <div className="mt-auto flex flex-col gap-5">
        <div>
          <p className="text-[16px]">Investimento</p>
          <p className={`flex flex-wrap items-baseline gap-x-3 pt-2 font-titulo ${titulo}`}>
            <span className="text-[32px] leading-[1.1]">{parcelas}x de</span>
            <span className="text-[clamp(60px,6vw,76px)] leading-none font-semibold whitespace-nowrap">
              {reais(valor / parcelas)}
            </span>
          </p>
          <p className="pt-1">Valor total: {reais(valor)}</p>
        </div>
        <BotaoWhatsapp pedido={`quero saber sobre o ${nome}.`}>Falar com a equipe Cuidar-se</BotaoWhatsapp>
      </div>
    </article>
  );
}

export default function Modalidades() {
  return (
    <section id="modalidades" className="bg-areia">
      <div className="conteudo flex flex-col gap-11 py-[88px]">
        <h2 className="titulo-secao text-cafe">Qual check-up combina com você?</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-7">
          {modalidades.map((modalidade) => (
            <Cartao key={modalidade.nome} {...modalidade} />
          ))}
        </div>
      </div>
    </section>
  );
}
