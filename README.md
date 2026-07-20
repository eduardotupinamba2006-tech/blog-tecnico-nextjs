# Blog Técnico — Next.js (App Router + SSG)

Blog técnico com múltiplos posts, gerado **inteiramente em tempo de build** (Static Site Generation) usando o **App Router** do Next.js.

## Como funciona

- **`lib/posts.ts`** contém os dados dos posts (título, conteúdo, data, tags) como um array TypeScript — simula o que normalmente viria de um CMS ou arquivos Markdown.
- **`app/page.tsx`** é um **React Server Component** (padrão no App Router): ele lê `POSTS` diretamente, sem `useEffect`/`useState` nem chamadas de API no navegador, e o Next.js já entrega o HTML pronto.
- **`app/posts/[slug]/page.tsx`** é uma *rota dinâmica*. A função `generateStaticParams()` diz ao Next.js, em build time, **quais slugs existem** (`ssg-vs-ssr-vs-csr`, `app-router-vs-pages-router`, etc.) — e o Next.js gera uma página HTML estática para cada um deles antecipadamente, em vez de montar a página sob demanda a cada visita.
- Se alguém acessa um slug que não existe, `notFound()` redireciona para `app/not-found.tsx`, uma página 404 customizada.
- Como todo o conteúdo é conhecido em build time, o resultado final poderia ser hospedado até em um servidor puramente estático (sem Node.js rodando) — é a mesma ideia por trás de sites como blogs e documentações que usam Next.js apenas para gerar HTML otimizado.

## Funcionalidades
- Listagem de posts na home
- Página individual por post via rota dinâmica `/posts/[slug]`
- Geração estática (SSG) de todas as páginas em build time
- Página 404 customizada

## Tecnologias
- Next.js 15 (App Router)
- React Server Components
- TypeScript

## Como rodar
```bash
npm install
npm run dev
```

Para gerar a versão estática de produção:
```bash
npm run build
npm start
```
