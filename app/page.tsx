import Link from 'next/link';
import { POSTS } from '@/lib/posts';

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Notas sobre desenvolvimento web moderno</h1>
        <p>
          Todas as páginas deste blog são geradas em <strong>build time</strong> (Static Site
          Generation) com o App Router do Next.js — nenhuma delas roda JavaScript de busca de
          dados no navegador.
        </p>
      </section>

      <ul className="post-list">
        {POSTS.map(post => (
          <li key={post.slug} className="post-card">
            <Link href={`/posts/${post.slug}`}>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <div className="post-meta">
                <span>{new Date(post.date).toLocaleDateString('pt-br')}</span>
                <div className="tags">
                  {post.tags.map(tag => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
