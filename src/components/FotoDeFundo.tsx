import Image, { type StaticImageData } from "next/image";

interface FotoDeFundoProps {
  foto: StaticImageData;
  alt: string;
  /** Enquadramento da foto (object-position). */
  posicao: string;
  preload?: boolean;
}

/** Foto que cobre o bloco inteiro, escurecida na base para o texto branco ficar legível. */
export default function FotoDeFundo({ foto, alt, posicao, preload }: FotoDeFundoProps) {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-full max-sm:h-4/5 max-sm:[mask-image:linear-gradient(to_bottom,#000_60%,transparent)]">
        <Image
          src={foto}
          alt={alt}
          fill
          preload={preload}
          fetchPriority={preload ? "high" : "low"}
          // A foto 4:3 cobre até 640px de altura: precisa de ao menos ~853px de largura.
          sizes="(max-width: 853px) 853px, 100vw"
          className="object-cover"
          style={{ objectPosition: posicao }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(46_26_11/.9)_0%,rgb(46_26_11/.8)_20%,rgb(46_26_11/.5)_48%,rgb(46_26_11/0)_82%),linear-gradient(to_right,rgb(46_26_11/.42)_0%,rgb(46_26_11/0)_66%)]"
      />
    </>
  );
}
