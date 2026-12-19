export const pedidoVacinas = "gostaria de saber sobre vacinas.";

interface Vacina {
  nome: string;
  detalhe: string;
  /** Vacina, versão ou esquema que vai além da rotina do SUS. */
  particular?: boolean;
}

const acwy: Vacina = { nome: "Meningo ACWY", detalhe: "meningites A, C, W e Y" };
const meningoB: Vacina = { nome: "Meningo B", detalhe: "meningite B", particular: true };
const hepatiteA: Vacina = { nome: "Hepatite A", detalhe: "2 doses" };
const dengue: Vacina = { nome: "Dengue", detalhe: "2 doses" };
const dtpa: Vacina = { nome: "dTpa", detalhe: "difteria, tétano e coqueluche" };
const influenza: Vacina = { nome: "Influenza (gripe)", detalhe: "todo ano" };
const zoster: Vacina = { nome: "Herpes zóster", detalhe: "2 doses", particular: true };
const pneumo20: Vacina = { nome: "Pneumo 20", detalhe: "dose única", particular: true };

export const vacinadora = {
  nome: "Thayna Gabrielle Costa da Silva",
  registro: "Enfermeira · COREN-PA 764.162",
  sobre: [
    "Enfermeira com especialização em Medicina de Família e experiência de anos na área de vacinação e imunização.",
    "Com uma atuação acolhedora, humanizada e atenciosa, dedica-se à promoção da saúde e à prevenção de doenças, oferecendo orientação individualizada e cuidado seguro em todas as fases da vida.",
    "Integra a equipe da Cuidar-se, compartilhando nosso compromisso.",
  ],
};

export const calendario: { fase: string; idade: string; vacinas: Vacina[] }[] = [
  {
    fase: "Bebês",
    idade: "2 a 18 meses",
    vacinas: [
      { nome: "Hexa acelular", detalhe: "6 proteções em 1 picada", particular: true },
      meningoB,
      { ...pneumo20, detalhe: "4 doses" },
      { nome: "Rotavírus pentavalente", detalhe: "diarreia grave", particular: true },
      acwy,
      hepatiteA,
    ],
  },
  {
    fase: "Adolescentes",
    idade: "10 a 19 anos",
    vacinas: [
      { nome: "HPV 9", detalhe: "9 tipos de HPV", particular: true },
      meningoB,
      acwy,
      dengue,
      dtpa,
      influenza,
    ],
  },
  {
    fase: "Adultos",
    idade: "20 a 49 anos",
    vacinas: [
      { nome: "HPV 9", detalhe: "até 45 anos", particular: true },
      hepatiteA,
      acwy,
      dengue,
      dtpa,
      influenza,
    ],
  },
  { fase: "Adultos 50+", idade: "50 a 59 anos", vacinas: [zoster, pneumo20, dtpa, influenza] },
  {
    fase: "Idosos",
    idade: "60 anos ou mais",
    vacinas: [
      zoster,
      { nome: "VSR", detalhe: "vírus sincicial respiratório", particular: true },
      pneumo20,
      { nome: "Influenza alta dose", detalhe: "gripe, todo ano", particular: true },
      dtpa,
    ],
  },
];

// \u00a0 é um espaço que não quebra a linha.
export const planosDeVacinacao = [
  { nome: "Do Colo aos Passos", publico: "0 a 18 meses · Complementar", resumo: "10 doses em 7 visitas", ilustracao: "plano-colo-aos-passos" },
  { nome: "Asas", publico: "10 a 19 anos", resumo: "9 doses em 4 visitas", ilustracao: "plano-asas" },
  { nome: "Vitalidade 50+", publico: "50 a 59 anos", resumo: "4 doses em 2 visitas", ilustracao: "plano-vitalidade" },
  { nome: "Compasso", publico: "Para quem tem doença do\u00a0coração", resumo: "Influenza, covid-19 e\u00a0Pneumo\u00a020", ilustracao: "plano-compasso" },
  { nome: "Longevidade 60+", publico: "60 anos ou mais", resumo: "6 doses em 2 visitas", ilustracao: "plano-longevidade" },
];

export const formas = [
  { nome: "Completo", texto: "Todas as vacinas do plano aplicadas na clínica.", ilustracao: "vacinar-completo", cor: "bg-[#889379]" },
  { nome: "Complementar", texto: "Complementares ao básico.", ilustracao: "vacinar-complementar", cor: "bg-salvia" },
  { nome: "Avulsas", texto: "Só as vacinas que você escolher, dose a dose.", ilustracao: "vacinar-avulsas", cor: "bg-bronze" },
];

export const locais = [
  {
    nome: "Em casa",
    texto: "A equipe vacina você e sua família no seu domicílio.",
    pedido: "gostaria de saber sobre vacina domiciliar.",
    ilustracao: "vacinar-em-casa",
    cor: "bg-trigo",
  },
  {
    nome: "Na empresa",
    texto: "Vacinação para a equipe da sua empresa.",
    pedido: "gostaria de saber sobre vacina empresarial.",
    ilustracao: "vacinar-na-empresa",
    cor: "bg-areia-escura",
  },
];
