import type { Passo } from "@/components/Passos";

export const pedidoCuidarse180 = "quero iniciar meu acompanhamento no Cuidar-se 180.";

export const passosPlano: Passo[] = [
  {
    titulo: "Adesão",
    texto: "Fale com a equipe pelo WhatsApp, conheça as condições de pagamento e adquira o plano.",
    ilustracao: "adesao-whatsapp",
  },
  {
    titulo: "Agendamento",
    texto: "Com a adesão confirmada, organizamos suas consultas e avaliações.",
    ilustracao: "agenda",
  },
  {
    titulo: "Avaliação inicial",
    texto: "Na consulta médica, conhecemos seu histórico e definimos o seu plano terapêutico.",
    ilustracao: "consulta",
  },
  {
    titulo: "Nutrição",
    texto: "Orientação alimentar para a sua rotina, suas necessidades e seus objetivos.",
    ilustracao: "nutricao",
  },
  {
    titulo: "Evolução",
    texto: "Por seis meses, acompanhamos composição corporal, adesão e evolução clínica.",
    ilustracao: "bioimpedancia",
  },
];

export const incluidos: { quantidade: number; nome: string; detalhe?: string }[] = [
  { quantidade: 6, nome: "meses de acompanhamento" },
  { quantidade: 3, nome: "consultas médicas" },
  { quantidade: 2, nome: "consultas nutricionais" },
  { quantidade: 6, nome: "avaliações de bioimpedância", detalhe: "Uma por mês" },
  { quantidade: 6, nome: "acompanhamentos pelo WhatsApp", detalhe: "Um por mês" },
];

export const perguntas = [
  {
    pergunta: "O plano inclui exames e medicamentos?",
    resposta:
      "Não. Exames laboratoriais, exames complementares e medicamentos não estão incluídos no valor do programa. A necessidade de cada um será avaliada na consulta médica, de acordo com as condições clínicas de cada paciente.",
  },
  {
    pergunta: "A bioimpedância está incluída?",
    resposta: "Sim. São seis avaliações de bioimpedância, uma por mês.",
  },
  {
    pergunta: "A clínica aplica injetáveis para emagrecer?",
    resposta:
      "Não. A Clínica Cuidar-se não comercializa nem realiza aplicações de medicamentos injetáveis para emagrecimento.",
  },
  {
    pergunta: "Como são marcadas as consultas?",
    resposta: "Depois da confirmação da adesão, nossa equipe organiza o agendamento das consultas e avaliações.",
  },
];
