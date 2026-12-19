import Image from "next/image";
import Link from "next/link";
import { clinica, whatsappUrl } from "@/content/clinica";

const externo = { target: "_blank", rel: "noopener noreferrer" };
const link = "inline-block py-1 text-white underline hover:opacity-[.88]";
const linkLegal = "inline-flex min-h-8 items-center text-white underline hover:opacity-[.88]";
const titulo = "mb-2.5 font-titulo text-[22px] leading-[1.2] font-semibold text-white";

export default function Rodape() {
  const { endereco, horarios, responsavelTecnica } = clinica;
  return (
    <footer className="bg-cafe-escuro text-[17px] leading-[1.6] text-creme">
      <div className="conteudo grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-10 pt-14 pb-8">
        <div>
          <Image src="/images/marca/logo-vertical.svg" alt="Cuidar-se, Clínica Médica e Vacinação" width={200} height={158} unoptimized className="block h-auto w-[200px]" />
        </div>
        <div>
          <h2 className={titulo}>Onde estamos</h2>
          <address className="not-italic">
            {endereco.rua}
            <br />
            {endereco.bairro}, {endereco.cidade}, {endereco.uf}
            <br />
            CEP {endereco.cep}
            <br />
            {endereco.referencia}
            <br />
            <a href={clinica.mapaUrl} {...externo} className={link}>Ver no mapa</a>
          </address>
        </div>
        <div>
          <h2 className={titulo}>Horário</h2>
          {horarios.map((h) => (
            <p key={h.rotulo} className="mb-1.5 last:mb-0">
              {h.rotulo}
              {h.turnos.map((t) => (
                <span key={t.texto} className="block">{t.texto}</span>
              ))}
            </p>
          ))}
        </div>
        <div>
          <h2 className={titulo}>Contato</h2>
          <a href={whatsappUrl()} {...externo} className={link}>{clinica.whatsapp.exibicao}</a>
          <br />
          <a href={clinica.instagram.url} {...externo} className={link}>{clinica.instagram.usuario}</a>
          <br />
          <a href={`mailto:${clinica.email}`} className={link}>{clinica.email}</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-12 gap-y-2 border-t border-cafe-claro px-6 pt-5 pb-[104px] text-[15px]">
        <div className="flex flex-[1_1_420px] flex-col gap-1">
          <strong className="text-white">{clinica.nomeCompleto}</strong>
          <span>
            CNPJ <span className="whitespace-nowrap">{clinica.cnpj}</span>
          </span>
          <span>
            Responsável técnica: {responsavelTecnica.nome} ·{" "}
            <span className="whitespace-nowrap">{responsavelTecnica.registro}</span>
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex flex-wrap gap-x-6">
            <Link href="/politica-de-privacidade" className={linkLegal}>Política de Privacidade</Link>
            <Link href="/termos-de-uso" className={linkLegal}>Termos de Uso</Link>
          </span>
          <span>© {new Date().getFullYear()} Cuidar-se. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
