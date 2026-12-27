import { cpfValido, lerData, soNumeros } from "./validacao";

export type Respostas = Record<string, string | string[] | undefined>;

export interface Campo {
  chave: string;
  tipo: "texto" | "area" | "selecao" | "uma" | "varias";
  rotulo: string;
  /** Nome curto, usado na revisão e na mensagem. */
  resumo: string;
  opcoes?: readonly string[];
  obrigatorio?: boolean;
  exemplo?: string;
  formato?: "nome" | "data" | "cpf" | "celular" | "email";
  /** Preenchimento automático do navegador, só quando a pessoa responde por si. */
  autoComplete?: string;
  /** Número da pergunta no checklist de triagem (respostas Sim, Não e Não sei). */
  triagem?: number;
  /** Linha divisória acima, como nas perguntas de triagem. */
  separado?: boolean;
}

export interface Tela {
  titulo: string;
  apoio?: string;
  campos: Campo[];
}

export interface Roteiro {
  ilustracao: string;
  inicio: { titulo: string; texto: string; duracao: string; lembrete?: string };
  /** As telas dependem das respostas: perguntas aparecem ou somem por idade, sexo etc. */
  telas: (r: Respostas) => Tela[];
  /** Quem responde é a própria pessoa que será atendida? */
  respondePorSi: (r: Respostas) => boolean;
  /** Regras próprias do roteiro, depois das regras de formato. */
  validar?: (campo: Campo, r: Respostas) => string;
  mensagem: (r: Respostas) => string;
  revisao: string;
  lembreteFinal?: (r: Respostas) => string;
  aceite: (r: Respostas) => string;
  creditos?: string;
}

export function valor(r: Respostas, chave: string): string {
  const v = r[chave];
  return Array.isArray(v) ? v.join(", ") : (v ?? "").trim();
}

/** Mensagem de erro do campo, ou texto vazio se estiver tudo certo. */
export function erroDoCampo(roteiro: Roteiro, campo: Campo, r: Respostas): string {
  const v = valor(r, campo.chave);
  if (!v) {
    if (!campo.obrigatorio) return "";
    return campo.triagem
      ? `Falta responder a pergunta ${campo.triagem}.`
      : `Falta preencher: ${campo.rotulo.replace(/\?$/, "")}.`;
  }
  if (campo.formato === "data" && !lerData(v))
    return "Confira a data de nascimento, no formato dd/mm/aaaa.";
  if (campo.formato === "cpf" && !cpfValido(v)) return "Confira o CPF. São 11 números.";
  if (campo.formato === "nome" && !/\S\s+\S/.test(v))
    return "Escreva o nome completo, com sobrenome.";
  if (campo.formato === "celular" && !/^\d{10,11}$/.test(soNumeros(v)))
    return "Confira o celular, com o DDD.";
  if (campo.formato === "email" && !/^\S+@\S+\.\S+$/.test(v))
    return "Confira o e-mail ou deixe em branco.";
  return roteiro.validar?.(campo, r) ?? "";
}

/** Perguntas de triagem com a resposta dada, no formato "2. Alergia". */
export function triagemCom(campos: Campo[], r: Respostas, resposta: string): string[] {
  return campos
    .filter((c) => c.triagem && valor(r, c.chave) === resposta)
    .map((c) => `${c.triagem}. ${c.resumo}`);
}

export interface ItemDoResumo {
  /** Posição da tela em que a resposta foi dada. */
  tela: number;
  rotulo: string;
  valor: string;
}

/** Respostas preenchidas. As de triagem viram até três itens por tela: sim, não sei e não. */
export function resumir(telas: Tela[], r: Respostas): ItemDoResumo[] {
  return telas
    .flatMap(({ campos }, tela) => [
      ...["Sim", "Não sei", "Não"].map((resposta) => ({
        tela,
        rotulo: `Respondeu "${resposta.toLowerCase()}"`,
        valor: triagemCom(campos, r, resposta).join("\n"),
      })),
      ...campos
        .filter((c) => !c.triagem)
        .map((c) => ({ tela, rotulo: c.resumo, valor: valor(r, c.chave) })),
    ])
    .filter((item) => item.valor);
}
