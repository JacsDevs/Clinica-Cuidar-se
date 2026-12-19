interface PaginaDeTextoProps {
  titulo: string;
  introducao: string;
  atualizacao: string;
  secoes: { titulo: string; conteudo: React.ReactNode }[];
}

/** Página só de texto, como a política de privacidade e os termos de uso. */
export default function PaginaDeTexto({ titulo, introducao, atualizacao, secoes }: PaginaDeTextoProps) {
  return (
    <article className="mx-auto flex max-w-[820px] flex-col gap-9 px-6 pt-16 pb-[88px] leading-[1.65]">
      <header className="flex flex-col gap-3.5">
        <h1 className="font-titulo text-[clamp(38px,5vw,58px)] leading-[1.08] font-light text-balance text-cafe">
          {titulo}
        </h1>
        <p>{introducao}</p>
        <p className="text-[16px]">{atualizacao}</p>
      </header>
      {secoes.map((secao) => (
        <section key={secao.titulo} className="flex flex-col gap-2.5">
          <h2 className="font-titulo text-[27px] leading-[1.2] text-cafe">{secao.titulo}</h2>
          {secao.conteudo}
        </section>
      ))}
    </article>
  );
}
