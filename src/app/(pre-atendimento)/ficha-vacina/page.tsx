import type { Metadata } from "next";
import FormularioVacina from "@/components/pre-atendimento/FormularioVacina";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata: Metadata = {
  ...metadadosDaPagina({
    titulo: "Antes da vacina | Cuidar-se",
    descricao: "Faça o cadastro e responda à triagem antes da vacina na Cuidar-se. As respostas seguem pelo WhatsApp da clínica.",
    caminho: "/ficha-vacina",
  }),
  robots: { index: false, follow: false },
};

export default function FichaVacina() {
  return <FormularioVacina />;
}
