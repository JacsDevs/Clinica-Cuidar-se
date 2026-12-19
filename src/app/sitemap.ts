import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Cada página entra aqui quando é publicada. `atualizadaEm` é a data da última
// mudança real de conteúdo: o Google passa a ignorar datas que mudam sozinhas.
const paginas = [{ caminho: "", atualizadaEm: "2026-12-19" }];

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.map(({ caminho, atualizadaEm }) => ({
    url: `${SITE_URL}${caminho}`,
    lastModified: atualizadaEm,
  }));
}
