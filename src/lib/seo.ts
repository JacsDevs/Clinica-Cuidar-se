import type { Metadata } from "next";
import { clinica } from "@/content/clinica";
import { draLueine } from "@/content/profissionais";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://clinicacuidarse.com.br"
).replace(/\/$/, "");

const IMAGEM_PADRAO = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Recepção da Cuidar-se, com o logo iluminado na parede verde",
};

/**
 * Metadados completos de uma página. O Next.js não mescla `openGraph` do layout com
 * o da página: toda página deve passar por aqui para ter título, URL e canonical
 * próprios ao ser compartilhada.
 */
export function metadadosDaPagina({
  titulo,
  descricao,
  caminho,
}: {
  titulo: string;
  descricao: string;
  caminho: string;
}): Metadata {
  return {
    title: { absolute: titulo },
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      title: titulo,
      description: descricao,
      url: caminho,
      siteName: clinica.nomeCompleto,
      locale: "pt_BR",
      type: "website",
      images: [IMAGEM_PADRAO],
    },
    twitter: { card: "summary_large_image", title: titulo, description: descricao },
  };
}

export const CLINICA_ID = `${SITE_URL}/#clinica`;

/** Dados estruturados da clínica (Schema.org): só informações publicadas no site. */
export const clinicaJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": CLINICA_ID,
  name: "Cuidar-se Clínica Médica e Vacinação",
  alternateName: ["Cuidar-se", "Clínica Cuidar-se"],
  description:
    "Clínica médica e de vacinação em Bragança, Pará: consultas, check-up cardiológico, exames, acompanhamento para perda de peso e vacinas para todas as idades.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/marca/icone-512.png`,
  image: [`${SITE_URL}/images/fotos/fachada.jpg`, `${SITE_URL}/images/fotos/recepcao.jpg`],
  telephone: `+${clinica.whatsapp.numero}`,
  email: clinica.email,
  taxID: clinica.cnpj,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinica.endereco.rua}, ${clinica.endereco.bairro}`,
    addressLocality: clinica.endereco.cidade,
    addressRegion: clinica.endereco.uf,
    postalCode: clinica.endereco.cep,
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", ...clinica.geo },
  hasMap: clinica.mapaUrl,
  openingHoursSpecification: clinica.horarios.flatMap((h) =>
    h.turnos.map((t) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dias,
      opens: t.abre,
      closes: t.fecha,
    }))
  ),
  areaServed: { "@type": "City", name: "Bragança, Pará" },
  sameAs: [clinica.instagram.url],
};

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  name: "Cuidar-se",
  alternateName: "Clínica Cuidar-se",
  url: SITE_URL,
  inLanguage: "pt-BR",
  publisher: { "@id": CLINICA_ID },
};

/** Caminho da página no site (Início > Página), que o Google pode mostrar no lugar da URL. */
export function trilhaJsonLd(nome: string, caminho: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: nome, item: `${SITE_URL}${caminho}` },
    ],
  };
}

export function servicoJsonLd({
  nome,
  descricao,
  caminho,
  ofertas,
}: {
  nome: string;
  descricao: string;
  caminho: string;
  /** Opções do serviço. `valor` em reais, só quando está publicado na página. */
  ofertas?: { nome: string; valor?: number }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: nome,
    description: descricao,
    url: `${SITE_URL}${caminho}`,
    provider: { "@id": CLINICA_ID },
    areaServed: clinicaJsonLd.areaServed,
    hasOfferCatalog: ofertas && {
      "@type": "OfferCatalog",
      name: nome,
      itemListElement: ofertas.map((oferta) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: oferta.nome },
        ...(oferta.valor && { price: oferta.valor, priceCurrency: "BRL" }),
      })),
    },
  };
}

export function perguntasJsonLd(perguntas: { pergunta: string; resposta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: perguntas.map(({ pergunta, resposta }) => ({
      "@type": "Question",
      name: pergunta,
      acceptedAnswer: { "@type": "Answer", text: resposta },
    })),
  };
}

export const medicaJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/profissionais`,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/profissionais#lueine`,
    name: "Lueine Castro Barradas",
    alternateName: draLueine.nome,
    honorificPrefix: "Dra.",
    jobTitle: "Médica",
    image: `${SITE_URL}/images/fotos/dra-lueine-barradas.jpg`,
    identifier: clinica.responsavelTecnica.registro,
    worksFor: { "@id": CLINICA_ID },
  },
};
