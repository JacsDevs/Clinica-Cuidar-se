import { BotaoWhatsapp } from "@/components/Botao";
import { IconeCoracao } from "@/components/icones";
import { calendario } from "@/content/vacinas";

export default function Calendario() {
  return (
    <section id="vacinas" className="conteudo flex flex-col gap-11 py-[88px]">
      <div className="flex flex-col gap-[22px]">
        <h2 className="titulo-secao text-cafe">Conheça as vacinas mais importantes do serviço privado</h2>
        <p className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5 text-[19px]">
          <span className="inline-flex min-h-10 items-center gap-2.5 rounded-full bg-cafe px-[18px] py-1.5 font-bold text-white">
            <IconeCoracao className="size-5 text-salvia" />
            Destaques da rede particular
          </span>
          <span>Vacinas, versões ou esquemas que vão além da rotina básica.</span>
        </p>
      </div>

      {calendario.map(({ fase, idade, vacinas }) => (
        <div key={fase} className="flex flex-wrap gap-x-10 gap-y-5 border-t border-[#cdbda9] pt-7">
          <div className="flex-[1_1_220px]">
            <h3 className="font-titulo text-[38px] leading-[1.1] font-light text-cafe">{fase}</h3>
            <p className="mt-1.5 font-mono">{idade}</p>
          </div>
          <ul className="grid flex-[3.4_1_min(100%,560px)] grid-cols-[repeat(auto-fill,minmax(min(46%,230px),1fr))] gap-3">
            {vacinas.map(({ nome, detalhe, particular }) => (
              <li
                key={nome}
                className={`rounded-2xl px-4 py-3.5 ${particular ? "bg-cafe text-white" : "bg-[#f6f1ea]"}`}
              >
                {particular && (
                  <span role="img" aria-label="Destaque da rede particular:" className="float-right ml-1.5 block h-[22px] pt-1">
                    <IconeCoracao className="size-5 text-salvia" />
                  </span>
                )}
                <strong className="block text-[20px] leading-[1.35]">{nome}</strong>
                <span className="block text-[16px]">{detalhe}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <BotaoWhatsapp pedido="gostaria de saber quais vacinas são indicadas para a minha idade.">
          Falar com a equipe
        </BotaoWhatsapp>
        <p className="flex-[1_1_300px] text-[16px]">
          Segundo o Calendário Nacional de Vacinação de outubro de 2026. Grupos especiais podem ter outras vacinas no
          SUS.
        </p>
      </div>
    </section>
  );
}
