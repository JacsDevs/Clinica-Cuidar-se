import Botao, { BotaoWhatsapp } from "@/components/Botao";
import Carrossel from "@/components/Carrossel";
import { IconeLocal } from "@/components/icones";
import { destaques } from "@/content/home";

export default function Destaques() {
  return (
    <Carrossel
      rotulo="A clínica"
      intervalo={6000}
      noTopo
      className="h-[640px]"
      classeConteudo="bottom-[244px] sm:bottom-[176px]"
      slides={destaques.map(({ foto, alt, posicao, frase, tamanho }, i) => {
        // Só a primeira frase é o título da página.
        const Frase = i === 0 ? "h1" : "p";
        return {
          foto,
          alt,
          posicao,
          conteudo: (
            <>
              <p className="mb-3.5 flex items-center gap-2 text-[17px] leading-[1.3] text-white [text-shadow:0_0_10px_rgb(46_26_11/.75)]">
                <IconeLocal className="size-[17px]" />
                Bragança, PA
              </p>
              <Frase
                className="max-w-[900px] font-titulo leading-[1.12] font-light text-balance text-white"
                style={{ fontSize: tamanho }}
              >
                {frase}
              </Frase>
            </>
          ),
        };
      })}
      acoes={
        <>
          <BotaoWhatsapp>Agendar consulta</BotaoWhatsapp>
          <Botao href="/check-up">Conheça nossos check-ups</Botao>
        </>
      }
    />
  );
}
