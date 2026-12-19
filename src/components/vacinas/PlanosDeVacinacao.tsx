import { BotaoContorno, BotaoWhatsapp } from "@/components/Botao";
import Ilustracao from "@/components/Ilustracao";
import { whatsappUrl } from "@/content/clinica";
import { planosDeVacinacao } from "@/content/vacinas";

export default function PlanosDeVacinacao() {
  return (
    <section id="planos" className="bg-areia">
      <div className="conteudo flex flex-col gap-12 py-[88px]">
        <div className="flex flex-col gap-3.5">
          <h2 className="font-titulo text-[clamp(40px,5.2vw,64px)] leading-[1.06] font-light text-balance text-cafe">
            Planos de vacinação
          </h2>
          <p className="text-[22px]">Cuidado em cada fase da vida.</p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6 min-[1000px]:grid-cols-6">
          {planosDeVacinacao.map(({ nome, publico, resumo, ilustracao }, i) => {
            // Em telas largas: três cartões em pé na primeira linha e dois deitados na segunda.
            const deitado = i >= 3;
            return (
              <li
                key={nome}
                className={`flex flex-col overflow-hidden rounded-[28px] bg-white ${
                  deitado ? "min-[1000px]:col-span-3 min-[1000px]:flex-row" : "min-[1000px]:col-span-2"
                }`}
              >
                <Ilustracao
                  nome={ilustracao}
                  className={`aspect-[4/3] w-full object-cover object-bottom ${
                    deitado
                      ? "min-[1000px]:aspect-auto min-[1000px]:min-h-80 min-[1000px]:w-2/5 min-[1000px]:shrink-0"
                      : ""
                  }`}
                />
                <div className={`flex flex-1 flex-col p-7 ${deitado ? "min-[1000px]:justify-center" : ""}`}>
                  <p>{publico}</p>
                  <h3 className="mt-2 mb-3.5 font-titulo text-[clamp(30px,2.8vw,36px)] leading-[1.1] font-light text-cafe">
                    {nome.replace(" 60+", "\u00a060+")}
                  </h3>
                  <p className="mb-[22px]">{resumo}</p>
                  <BotaoContorno href={whatsappUrl(`quero saber sobre o plano Cuidar ${nome}.`)} className="mt-auto">
                    <span>
                      Consultar plano<span className="sr-only"> {nome}</span>
                    </span>
                  </BotaoContorno>
                </div>
              </li>
            );
          })}
        </ul>
        <p>A enfermagem confere a caderneta e indica só o que falta. Sujeito à disponibilidade das vacinas.</p>
        <div>
          <BotaoWhatsapp pedido="gostaria de montar um plano de vacinação.">Falar com a equipe</BotaoWhatsapp>
        </div>
      </div>
    </section>
  );
}
