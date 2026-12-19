import Ilustracao from "./Ilustracao";

export interface Passo {
  titulo: string;
  texto: string;
  ilustracao: string;
}

/** Etapas numeradas: lado a lado em telas largas e em linha do tempo vertical no celular. */
export default function Passos({ passos }: { passos: Passo[] }) {
  const cinco = passos.length === 5;
  return (
    <ol
      className={`grid gap-x-6 ${
        cinco
          ? "min-[900px]:grid-cols-3 min-[900px]:gap-y-11 min-[1100px]:grid-cols-5 min-[1100px]:gap-x-5 min-[1100px]:gap-y-0"
          : "min-[900px]:grid-cols-4"
      }`}
    >
      {passos.map(({ titulo, texto, ilustracao }, i) => (
        <li
          key={titulo}
          className="relative grid grid-cols-[48px_minmax(0,1fr)] gap-x-[18px] pb-10 last:pb-0 min-[900px]:flex min-[900px]:flex-col min-[900px]:gap-[22px] min-[900px]:pb-0"
        >
          <Ilustracao
            nome={ilustracao}
            className={`col-start-2 row-start-2 mt-[18px] aspect-[4/3] w-full max-w-[420px] object-cover min-[900px]:mt-0 min-[900px]:max-w-none ${
              cinco ? "rounded-[22px]" : "rounded-[28px]"
            }`}
          />
          <div aria-hidden className="col-start-1 row-span-2 row-start-1 flex min-[900px]:relative">
            <span className="z-1 flex size-12 items-center justify-center rounded-full bg-cafe pt-1 font-titulo text-[24px] leading-none text-white">
              {i + 1}
            </span>
            {i < passos.length - 1 && (
              <span
                className={`absolute top-[60px] bottom-3 left-[23px] w-0.5 bg-salvia min-[900px]:top-[23px] min-[900px]:-right-3 min-[900px]:bottom-auto min-[900px]:left-[60px] min-[900px]:h-0.5 min-[900px]:w-auto ${
                  // Em três colunas, o terceiro passo termina a linha.
                  cinco && i === 2 ? "min-[900px]:max-[1099px]:hidden" : ""
                }`}
              />
            )}
          </div>
          <div className="col-start-2 row-start-1 flex flex-col gap-2 pt-2 min-[900px]:pt-0">
            <h3 className={`font-titulo leading-[1.15] text-balance text-cafe ${cinco ? "text-[26px]" : "text-[28px]"}`}>
              {titulo}
            </h3>
            <p className={`leading-[1.5] text-pretty ${cinco ? "text-[17px]" : ""}`}>{texto}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
