"use client";

import { roteiroVacina } from "@/content/pre-atendimento/vacina";
import Formulario from "./Formulario";

// O roteiro tem funções, que não passam de um Server Component para o navegador:
// por isso é importado aqui, e não na página.
export default function FormularioVacina() {
  return <Formulario roteiro={roteiroVacina} />;
}
