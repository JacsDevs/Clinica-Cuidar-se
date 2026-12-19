"use client";

import { useEffect, useState } from "react";
import type { StaticImageData } from "next/image";
import FotoDeFundo from "./FotoDeFundo";

export interface Slide {
  foto: StaticImageData;
  alt: string;
  /** Enquadramento da foto (object-position). */
  posicao: string;
  conteudo: React.ReactNode;
}

interface CarrosselProps {
  rotulo: string;
  slides: Slide[];
  /** Tempo de cada foto, em milissegundos. */
  intervalo: number;
  /** O carrossel abre a página: a primeira foto é carregada com prioridade. */
  noTopo?: boolean;
  acoes?: React.ReactNode;
  className?: string;
  /** Posição vertical do texto sobre a foto. */
  classeConteudo: string;
}

/** Fotos em largura total que passam sozinhas, com botões de escolha e de pausa. */
export default function Carrossel({ rotulo, slides, intervalo, noTopo = false, acoes, className = "", classeConteudo }: CarrosselProps) {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!semMovimento.matches) setAtual((i) => (i + 1) % slides.length);
    }, intervalo);
    return () => clearInterval(timer);
  }, [pausado, intervalo, slides.length]);

  return (
    <section aria-label={rotulo} className={`relative overflow-hidden bg-cafe-escuro ${className}`}>
      {slides.map((slide, i) => (
        <div
          key={slide.alt}
          className={`absolute inset-0 transition-[opacity,visibility] duration-700 motion-reduce:transition-none ${
            i === atual ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          <FotoDeFundo {...slide} preload={noTopo && i === 0} />
          <div className={`pointer-events-none absolute inset-x-0 ${classeConteudo}`}>
            <div className="conteudo">{slide.conteudo}</div>
          </div>
        </div>
      ))}

      <div className={`pointer-events-none absolute inset-x-0 ${acoes ? "bottom-8" : "bottom-9"}`}>
        <div className="conteudo flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          {acoes && <div className="pointer-events-auto flex flex-wrap gap-3">{acoes}</div>}
          <div className={`pointer-events-auto flex items-center ${acoes ? "" : "-ml-3"}`}>
            {slides.map((slide, i) => (
              <button
                key={slide.alt}
                type="button"
                onClick={() => {
                  setAtual(i);
                  setPausado(true);
                }}
                aria-label={`Ver foto ${i + 1}`}
                aria-current={i === atual ? "true" : undefined}
                className="flex size-11 items-center justify-center"
              >
                <span className={`block h-2.5 rounded-[5px] bg-white ${i === atual ? "w-7" : "w-2.5 opacity-65"}`} />
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPausado(!pausado)}
              aria-label={pausado ? "Continuar fotos" : "Pausar fotos"}
              className="flex size-11 items-center justify-center text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d={pausado ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
