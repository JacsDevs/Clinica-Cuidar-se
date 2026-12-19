import type { Metadata } from "next";
import Botao from "@/components/Botao";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <SiteLayout>
      <div className="bg-areia">
        <div className="conteudo flex flex-col items-start gap-6 py-24">
          <h1 className="titulo-secao text-cafe">Página não encontrada</h1>
          <p>O endereço não existe ou mudou de lugar.</p>
          <Botao href="/">Ir para o início</Botao>
        </div>
      </div>
    </SiteLayout>
  );
}
