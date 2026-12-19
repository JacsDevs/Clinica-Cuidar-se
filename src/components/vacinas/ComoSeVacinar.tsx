import { BotaoWhatsapp } from "@/components/Botao";
import Ilustracao from "@/components/Ilustracao";
import { formas, locais } from "@/content/vacinas";

const titulo = "font-titulo text-[36px] leading-[1.1] font-light";

export default function ComoSeVacinar() {
  return (
    <section id="formas" className="bg-cafe">
      <div className="conteudo flex flex-col gap-6 py-[72px]">
        <h2 className="mb-3 font-titulo text-[clamp(38px,4.8vw,58px)] leading-[1.06] font-light text-balance text-creme">
          Como e onde se vacinar
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6">
          {formas.map(({ nome, texto, ilustracao, cor }) => (
            <li key={nome} className={`flex flex-col overflow-hidden rounded-[28px] ${cor}`}>
              <h3 className={`px-[26px] pt-[26px] ${titulo}`}>{nome}</h3>
              <div className="flex flex-1 items-end">
                <p className="z-1 min-w-0 flex-1 self-start pt-2.5 pb-6 pl-[26px] text-[17px] leading-[1.4] font-semibold">
                  {texto}
                </p>
                <Ilustracao nome={ilustracao} proporcao={[400, 280]} className="-ml-[6%] w-3/5 shrink-0" />
              </div>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] gap-6">
          {locais.map(({ nome, texto, pedido, ilustracao, cor }) => (
            <li key={nome} className={`flex flex-wrap items-end overflow-hidden rounded-[28px] ${cor}`}>
              <div className="flex flex-[1_1_230px] flex-col items-start gap-2.5 self-center py-7 pr-3 pl-[26px]">
                <h3 className={`${titulo} text-cafe`}>{nome}</h3>
                <p className="mb-2 text-[17px] leading-[1.4] font-semibold">{texto}</p>
                <BotaoWhatsapp pedido={pedido} compacto>
                  Falar com a equipe
                </BotaoWhatsapp>
              </div>
              <Ilustracao
                nome={ilustracao}
                proporcao={[560, 340]}
                className="aspect-[1.4] w-full min-w-0 flex-[1_1_240px] object-cover object-bottom"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
