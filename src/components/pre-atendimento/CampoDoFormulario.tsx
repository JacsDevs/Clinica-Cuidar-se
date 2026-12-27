import type { Campo } from "@/lib/pre-atendimento";
import { mascaras } from "@/lib/validacao";

const caixa =
  "w-full min-h-[50px] rounded-xl border-[1.5px] border-contorno bg-white px-3.5 py-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco";

const teclado = { data: "numeric", cpf: "numeric", celular: "tel", email: "email", nome: undefined } as const;

/** `id` do elemento que recebe o foco quando o campo tem erro. */
export const idDoCampo = (campo: Campo) =>
  campo.tipo === "uma" || campo.tipo === "varias" ? `campo-${campo.chave}-0` : `campo-${campo.chave}`;

interface Props {
  campo: Campo;
  valor: string | string[] | undefined;
  aoMudar: (valor: string | string[]) => void;
  /** Permite que o navegador sugira os dados da própria pessoa. */
  sugerir: boolean;
  comErro: boolean;
  idDoAviso: string;
}

export default function CampoDoFormulario({ campo, valor, aoMudar, sugerir, comErro, idDoAviso }: Props) {
  const id = idDoCampo(campo);
  const opcional = !campo.obrigatorio && <span className="text-[15px] font-normal text-cafe-claro"> (opcional)</span>;
  const estado = {
    "aria-invalid": comErro || undefined,
    "aria-describedby": comErro ? idDoAviso : undefined,
  };

  if (campo.tipo === "uma" || campo.tipo === "varias") {
    const marcadas = Array.isArray(valor) ? valor : valor ? [valor] : [];
    return (
      <fieldset className={campo.separado ? "border-t border-linha pt-[18px]" : ""} aria-describedby={estado["aria-describedby"]}>
        {/* `float` mantém a legenda abaixo da linha divisória do fieldset. */}
        <legend className="float-left mb-2.5 w-full font-bold">
          {campo.rotulo}
          {opcional}
        </legend>
        <div className="clear-both flex flex-wrap gap-2.5">
          {campo.opcoes?.map((opcao, n) => (
            <label key={opcao} className="relative cursor-pointer">
              <input
                type={campo.tipo === "uma" ? "radio" : "checkbox"}
                id={`campo-${campo.chave}-${n}`}
                name={campo.chave}
                value={opcao}
                checked={marcadas.includes(opcao)}
                onChange={(e) => {
                  if (campo.tipo === "uma") aoMudar(opcao);
                  else
                    aoMudar(
                      (campo.opcoes ?? []).filter((o) => (o === opcao ? e.target.checked : marcadas.includes(o)))
                    );
                }}
                className="peer absolute inset-0 size-full cursor-pointer opacity-0"
              />
              <span
                className={`flex min-h-[46px] items-center rounded-3xl border-[1.5px] border-contorno bg-white px-[18px] py-2 peer-checked:border-cafe peer-checked:bg-cafe peer-checked:text-creme peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foco ${campo.triagem ? "min-w-[74px] justify-center" : ""}`}
              >
                {opcao}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  const comum = {
    id,
    name: campo.chave,
    value: typeof valor === "string" ? valor : "",
    autoComplete: (sugerir && campo.autoComplete) || "off",
    ...estado,
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {campo.rotulo}
        {opcional}
      </label>
      {campo.tipo === "area" ? (
        <textarea
          {...comum}
          maxLength={400}
          placeholder={campo.exemplo}
          onChange={(e) => aoMudar(e.target.value)}
          className={`${caixa} block min-h-32 resize-y`}
        />
      ) : campo.tipo === "selecao" ? (
        <select {...comum} onChange={(e) => aoMudar(e.target.value)} className={caixa}>
          <option value="">Escolha</option>
          {campo.opcoes?.map((opcao) => (
            <option key={opcao}>{opcao}</option>
          ))}
        </select>
      ) : (
        <input
          {...comum}
          type="text"
          maxLength={120}
          inputMode={campo.formato && teclado[campo.formato]}
          placeholder={campo.exemplo}
          onChange={(e) => {
            const { value, selectionStart } = e.target;
            const { formato } = campo;
            // Só formata ao digitar no fim: apagar ou corrigir no meio não move o cursor.
            const apagando = (e.nativeEvent as InputEvent).inputType?.startsWith("delete");
            const formatar =
              !apagando &&
              selectionStart === value.length &&
              (formato === "data" || formato === "cpf" || formato === "celular");
            aoMudar(formatar ? mascaras[formato](value) : value);
          }}
          className={caixa}
        />
      )}
    </div>
  );
}
