export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  tags: string[];
}

export const POSTS: Post[] = [
  {
    slug: 'ssg-vs-ssr-vs-csr',
    title: 'SSG, SSR e CSR: qual escolher?',
    excerpt: 'Entenda as diferenças entre geração estática, renderização no servidor e no cliente.',
    date: '2026-01-10',
    tags: ['Next.js', 'Performance'],
    content: [
      'Static Site Generation (SSG) gera o HTML de cada página em tempo de build, então o servidor apenas entrega arquivos prontos — é o mais rápido possível, mas os dados ficam "congelados" até o próximo build.',
      'Server-Side Rendering (SSR) gera o HTML a cada requisição, no servidor. É mais lento que SSG, mas permite mostrar dados sempre atualizados.',
      'Client-Side Rendering (CSR) entrega um HTML quase vazio e o JavaScript no navegador busca os dados e monta a página. É o modelo clássico de SPA.',
      'Este blog que você está lendo é gerado com SSG: o Next.js roda generateStaticParams() em build time para pré-renderizar cada post como HTML estático.',
    ],
  },
  {
    slug: 'app-router-vs-pages-router',
    title: 'App Router vs Pages Router no Next.js',
    excerpt: 'O que muda entre o novo App Router e o Pages Router tradicional.',
    date: '2026-01-15',
    tags: ['Next.js', 'React'],
    content: [
      'O App Router (pasta app/) introduziu React Server Components como padrão: cada componente roda no servidor a menos que tenha "use client" no topo do arquivo.',
      'Isso significa que buscar dados pode ser feito diretamente dentro do componente, com async/await, sem hooks como useEffect + useState.',
      'O Pages Router (pasta pages/) usa funções especiais como getStaticProps e getServerSideProps para buscar dados antes de renderizar.',
      'Ambos coexistem no Next.js atual, mas o App Router é a direção recomendada para novos projetos.',
    ],
  },
  {
    slug: 'react-server-components',
    title: 'Entendendo React Server Components',
    excerpt: 'Componentes que rodam apenas no servidor e nunca chegam ao bundle do navegador.',
    date: '2026-01-22',
    tags: ['React', 'Server Components'],
    content: [
      'Um Server Component é executado apenas no servidor (ou em build time, no caso de SSG) e nunca é enviado como JavaScript para o navegador.',
      'Isso reduz o tamanho do bundle: bibliotecas pesadas usadas só para formatar dados, por exemplo, não pesam no cliente.',
      'Para interatividade (useState, onClick, etc.) é preciso marcar o componente com a diretiva "use client" no topo do arquivo, transformando-o em um Client Component tradicional.',
      'A prática recomendada é manter Client Components pequenos e nas "folhas" da árvore de componentes, deixando o máximo possível como Server Component.',
    ],
  },
  {
    slug: 'otimizacao-de-imagens-next',
    title: 'Otimização automática de imagens no Next.js',
    excerpt: 'Como o componente Image evita carregar imagens maiores que o necessário.',
    date: '2026-02-02',
    tags: ['Next.js', 'Performance'],
    content: [
      'O componente next/image redimensiona e comprime imagens automaticamente, servindo o tamanho certo para cada dispositivo.',
      'Ele também aplica lazy loading por padrão: imagens fora da tela só carregam quando o usuário rola até elas.',
      'Formatos modernos como WebP e AVIF são usados automaticamente quando o navegador suporta, reduzindo o peso da página sem esforço manual.',
    ],
  },
  {
    slug: 'cache-no-next-js',
    title: 'Como funciona o cache no Next.js',
    excerpt: 'As diferentes camadas de cache: fetch, rota e dados do React.',
    date: '2026-02-10',
    tags: ['Next.js', 'Cache'],
    content: [
      'O Next.js armazena em cache o resultado de chamadas fetch() feitas dentro de Server Components por padrão, reaproveitando a resposta em builds e requisições futuras.',
      'Também existe o Full Route Cache, que guarda o HTML e o payload de rotas inteiras geradas estaticamente.',
      'É possível controlar esse comportamento com opções como { cache: "no-store" } em fetch(), ou revalidate para expirar o cache após um tempo definido.',
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find(p => p.slug === slug);
}
