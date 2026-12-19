import Image from "next/image";
import Botao from "@/components/Botao";
import MapaRuas from "@/components/MapaRuas";
import { clinica } from "@/content/clinica";
import fachada from "../../../public/images/fotos/fachada.jpg";

export default function Localizacao() {
  const { endereco } = clinica;
  return (
    <section id="localizacao" className="bg-areia">
      <div className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-center gap-8 py-[72px]">
        <div className="flex flex-col items-start gap-4">
          <h2 className="titulo-secao text-cafe">Onde estamos</h2>
          <p className="text-[22px] leading-[1.4]">Bragança, no nordeste do Pará.</p>
          <p className="text-[19px]">
            <strong>{endereco.rua}</strong>
            <br />
            {endereco.bairro}, próximo ao CAPS Infantil
          </p>
          <div className="mt-2">
            <Botao href={clinica.mapaUrl}>Como chegar</Botao>
          </div>
        </div>
        <Image
          src={fachada}
          alt="Fachada verde da Cuidar-se, com o número 62 ao lado da porta"
          sizes="(max-width: 680px) 100vw, (max-width: 1011px) 50vw, 390px"
          className="h-[390px] w-full rounded-[28px] object-cover"
        />
        <MapaRuas />
      </div>
    </section>
  );
}
