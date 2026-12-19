import JsonLd from "@/components/JsonLd";
import LinkEmail from "@/components/LinkEmail";
import PaginaDeTexto from "@/components/PaginaDeTexto";
import { clinica } from "@/content/clinica";
import { metadadosDaPagina, trilhaJsonLd } from "@/lib/seo";

export const metadata = metadadosDaPagina({
  titulo: "Termos de Uso | Cuidar-se",
  descricao:
    "Regras de uso do site da Cuidar-se, clínica médica e de vacinação em Bragança, Pará: conteúdo, agendamentos, valores e urgências.",
  caminho: "/termos-de-uso",
});

export default function TermosDeUso() {
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Termos de Uso", "/termos-de-uso")} />
      <PaginaDeTexto
        titulo="Termos de Uso"
        introducao={`Ao usar o site da Cuidar-se, Clínica Médica e Vacinação, CNPJ ${clinica.cnpj}, você concorda com estes termos.`}
        atualizacao="Atualizados em dezembro de 2026."
        secoes={[
          {
            titulo: "Informação, não consulta",
            conteudo: (
              <p>
                O conteúdo do site é informativo. Ele não substitui consulta, diagnóstico nem tratamento. Não comece,
                mude ou interrompa um tratamento com base apenas no que leu aqui.
              </p>
            ),
          },
          {
            titulo: "Urgências",
            conteudo: (
              <p>
                O site e o WhatsApp da clínica não atendem urgências. Em uma emergência, procure o serviço de urgência
                mais próximo.
              </p>
            ),
          },
          {
            titulo: "Agendamentos",
            conteudo: <p>O agendamento só vale depois da confirmação da nossa equipe.</p>,
          },
          {
            titulo: "Valores, exames e vacinas",
            conteudo: (
              <p>
                Valores, planos, horários e disponibilidade de vacinas podem mudar. Confirme com a equipe antes de vir.
                A indicação de exames e vacinas depende da avaliação de um profissional.
              </p>
            ),
          },
          {
            titulo: "Uso do conteúdo",
            conteudo: (
              <p>
                Textos, imagens, ilustrações e a marca Cuidar-se não podem ser copiados para uso comercial sem
                autorização.
              </p>
            ),
          },
          {
            titulo: "Links para outros sites",
            conteudo: (
              <p>
                O site tem links para serviços de outras empresas, como WhatsApp, Instagram e Google Maps. Cada um tem
                seus próprios termos.
              </p>
            ),
          },
          {
            titulo: "Mudanças e contato",
            conteudo: (
              <p>
                Estes termos podem ser atualizados, e a data no início da página mostra a última versão. Dúvidas?
                Escreva para <LinkEmail />.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
