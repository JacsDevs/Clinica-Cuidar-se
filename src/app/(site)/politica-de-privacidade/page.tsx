import JsonLd from "@/components/JsonLd";
import LinkEmail from "@/components/LinkEmail";
import PaginaDeTexto from "@/components/PaginaDeTexto";
import { clinica } from "@/content/clinica";
import { metadadosDaPagina, trilhaJsonLd } from "@/lib/seo";

export const metadata = metadadosDaPagina({
  titulo: "Política de Privacidade | Cuidar-se",
  descricao:
    "Como a Cuidar-se, clínica médica e de vacinação em Bragança, Pará, trata os seus dados pessoais, conforme a LGPD.",
  caminho: "/politica-de-privacidade",
});

export default function PoliticaDePrivacidade() {
  return (
    <>
      <JsonLd dados={trilhaJsonLd("Política de Privacidade", "/politica-de-privacidade")} />
      <PaginaDeTexto
        titulo="Política de Privacidade"
        introducao={`Esta política explica como a Cuidar-se, Clínica Médica e Vacinação, CNPJ ${clinica.cnpj}, trata os seus dados pessoais, conforme a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).`}
        atualizacao="Atualizada em dezembro de 2026."
        secoes={[
          {
            titulo: "Dados que tratamos",
            conteudo: (
              <>
                <p>
                  Recebemos seus dados quando você fala com a clínica por WhatsApp, e-mail, Instagram ou pessoalmente:
                  nome, telefone e o que você nos contar.
                </p>
                <p>
                  Antes de uma consulta ou vacina, podemos enviar o link de uma ficha para você preencher. Ela pede
                  nome, data de nascimento, CPF, sexo, contato, endereço e informações de saúde. Se a resposta for sobre
                  outra pessoa, pede também o nome e o parentesco de quem preenche. No caso de crianças e adolescentes,
                  quem preenche é o responsável.
                </p>
                <p>
                  O site não guarda as respostas da ficha. Elas viram uma mensagem no seu WhatsApp e só chegam à
                  clínica se você tocar em enviar.
                </p>
                <p>
                  No atendimento, registramos também dados de saúde, como histórico, exames e vacinas. Eles são dados
                  sensíveis e estão protegidos pelo sigilo profissional.
                </p>
              </>
            ),
          },
          {
            titulo: "Para que usamos",
            conteudo: (
              <p>
                Para responder você, fazer o seu cadastro, agendar consultas, exames e vacinas, preparar e prestar o
                atendimento de saúde e cumprir obrigações legais.
              </p>
            ),
          },
          {
            titulo: "Com quem compartilhamos",
            conteudo: (
              <>
                <p>
                  Somente com quem é necessário para o seu atendimento, como laboratórios e serviços de apoio, ou quando
                  a lei exige, como no registro de vacinas aplicadas.
                </p>
                <p>
                  WhatsApp, Instagram, e-mail e Google Maps são serviços de outras empresas e seguem as políticas de
                  privacidade delas. Se preferir, deixe os detalhes de saúde para a consulta.
                </p>
              </>
            ),
          },
          {
            titulo: "Por quanto tempo guardamos",
            conteudo: (
              <p>
                O prontuário é guardado por pelo menos 20 anos a partir do último registro, como prevê a Lei nº
                13.787/2018. Os demais dados ficam pelo tempo necessário para as finalidades acima.
              </p>
            ),
          },
          {
            titulo: "Navegação no site",
            conteudo: (
              <>
                <p>
                  A Vercel, que hospeda o site, pode registrar dados técnicos, como endereço IP e tipo de navegador, para
                  que as páginas funcionem.
                </p>
                <p>
                  Ela também conta as visitas, sem usar cookies, para sabermos quais páginas são mais vistas. Esses
                  números não identificam você.
                </p>
              </>
            ),
          },
          {
            titulo: "Seus direitos",
            conteudo: (
              <p>
                Você pode pedir a confirmação do uso dos seus dados, o acesso a eles, a correção, informações sobre
                compartilhamento e, quando a lei permitir, a exclusão. Também pode procurar a Autoridade Nacional de
                Proteção de Dados (ANPD).
              </p>
            ),
          },
          {
            titulo: "Fale conosco sobre privacidade",
            conteudo: (
              <p>
                Escreva para <LinkEmail />.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
