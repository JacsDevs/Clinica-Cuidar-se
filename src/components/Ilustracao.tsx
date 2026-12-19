import Image from "next/image";

/** Ilustração decorativa de `public/images/ilustracoes`. O tamanho vem do `className`. */
export default function Ilustracao({
  nome,
  proporcao = [400, 300],
  className,
  preload,
}: {
  nome: string;
  /** Largura e altura do desenho original. */
  proporcao?: [number, number];
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={`/images/ilustracoes/${nome}.svg`}
      alt=""
      width={proporcao[0]}
      height={proporcao[1]}
      unoptimized
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      className={className}
    />
  );
}
