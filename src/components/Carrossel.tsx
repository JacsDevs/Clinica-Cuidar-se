"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";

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
  acoes?: React.ReactNode;
  className?: string;
  /** Posição vertical do texto sobre a foto. */
  classeConteudo: string;
}

/** Fotos em largura total que passam sozinhas, com botões de escolha e de pausa. */
export default function Carrossel({ rotulo, slides, intervalo, acoes, className = "", classeConteudo }: CarrosselProps) {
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
          <div className="absolute inset-x-0 top-0 h-full max-sm:h-4/5 max-sm:[mask-image:linear-gradient(to_bottom,#000_60%,transparent)]">
            <Image
              src={slide.foto}
              alt={slide.alt}
              fill
              preload={i === 0}
              // A foto 4:3 cobre até 640px de altura: precisa de ao menos ~853px de largura.
              sizes="(max-width: 853px) 853px, 100vw"
              className="object-cover"
              style={{ objectPosition: slide.posicao }}
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(46_26_11/.9)_0%,rgb(46_26_11/.8)_20%,rgb(46_26_11/.5)_48%,rgb(46_26_11/0)_82%),linear-gradient(to_right,rgb(46_26_11/.42)_0%,rgb(46_26_11/0)_66%)]"
          />
          <div className={`pointer-events-none absolute inset-x-0 ${classeConteudo}`}>
            <div className="conteudo">{slide.conteudo}</div>
          </div>
        </div>
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-8">
        <div className="conteudo flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          {acoes && <div className="pointer-events-auto flex flex-wrap gap-3">{acoes}</div>}
          <div className="pointer-events-auto flex items-center">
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
