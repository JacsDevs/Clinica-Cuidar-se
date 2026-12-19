import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Cada página entra aqui quando é publicada. `atualizadaEm` é a data da última
// mudança real de conteúdo: o Google passa a ignorar datas que mudam sozinhas.
const paginas = [
  { caminho: "", atualizadaEm: "2026-12-19" },
  { caminho: "/sobre-nos", atualizadaEm: "2026-12-19" },
  { caminho: "/check-up", atualizadaEm: "2026-12-19" },
  { caminho: "/planos", atualizadaEm: "2026-12-19" },
  { caminho: "/profissionais", atualizadaEm: "2026-12-19" },
  { caminho: "/exames", atualizadaEm: "2026-12-19" },
  { caminho: "/vacinas", atualizadaEm: "2026-12-19" },
  { caminho: "/politica-de-privacidade", atualizadaEm: "2026-12-19" },
  { caminho: "/termos-de-uso", atualizadaEm: "2026-12-19" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.map(({ caminho, atualizadaEm }) => ({
    url: `${SITE_URL}${caminho}`,
    lastModified: atualizadaEm,
  }));
}
