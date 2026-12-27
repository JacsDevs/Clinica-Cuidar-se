import { resumir, valor, type Respostas, type Roteiro, type Tela } from "@/lib/pre-atendimento";

const FAMILIA = "Para alguém da família";
const ehFamilia = (r: Respostas) => valor(r, "quem") === FAMILIA;

/** Telas de cadastro, que vêm antes das perguntas sobre a consulta. */
const TELAS_DE_CADASTRO = 3;

function telas(r: Respostas): Tela[] {
  const familia = ehFamilia(r);
  const f = (paraMim: string, paraFamilia: string) => (familia ? paraFamilia : paraMim);
  return [
    {
      titulo: "Para quem é a consulta?",
      campos: [
        { chave: "quem", tipo: "uma", rotulo: "A consulta é", opcoes: ["Para mim", FAMILIA], resumo: "Consulta", obrigatorio: true },
      ],
    },
    {
      titulo: f("Vamos fazer seu cadastro", "Cadastro de quem vai consultar"),
      apoio: "Assim, no dia, a chegada fica mais tranquila.",
      campos: [
        { chave: "nome", tipo: "texto", rotulo: "Nome completo", formato: "nome", autoComplete: "name", resumo: "Nome completo", obrigatorio: true },
        { chave: "nasc", tipo: "texto", rotulo: "Data de nascimento", formato: "data", exemplo: "dd/mm/aaaa", resumo: "Nascimento", obrigatorio: true },
        { chave: "cpf", tipo: "texto", rotulo: "CPF", formato: "cpf", exemplo: "000.000.000-00", resumo: "CPF", obrigatorio: true },
        { chave: "sexo", tipo: "uma", rotulo: "Sexo", opcoes: ["Feminino", "Masculino"], resumo: "Sexo", obrigatorio: true },
      ],
    },
    {
      titulo: "Contato e endereço",
      campos: [
        { chave: "fone", tipo: "texto", rotulo: f("Celular com DDD", "Celular para contato, com DDD"), formato: "celular", exemplo: "(91) 90000-0000", autoComplete: "tel-national", resumo: "Celular", obrigatorio: true },
        ...(familia
          ? [{ chave: "resp", tipo: "texto" as const, rotulo: "Seu nome e parentesco", resumo: "Quem preencheu", obrigatorio: true }]
          : []),
        { chave: "rua", tipo: "texto", rotulo: "Rua, número e complemento", autoComplete: "street-address", resumo: "Endereço", obrigatorio: true },
        { chave: "bairro", tipo: "texto", rotulo: "Bairro ou comunidade", resumo: "Bairro", obrigatorio: true },
        { chave: "cidade", tipo: "texto", rotulo: "Cidade e estado", exemplo: "Ex.: Bragança, PA", resumo: "Cidade", obrigatorio: true },
        { chave: "email", tipo: "texto", rotulo: "E-mail", formato: "email", autoComplete: "email", resumo: "E-mail" },
        {
          chave: "origem",
          tipo: "selecao",
          rotulo: "Como conheceu a Cuidar-se?",
          opcoes: ["Instagram ou Facebook", "Google", "Indicação de alguém", "Já sou paciente", "Passei em frente", "Outro"],
          resumo: "Como conheceu",
        },
      ],
    },
    {
      titulo: `O que trouxe ${f("você", "essa pessoa")} até aqui?`,
      campos: [
        {
          chave: "motivo",
          tipo: "varias",
          rotulo: "Assuntos",
          opcoes: [
            "Pressão",
            "Coração",
            "Colesterol ou diabetes",
            "Peso",
            "Cansaço ou sono",
            "Exame alterado",
            "Liberação para cirurgia ou exercício",
            "Prevenção",
            "Outro médico pediu",
          ],
          resumo: "Motivo",
        },
        {
          chave: "preocupa",
          tipo: "area",
          rotulo: `O que mais preocupa ${f("você", "vocês")}?`,
          exemplo: f(
            "Ex.: minha pressão vem subindo e meu pai já infartou",
            "Ex.: a pressão vem subindo e já houve infarto na família"
          ),
          resumo: "O que preocupa",
        },
      ],
    },
    {
      titulo: `Para receber ${f("você", "essa pessoa")} bem`,
      campos: [
        {
          chave: "chamar",
          tipo: "texto",
          rotulo: f("Como gosta de ser chamado ou chamada?", "Como a pessoa gosta de ser chamada?"),
          resumo: "Gosta de ser chamado(a) de",
        },
        { chave: "remedios", tipo: "area", rotulo: "Remédios em uso e alergias", resumo: "Remédios e alergias" },
        {
          chave: "outro",
          tipo: "texto",
          rotulo: "Algo mais que a gente deva saber?",
          exemplo: "Ex.: ajuda para andar, medo de agulha",
          resumo: "Também vale saber",
        },
      ],
    },
  ];
}

function mensagem(r: Respostas): string {
  const itens = resumir(telas(r), r);
  const linhas = (cadastro: boolean) =>
    itens
      .filter((item) => item.tela < TELAS_DE_CADASTRO === cadastro)
      .map((item) => `*${item.rotulo}:* ${item.valor}`)
      .join("\n");
  return ["*Pré-atendimento Cuidar-se*", linhas(true), linhas(false)].filter(Boolean).join("\n\n");
}

export const roteiroConsulta: Roteiro = {
  ilustracao: "consulta",
  inicio: {
    titulo: "Antes da consulta, queremos te conhecer.",
    texto:
      "Conte um pouco da sua história para a Dra. Lueine. Ela lê antes de receber você, e a conversa já começa pelo que importa.",
    duracao: "Leva 3 minutos. Precisamos dos seus dados para o cadastro e sua consulta.",
  },
  telas,
  respondePorSi: (r) => !ehFamilia(r),
  mensagem,
  revisao: "Confira suas respostas. Ao enviar, o WhatsApp da clínica abre com tudo escrito, e você só toca em enviar.",
  aceite: () =>
    "Concordo que a Cuidar-se use estas respostas, inclusive as de saúde, para fazer o cadastro e preparar o atendimento.",
};
