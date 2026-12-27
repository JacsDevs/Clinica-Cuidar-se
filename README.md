# Site da Clínica Cuidar-se

Next.js (App Router), TypeScript e Tailwind CSS v4. Páginas estáticas, hospedagem na Vercel.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

Requer Node.js 24. As variáveis de ambiente são opcionais (veja `.env.example`).

## Onde mudar cada coisa

- **Telefone, endereço, horários, CNPJ:** `src/content/clinica.ts` (vale para o site todo e para o Google).
- **Textos das páginas:** `src/content/`.
- **Menu:** `src/content/navegacao.ts`.
- **Cores e fontes:** `src/app/globals.css`.
- **Título, descrição e dados estruturados:** `src/lib/seo.ts` e o `metadata` de cada página.
- **Página nova:** use `metadadosDaPagina()` e inclua o caminho em `src/app/sitemap.ts`.
- **Pré-atendimento** (`/ficha-consulta` e `/ficha-vacina`): perguntas em
  `src/content/pre-atendimento/`. São páginas enviadas por link, sem senha: não entram no menu, no
  sitemap nem no Google (`noindex`).

## Branches

- `legacy-site`: site antigo, publicado pelo GitHub Pages até a troca do DNS. Não apagar antes disso.
- `novo-site`: desenvolvimento do site novo.
