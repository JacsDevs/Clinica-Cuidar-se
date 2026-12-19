import Image from "next/image";
import Link from "next/link";
import { servicos } from "@/content/home";

export default function Servicos() {
  return (
    <section className="conteudo flex flex-col gap-9 py-[72px]">
      <h2 className="titulo-secao text-cafe">Como podemos cuidar de você</h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3 min-[1000px]:grid-cols-5 min-[1000px]:gap-[18px]">
        {servicos.map(({ nome, texto, href, ilustracao }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex h-full items-center overflow-hidden rounded-[20px] bg-areia transition-transform hover:-translate-y-1 motion-reduce:transition-none min-[1000px]:flex-col min-[1000px]:items-stretch min-[1000px]:rounded-3xl"
            >
              <Image
                src={`/images/ilustracoes/${ilustracao}.svg`}
                alt=""
                width={400}
                height={300}
                unoptimized
                className="h-[104px] w-[120px] shrink-0 object-cover min-[1000px]:aspect-square min-[1000px]:h-auto min-[1000px]:w-full"
              />
              <span className="flex flex-col gap-1 px-[18px] py-2.5 min-[1000px]:pt-5 min-[1000px]:pb-[22px]">
                <span className="font-titulo text-[28px] leading-[1.15] text-cafe">{nome}</span>
                <span className="text-[17px] leading-[1.4] text-balance">{texto}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
