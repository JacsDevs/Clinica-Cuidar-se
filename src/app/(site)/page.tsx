import JsonLd from "@/components/JsonLd";
import Destaques from "@/components/home/Destaques";
import Localizacao from "@/components/home/Localizacao";
import Servicos from "@/components/home/Servicos";
import { clinicaJsonLd, metadadosDaPagina, siteJsonLd } from "@/lib/seo";

export const metadata = metadadosDaPagina({
  titulo: "Cuidar-se | Clínica Médica e Vacinação em Bragança, PA",
  descricao:
    "Clínica médica em Bragança, Pará: consultas, check-up cardiológico, exames, acompanhamento para perda de peso e vacinas do bebê ao idoso. Agende pelo WhatsApp.",
  caminho: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd dados={clinicaJsonLd} />
      <JsonLd dados={siteJsonLd} />
      <Destaques />
      <Servicos />
      <Localizacao />
    </>
  );
}
