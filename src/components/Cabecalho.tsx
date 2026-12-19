"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navegacao } from "@/content/navegacao";

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <header className="bg-cafe text-white">
      <div className="conteudo flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4">
        <Link href="/" aria-label="Cuidar-se, página inicial" onClick={() => setAberto(false)}>
          <Image src="/images/marca/logo-horizontal.svg" alt="" width={219} height={60} unoptimized loading="eager" className="block h-auto w-[219px]" />
        </Link>
        <button
          type="button"
          onClick={() => setAberto(!aberto)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          aria-controls="menu-principal"
          className="flex size-12 items-center justify-center menu:hidden"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${aberto ? "flex" : "hidden"} w-full flex-col gap-x-[30px] gap-y-1 menu:flex menu:w-auto menu:flex-row`}
        >
          {navegacao.map(({ rotulo, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setAberto(false)}
              aria-current={pathname === href ? "page" : undefined}
              className="inline-flex min-h-11 items-center border-b-[3px] border-transparent text-[16px] font-bold tracking-[.06em] uppercase hover:opacity-[.88] aria-[current=page]:border-salvia"
            >
              {rotulo}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
