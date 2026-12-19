export interface Exame {
  nome: string;
  area: string;
  ilustracao: string;
  /** Nome na mensagem do WhatsApp, quando difere do título do cartão. */
  nomeCompleto?: string;
}

export const exames: Exame[] = [
  { nome: "Eletrocardiograma", area: "coração", ilustracao: "eletrocardiograma" },
  { nome: "MAPA 24h", area: "pressão arterial", ilustracao: "mapa-24h" },
  { nome: "Holter 24h", area: "ritmo do coração", ilustracao: "holter-24h" },
  { nome: "Polissonografia", area: "sono", ilustracao: "polissonografia" },
  { nome: "Espirometria", area: "pulmão", ilustracao: "espirometria" },
  { nome: "Bioimpedância", area: "composição corporal", ilustracao: "bioimpedancia" },
  {
    nome: "Laboratoriais",
    area: "sangue, urina e fezes",
    ilustracao: "tubos-laboratorio",
    nomeCompleto: "Exames laboratoriais",
  },
  { nome: "Preventivo", area: "Papanicolau", ilustracao: "preventivo" },
];
