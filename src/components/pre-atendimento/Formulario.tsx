"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Ilustracao from "@/components/Ilustracao";
import { linkWhatsapp } from "@/content/clinica";
import { erroDoCampo, resumir, valor, type Respostas, type Roteiro } from "@/lib/pre-atendimento";
import CampoDoFormulario, { idDoCampo } from "./CampoDoFormulario";

const ID_AVISO = "aviso-do-formulario";
const ID_TITULO = "titulo-da-tela";

const botao =
  "inline-flex min-h-[50px] items-center justify-center rounded-full border-[1.5px] px-[26px] py-3 text-center text-[17px] leading-[1.2] font-bold";
const botaoCheio = `${botao} border-cafe bg-cafe text-creme hover:opacity-[.88]`;
const botaoContorno = `${botao} border-cafe text-cafe hover:opacity-[.88]`;
const titulo =
  "mb-3.5 font-titulo text-[clamp(30px,5vw,46px)] leading-[1.1] font-semibold text-balance text-cafe outline-none";
const lembrete = "max-w-[58ch] rounded-[14px] bg-creme px-[18px] py-3.5";
const apoio = "text-[15px] text-cafe-claro";

/**
 * Formulário de uma tela por vez que termina em uma mensagem pronta no WhatsApp.
 * As respostas são dados de saúde: ficam só na memória da página, nunca na URL,
 * no armazenamento do navegador ou em um servidor.
 */
export default function Formulario({ roteiro }: { roteiro: Roteiro }) {
  const [respostas, setRespostas] = useState<Respostas>({});
  // 0 é a abertura; 1 a n são as telas de perguntas; n + 1 é a revisão.
  const [passo, setPasso] = useState(0);
  const [erro, setErro] = useState<{ chave: string; texto: string } | null>(null);
  const [aceito, setAceito] = useState(false);
  const [avisoDoEnvio, setAvisoDoEnvio] = useState("");
  // Preenchido quando a pessoa tocou em "Mudar" na revisão: guarda quem seria atendido.
  const [mudando, setMudando] = useState<{ quem: string } | null>(null);
  const focar = useRef<string | null>(null);

  const telas = roteiro.telas(respostas);
  const revisao = telas.length + 1;
  const tela = telas[passo - 1];

  // Sem dependências: roda após cada atualização, mas só age quando há foco pendente.
  useEffect(() => {
    if (!focar.current) return;
    const alvo = document.getElementById(focar.current);
    const novaTela = focar.current === ID_TITULO;
    focar.current = null;
    alvo?.focus({ preventScroll: true });
    if (novaTela) window.scrollTo(0, 0);
    else (alvo?.closest("fieldset") ?? alvo)?.scrollIntoView({ block: "center" });
  });

  function irPara(destino: number) {
    focar.current = ID_TITULO;
    setErro(null);
    setAceito(false);
    setAvisoDoEnvio("");
    setPasso(destino);
  }

  /** Mostra o primeiro erro da tela. Devolve `false` se não houver nenhum. */
  function mostrarErro(numero: number) {
    for (const campo of telas[numero - 1]?.campos ?? []) {
      const texto = erroDoCampo(roteiro, campo, respostas);
      if (texto) {
        focar.current = idDoCampo(campo);
        setErro({ chave: campo.chave, texto });
        return true;
      }
    }
    return false;
  }

  function avancar() {
    if (mostrarErro(passo)) return;
    // Se mudou a pessoa atendida, passa por todas as telas de novo: os dados eram de outra.
    if (!mudando || mudando.quem !== valor(respostas, "quem")) {
      setMudando(null);
      irPara(passo + 1);
      return;
    }
    // A mudança pode criar perguntas novas: para na primeira tela com algo faltando.
    const pendente = telas.findIndex((t) => t.campos.some((c) => erroDoCampo(roteiro, c, respostas)));
    if (pendente < 0) {
      setMudando(null);
      irPara(revisao);
    } else {
      irPara(pendente + 1);
      mostrarErro(pendente + 1);
    }
  }

  function voltar() {
    setMudando(null);
    irPara(passo - 1);
  }

  const botaoVoltar = (
    <button type="button" onClick={voltar} className={botaoContorno}>
      Voltar
    </button>
  );

  return (
    <>
      <div className="h-1.5 bg-linha" aria-hidden>
        <div
          className="h-full bg-salvia transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${(100 * passo) / revisao}%` }}
        />
      </div>
      <main className="flex flex-1 flex-col-reverse justify-end min-[761px]:grid min-[761px]:grid-cols-[minmax(0,1fr)_minmax(0,38%)]">
        <div className="w-full max-w-[760px] justify-self-end px-[max(5vw,16px)] py-[clamp(24px,5vw,64px)]">
          {passo === 0 && (
            <>
              <h1 id={ID_TITULO} tabIndex={-1} className={titulo}>
                {roteiro.inicio.titulo}
              </h1>
              <p className="mb-[18px] max-w-[58ch]">{roteiro.inicio.texto}</p>
              <p className={apoio}>{roteiro.inicio.duracao}</p>
              {roteiro.inicio.lembrete && (
                <p className={`${lembrete} mt-5`}>
                  <strong>Lembrete:</strong> {roteiro.inicio.lembrete}
                </p>
              )}
              <button type="button" onClick={() => irPara(1)} className={`${botaoCheio} mt-7`}>
                Começar
              </button>
            </>
          )}

          {tela && (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                avancar();
              }}
            >
              <p className={`${apoio} mb-2`}>
                {passo} de {telas.length}
              </p>
              <h1 id={ID_TITULO} tabIndex={-1} className={titulo}>
                {tela.titulo}
              </h1>
              {tela.apoio && <p className="mb-[18px] max-w-[58ch]">{tela.apoio}</p>}
              <div className="flex flex-col gap-[18px]">
                {tela.campos.map((campo) => (
                  <CampoDoFormulario
                    key={campo.chave}
                    campo={campo}
                    valor={respostas[campo.chave]}
                    sugerir={roteiro.respondePorSi(respostas)}
                    comErro={erro?.chave === campo.chave}
                    idDoAviso={ID_AVISO}
                    aoMudar={(novo) => {
                      setRespostas((atuais) => ({ ...atuais, [campo.chave]: novo }));
                      setErro(null);
                    }}
                  />
                ))}
              </div>
              <p id={ID_AVISO} role="alert" className="mt-2.5 font-bold text-erro">
                {erro?.texto}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button type="submit" className={botaoCheio}>
                  {passo === telas.length ? "Revisar respostas" : "Continuar"}
                </button>
                {botaoVoltar}
              </div>
            </form>
          )}

          {passo === revisao && (
            <>
              <h1 id={ID_TITULO} tabIndex={-1} className={titulo}>
                Está tudo certo?
              </h1>
              <p className="mb-[18px] max-w-[58ch]">{roteiro.revisao}</p>
              <dl className="border-t border-linha">
                {resumir(telas, respostas).map((item) => (
                  <div
                    key={`${item.tela}-${item.rotulo}`}
                    className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 border-b border-linha py-3"
                  >
                    <dt className="font-bold">{item.rotulo}</dt>
                    <dd className="col-start-1 wrap-anywhere whitespace-pre-line">{item.valor}</dd>
                    <dd className="col-start-2 row-span-2 row-start-1">
                      <button
                        type="button"
                        aria-label={`Mudar ${item.rotulo}`}
                        onClick={() => {
                          setMudando({ quem: valor(respostas, "quem") });
                          irPara(item.tela + 1);
                        }}
                        className="min-h-11 p-2 font-bold text-cafe underline"
                      >
                        Mudar
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>
              {roteiro.lembreteFinal && (
                <p className={`${lembrete} mt-5`}>
                  <strong>No dia:</strong> {roteiro.lembreteFinal(respostas)}
                </p>
              )}
              <div className="mt-[22px] flex items-start gap-3">
                <input
                  type="checkbox"
                  id="aceite"
                  checked={aceito}
                  onChange={(e) => {
                    setAceito(e.target.checked);
                    setAvisoDoEnvio("");
                  }}
                  className="mt-px size-6 shrink-0 accent-cafe focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco"
                />
                <p>
                  <label htmlFor="aceite">{roteiro.aceite(respostas)}</label>{" "}
                  <Link href="/politica-de-privacidade" target="_blank" className="text-cafe underline">
                    Política de Privacidade
                  </Link>
                </p>
              </div>
              <p className={`${apoio} mt-3.5`}>
                Esta página não guarda suas respostas. Elas seguem só pela mensagem que você enviar. {roteiro.creditos}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {aceito ? (
                  <a
                    href={linkWhatsapp(roteiro.mensagem(respostas))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setAvisoDoEnvio("Toque em enviar lá no WhatsApp para concluir.")}
                    className={`${botao} border-whatsapp bg-whatsapp text-whatsapp-tinta hover:opacity-[.88]`}
                  >
                    Enviar pelo WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-disabled
                    onClick={() => setAvisoDoEnvio("Marque a caixa acima para enviar.")}
                    className={`${botao} border-linha bg-areia text-cafe-claro`}
                  >
                    Enviar pelo WhatsApp
                  </button>
                )}
                {botaoVoltar}
              </div>
              <p role="status" className="mt-2.5 font-bold text-erro">
                {avisoDoEnvio}
              </p>
            </>
          )}
        </div>
        <div className={`${passo === 0 ? "h-[230px] shrink-0" : "hidden"} bg-salvia min-[761px]:block min-[761px]:h-auto`}>
          <Ilustracao
            nome={roteiro.ilustracao}
            preload
            className="top-0 block size-full object-cover min-[761px]:sticky min-[761px]:max-h-screen"
          />
        </div>
      </main>
    </>
  );
}
