import type { StaticImageData } from "next/image";
import recepcao from "../../public/images/fotos/recepcao.jpg";
import consultorio from "../../public/images/fotos/consultorio-maca.jpg";
import salaExames from "../../public/images/fotos/sala-exames.jpg";

interface Destaque {
  foto: StaticImageData;
  alt: string;
  /** Enquadramento da foto (object-position). */
  posicao: string;
  frase: string;
  tamanho: string;
}

export const destaques: Destaque[] = [
  {
    foto: recepcao,
    alt: "Recepção da Cuidar-se, com o logo iluminado na parede verde",
    posicao: "66% 12%",
    frase: "Cuidar-se é mais do que consulta.",
    tamanho: "clamp(40px, 6vw, 76px)",
  },
  {
    foto: consultorio,
    alt: "Consultório com mesa de madeira, cadeiras claras e maca",
    posicao: "44% 55%",
    frase:
      "Garantir que cada paciente receba o cuidado que merece, com excelência, atenção e respeito à sua individualidade.",
    tamanho: "clamp(28px, 3.6vw, 46px)",
  },
  {
    foto: salaExames,
    alt: "Sala de exames, com maca, poltrona e bancada",
    posicao: "66% 35%",
    frase: "Prevenir com ciência, cuidar com propósito e promover longevidade e qualidade de vida.",
    tamanho: "clamp(30px, 4vw, 52px)",
  },
];

export const servicos = [
  { nome: "Check-up", texto: "Consulta e exames do coração", href: "/check-up", ilustracao: "eletrocardiograma" },
  { nome: "Planos", texto: "Controle do peso em 180 dias", href: "/planos", ilustracao: "plano-180" },
  { nome: "Vacinas", texto: "Do bebê ao idoso", href: "/vacinas", ilustracao: "vacina-bebe" },
  { nome: "Exames", texto: "Coração, sono, pulmão e mais", href: "/exames", ilustracao: "tubos-laboratorio" },
  { nome: "Profissionais", texto: "Conheça quem cuida de você", href: "/profissionais", ilustracao: "consulta" },
];
