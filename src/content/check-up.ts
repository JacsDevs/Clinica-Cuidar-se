import type { Passo } from "@/components/Passos";

export const passosCheckUp: Passo[] = [
  { titulo: "Consulta", texto: "Conversa sobre sua história, seus hábitos e seus riscos.", ilustracao: "consulta" },
  { titulo: "Realização dos exames", texto: "Laboratório, MAPA 24 horas e ECG.", ilustracao: "realizacao-exames" },
  { titulo: "Análise dos resultados", texto: "A médica lê seus exames junto com a sua história.", ilustracao: "analise-resultados" },
  { titulo: "Retorno em até 30 dias", texto: "Você recebe a orientação feita para você.", ilustracao: "agenda" },
];

const examesEssencial = [
  "Hemograma completo",
  "Creatinina",
  "Colesterol total",
  "Glicemia de jejum",
  "HDL-colesterol",
  "Hemoglobina glicada",
  "LDL-colesterol",
  "Urina tipo 1 (EAS)",
  "Triglicerídeos",
  "Parasitológico de fezes",
  "Lipoproteína(a)",
  "Apolipoproteína B",
];

const examesCardiometabolico = [
  ...examesEssencial,
  "Ácido úrico",
  "Potássio",
  "Sódio",
  "Relação albumina/creatinina urinária",
  "Sangue oculto nas fezes",
  "TSH",
  "T4 livre",
  "Insulina basal",
];

export interface Modalidade {
  nome: string;
  indicacao: string;
  inclui: string[];
  exames: string[];
  avaliado: string[];
  observacao?: string;
  parcelas: number;
  /** Valor total, em reais. A parcela é calculada a partir dele. */
  valor: number;
  destaque: boolean;
}

export const modalidades: Modalidade[] = [
  {
    nome: "Check-up Cardiovascular Essencial",
    indicacao:
      "adultos que querem avaliar o coração, principalmente com histórico familiar de infarto, AVC, hipertensão, diabetes ou colesterol alto.",
    inclui: [
      "Consulta médica",
      `${examesEssencial.length} exames laboratoriais`,
      "MAPA 24 horas",
      "ECG de 12 derivações",
    ],
    exames: examesEssencial,
    avaliado: [
      "Estratificação do risco cardiovascular",
      "Pressão, glicemia, colesterol e peso",
      "Alimentação, atividade física, sono, cigarro e álcool",
      "Plano individual para prevenir infarto e AVC",
    ],
    parcelas: 3,
    valor: 900,
    destaque: false,
  },
  {
    nome: "Check-up Cardiometabólico",
    indicacao:
      "sobrepeso, obesidade, gordura abdominal, glicose ou colesterol alterados. Também é a avaliação inicial para tratar a obesidade com acompanhamento médico.",
    inclui: [
      "Consulta médica",
      `${examesCardiometabolico.length} exames laboratoriais`,
      "MAPA 24 horas",
      "ECG",
      "Bioimpedância",
    ],
    exames: examesCardiometabolico,
    avaliado: [
      "Massa muscular, gordura e cintura",
      "Rastreamento de apneia do sono",
      "Metas individuais para o controle do peso",
      "Plano de prevenção e tratamento da obesidade",
    ],
    observacao: "Polissonografia disponível à parte, quando indicada.",
    parcelas: 3,
    valor: 1350,
    destaque: true,
  },
];
