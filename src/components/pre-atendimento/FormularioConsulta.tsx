"use client";

import { roteiroConsulta } from "@/content/pre-atendimento/consulta";
import Formulario from "./Formulario";

// O roteiro tem funções, que não passam de um Server Component para o navegador:
// por isso é importado aqui, e não na página.
export default function FormularioConsulta() {
  return <Formulario roteiro={roteiroConsulta} />;
}
