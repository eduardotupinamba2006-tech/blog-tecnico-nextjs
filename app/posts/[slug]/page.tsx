import { notFound } from 'next/navigation';
import Link from 'next/link';
import { POSTS, getPostBySlug } from '@/lib/posts';

export function generateStaticParams() {
  return POSTS.map(post => ({ slug: post.slug }));
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="page post-page">
      <Link href="/" className="back-link">← Voltar</Link>
      <article>
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>{new Date(post.date).toLocaleDateString('pt-br')}</span>
          <div className="tags">
            {post.tags.map(tag => (
              <span key={tag} className="tag-pill">{tag}</span>
            ))}
          </div>
        </div>
        {post.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </article>
    </main>
  );
}
