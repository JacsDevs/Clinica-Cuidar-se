import {
  resumir,
  triagemCom,
  valor,
  type Campo,
  type Respostas,
  type Roteiro,
  type Tela,
} from "@/lib/pre-atendimento";
import { calcularIdade } from "@/lib/validacao";

// Quem vai tomar a vacina: a própria pessoa, uma criança ou adolescente, ou outro adulto.
const EU = "Eu";
const CRIANCA = "Uma criança ou adolescente";
const OUTRO_ADULTO = "Outro adulto";

const idade = (r: Respostas) => calcularIdade(valor(r, "nasc"));

/** Escolhe o texto conforme quem vai tomar a vacina. */
function conforme(r: Respostas, eu: string, crianca: string, outro: string) {
  const quem = valor(r, "quem");
  return quem === EU ? eu : quem === CRIANCA ? crianca : outro;
}

interface Pergunta {
  /** Mesma numeração do checklist de triagem em papel da clínica. */
  numero: number;
  resumo: string;
  texto: (sujeito: string, r: Respostas) => string;
  /** Quando a pergunta aparece. Sem isto, aparece sempre. */
  seAplica?: (r: Respostas) => boolean;
}

const perguntas: Pergunta[] = [
  { numero: 1, resumo: "Doente hoje", texto: (s) => `${s} está doente hoje?` },
  {
    numero: 2,
    resumo: "Alergia",
    texto: (s) => `${s} tem alergia a medicamentos, alimentos, algum componente da vacina ou látex?`,
  },
  {
    numero: 3,
    resumo: "Reação grave a vacina",
    texto: (s) => `${s} já teve alguma reação grave a alguma vacina no passado?`,
  },
  {
    numero: 4,
    resumo: "Problema de saúde de longa duração ou uso de aspirina",
    texto: (s) =>
      `${s} tem algum problema de saúde de longa duração, de coração, pulmão (incluindo asma), rim, fígado, sistema nervoso, ou doença metabólica (por exemplo, diabetes), doença sanguínea, ausência de baço, implante coclear ou vazamento de líquido espinhal? Está tomando aspirina regularmente ou medicação com salicilato?`,
  },
  {
    numero: 5,
    resumo: "Chiado ou asma nos últimos 12 meses",
    seAplica: (r) => {
      const anos = idade(r);
      return anos !== null && anos >= 2 && anos <= 4;
    },
    texto: () =>
      "Algum profissional de saúde lhe informou que a criança teve chiado no peito ou asma nos últimos 12 meses?",
  },
  {
    numero: 6,
    resumo: "Intussuscepção no intestino",
    seAplica: (r) => {
      const anos = idade(r);
      return anos !== null && anos < 2;
    },
    texto: () => "Já lhe disseram que a criança tinha intussuscepção no intestino?",
  },
  {
    numero: 7,
    resumo: "Convulsão ou problema neurológico",
    texto: (s) =>
      `${s}, um irmão ou um dos pais já teve uma convulsão? ${s} teve um problema cerebral ou outro problema no sistema nervoso?`,
  },
  {
    numero: 8,
    resumo: "Miocardite, pericardite ou MIS-C",
    texto: (s) =>
      `${s} já teve diagnóstico de algum problema cardíaco (miocardite ou pericardite) ou teve Síndrome Inflamatória Multissistêmica (MIS-C) após uma infecção pelo vírus que causa a COVID-19?`,
  },
  {
    numero: 9,
    resumo: "Problema no sistema imunológico",
    texto: (s) => `${s} tem algum problema no sistema imunológico, como câncer, leucemia, HIV/AIDS?`,
  },
  {
    numero: 10,
    resumo: "Remédio que afeta a imunidade ou radioterapia",
    texto: (s) =>
      `Nos últimos 6 meses, ${s.toLowerCase()} tomou medicamentos que afetam o sistema imunológico, como corticoide ou medicamentos anticâncer; medicamentos para tratar artrite reumatoide, doença de Crohn ou psoríase; ou fez radioterapia?`,
  },
  {
    numero: 11,
    resumo: "Imunidade de pais ou irmãos",
    texto: (_, r) =>
      `${conforme(r, "Seus pais ou irmãos", "Os pais ou irmãos da criança", "Os pais ou irmãos da pessoa")} têm algum problema no sistema imunológico?`,
  },
  {
    numero: 12,
    resumo: "Imunoglobulina, sangue ou antiviral no último ano",
    texto: (s) =>
      `No último ano, ${s.toLowerCase()} recebeu imunoglobulina (gama), sangue/derivados sanguíneos ou medicamento antiviral?`,
  },
  {
    numero: 13,
    resumo: "Gravidez",
    seAplica: (r) => valor(r, "sexo") === "Feminino" && (idade(r) ?? 0) >= 10,
    texto: (_, r) => `${conforme(r, "Você", "A adolescente", "A pessoa")} está grávida?`,
  },
  {
    numero: 14,
    resumo: "Vacinas nas últimas 4 semanas",
    texto: (s) => `${s} recebeu vacinas nas últimas 4 semanas?`,
  },
  {
    numero: 15,
    resumo: "Tontura ou desmaio com injeção",
    texto: (s) => `${s} já teve tonturas ou desmaios antes, durante ou depois de injeção?`,
  },
  {
    numero: 16,
    resumo: "Ansiedade para tomar a vacina",
    texto: (_, r) =>
      conforme(
        r,
        "Você está com ansiedade para tomar a vacina?",
        "A criança está ansiosa para tomar a vacina?",
        "A pessoa está ansiosa para tomar a vacina?"
      ),
  },
];

function triagem(r: Respostas, ...numeros: number[]): Campo[] {
  const sujeito = conforme(r, "Você", "A criança", "A pessoa");
  return perguntas
    .filter((p) => numeros.includes(p.numero) && (p.seAplica?.(r) ?? true))
    .map((p) => ({
      chave: `p${p.numero}`,
      tipo: "uma",
      triagem: p.numero,
      separado: true,
      rotulo: `${p.numero}. ${p.texto(sujeito, r)}`,
      opcoes: ["Sim", "Não", "Não sei"],
      resumo: p.resumo,
      obrigatorio: true,
    }));
}

const DETALHES = ["detalhes1", "detalhes2", "detalhes3"] as const;

const detalhes = (chave: (typeof DETALHES)[number]): Campo => ({
  chave,
  tipo: "area",
  rotulo: 'Se respondeu "sim" ou "não sei", conte um pouco',
  exemplo: "Ex.: qual alergia, qual remédio, quando aconteceu",
  resumo: "Detalhes",
});

/** Telas de cadastro, que vêm antes das telas de triagem. */
const TELAS_DE_CADASTRO = 3;

function telas(r: Respostas): Tela[] {
  const quem = valor(r, "quem");
  const crianca = quem === CRIANCA;
  const naDuvida = 'Se tiver dúvida, marque "Não sei". A equipe explica no dia.';
  return [
    {
      titulo: "Quem vai tomar a vacina?",
      campos: [
        { chave: "quem", tipo: "uma", rotulo: "A vacina é para", opcoes: [EU, CRIANCA, OUTRO_ADULTO], resumo: "Vacina para", obrigatorio: true },
        { chave: "vacina", tipo: "texto", rotulo: "Qual vacina?", exemplo: "Se já souber", resumo: "Vacina procurada" },
      ],
    },
    {
      titulo: conforme(
        r,
        "Vamos fazer seu cadastro",
        "Cadastro da criança ou adolescente",
        "Cadastro de quem vai tomar a vacina"
      ),
      apoio: "Assim, no dia, a chegada fica mais tranquila.",
      campos: [
        { chave: "nome", tipo: "texto", rotulo: "Nome completo", formato: "nome", autoComplete: "name", resumo: "Nome completo", obrigatorio: true },
        { chave: "nasc", tipo: "texto", rotulo: "Data de nascimento", formato: "data", exemplo: "dd/mm/aaaa", resumo: "Nascimento", obrigatorio: true },
        { chave: "cpf", tipo: "texto", rotulo: crianca ? "CPF da criança ou adolescente" : "CPF", formato: "cpf", exemplo: "000.000.000-00", resumo: "CPF", obrigatorio: !crianca },
        { chave: "sexo", tipo: "uma", rotulo: "Sexo", opcoes: ["Feminino", "Masculino"], resumo: "Sexo", obrigatorio: true },
      ],
    },
    {
      titulo: "Contato e endereço",
      campos: [
        {
          chave: "fone",
          tipo: "texto",
          rotulo: conforme(r, "Celular com DDD", "Celular do responsável, com DDD", "Celular para contato, com DDD"),
          formato: "celular",
          exemplo: "(91) 90000-0000",
          autoComplete: "tel-national",
          resumo: "Celular",
          obrigatorio: true,
        },
        ...(quem === EU
          ? []
          : [
              {
                chave: "resp",
                tipo: "texto" as const,
                rotulo: crianca ? "Nome do responsável e parentesco" : "Seu nome e parentesco",
                resumo: "Quem preencheu",
                obrigatorio: true,
              },
            ]),
        { chave: "rua", tipo: "texto", rotulo: "Rua, número e complemento", autoComplete: "street-address", resumo: "Endereço", obrigatorio: true },
        { chave: "bairro", tipo: "texto", rotulo: "Bairro ou comunidade", resumo: "Bairro", obrigatorio: true },
        { chave: "cidade", tipo: "texto", rotulo: "Cidade e estado", exemplo: "Ex.: Bragança, PA", resumo: "Cidade", obrigatorio: true },
        { chave: "email", tipo: "texto", rotulo: "E-mail", formato: "email", autoComplete: "email", resumo: "E-mail" },
      ],
    },
    {
      titulo: "Hoje e nas outras vacinas",
      apoio: `${conforme(
        r,
        'Responder "sim" não significa que você não possa se vacinar.',
        'Responder "sim" não significa que a criança não possa ser vacinada.',
        'Responder "sim" não significa que a pessoa não possa ser vacinada.'
      )} Só vamos conversar mais sobre isso no dia.`,
      campos: [...triagem(r, 1, 2, 3, 14, 15, 16), detalhes("detalhes1")],
    },
    {
      titulo: "Saúde em geral",
      apoio: naDuvida,
      campos: [...triagem(r, 4, 5, 6, 7, 8), detalhes("detalhes2")],
    },
    {
      titulo: "Imunidade e tratamentos",
      apoio: naDuvida,
      campos: [
        ...triagem(r, 9, 10, 11, 12, 13),
        detalhes("detalhes3"),
        {
          chave: "carteira",
          tipo: "uma",
          separado: true,
          rotulo: `${conforme(r, "Você tem", "A criança tem", "A pessoa tem")} carteira de vacinação?`,
          opcoes: ["Sim", "Não"],
          resumo: "Tem carteira de vacinação",
          obrigatorio: true,
        },
      ],
    },
  ];
}

function validar(campo: Campo, r: Respostas): string {
  if (campo.chave !== "nasc") return "";
  const quem = valor(r, "quem");
  const menor = (idade(r) ?? 0) < 18;
  if (quem === EU && menor)
    return `Para menores de 18 anos, um responsável precisa preencher. Volte e escolha "${CRIANCA}".`;
  if (quem === OUTRO_ADULTO && menor) return `Para menores de 18 anos, volte e escolha "${CRIANCA}".`;
  if (quem === CRIANCA && !menor)
    return `Essa pessoa já tem 18 anos. Volte e escolha "${EU}" ou "${OUTRO_ADULTO}".`;
  return "";
}

function mensagem(r: Respostas): string {
  const todas = telas(r);
  const cadastro = resumir(todas, r)
    .filter((item) => item.tela < TELAS_DE_CADASTRO)
    .map((item) => `*${item.rotulo}:* ${item.valor === EU ? "A própria pessoa" : item.valor}`);

  const respondidas = todas
    .flatMap((t) => t.campos)
    .filter((c) => c.triagem)
    .sort((a, b) => a.triagem! - b.triagem!);
  const sim = triagemCom(respondidas, r, "Sim");
  const naoSei = triagemCom(respondidas, r, "Não sei");
  const nao = respondidas.filter((c) => valor(r, c.chave) === "Não").map((c) => c.triagem);
  const foraDoPerfil = perguntas.filter((p) => p.seAplica && !p.seAplica(r)).map((p) => p.numero);
  const relatos = DETALHES.map((chave) => valor(r, chave)).filter(Boolean);

  const blocos = [
    ["*Pré-atendimento de vacina Cuidar-se*"],
    cadastro,
    sim.length ? ["*Respondeu SIM*", ...sim] : ["*Nenhuma resposta SIM*"],
    naoSei.length ? ["*Respondeu NÃO SEI*", ...naoSei] : [],
    [
      ...(nao.length ? [`*Respondeu NÃO às perguntas:* ${nao.join(", ")}`] : []),
      ...(foraDoPerfil.length ? [`*Não se aplicam por idade ou sexo:* ${foraDoPerfil.join(", ")}`] : []),
    ],
    relatos.length ? [`*Detalhes:* ${relatos.join("\n")}`] : [],
    [`*Tem carteira de vacinação:* ${valor(r, "carteira")}`],
  ];
  return blocos
    .filter((bloco) => bloco.length)
    .map((bloco) => bloco.join("\n"))
    .join("\n\n");
}

function lembreteDaCarteira(r: Respostas): string {
  if (valor(r, "carteira") !== "Não") return "Não esqueça de trazer a carteira de vacinação.";
  return (idade(r) ?? 0) >= 18
    ? "Sem problemas: temos cartão disponível na clínica."
    : "Procure a carteira até o dia da vacina. Se não encontrar, avise a equipe pelo WhatsApp.";
}

export const roteiroVacina: Roteiro = {
  ilustracao: "pre-atendimento-vacina",
  inicio: {
    titulo: "Antes da vacina, conte como está a saúde.",
    texto:
      "Vale para você, para seu filho ou para alguém da família. Suas respostas ajudam a equipe a saber quais vacinas podem ser aplicadas.",
    duracao: "Leva cerca de 5 minutos. Precisamos dos dados para o cadastro e a vacina.",
    lembrete:
      "não esqueça a carteira de vacinação no dia. Se for adulto e não tiver, sem problemas: temos cartão disponível.",
  },
  telas,
  respondePorSi: (r) => valor(r, "quem") === EU,
  validar,
  mensagem,
  revisao: "Confira as respostas. Ao enviar, o WhatsApp da clínica abre com tudo escrito, e você só toca em enviar.",
  lembreteFinal: (r) =>
    `${lembreteDaCarteira(r)} A equipe confere as respostas com você antes de aplicar qualquer vacina.`,
  aceite: (r) =>
    `${conforme(
      r,
      "Concordo",
      "Sou responsável por esta criança ou adolescente e concordo",
      "Tenho autorização desta pessoa e concordo"
    )} que a Cuidar-se use estas respostas, inclusive as de saúde, para fazer o cadastro e preparar a vacinação.`,
  creditos: "Perguntas adaptadas de Immunize.org.",
};
