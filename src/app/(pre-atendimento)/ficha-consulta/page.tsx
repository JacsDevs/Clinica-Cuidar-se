import type { Metadata } from "next";
import FormularioConsulta from "@/components/pre-atendimento/FormularioConsulta";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata: Metadata = {
  ...metadadosDaPagina({
    titulo: "Antes da sua consulta | Cuidar-se",
    descricao: "Responda algumas perguntas antes da consulta na Cuidar-se e envie pelo WhatsApp da clínica.",
    caminho: "/ficha-consulta",
  }),
  robots: { index: false, follow: false },
};

export default function FichaConsulta() {
  return <FormularioConsulta />;
}
