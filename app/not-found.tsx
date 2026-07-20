import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="page">
      <div className="not-found">
        <h1>404</h1>
        <p>Post não encontrado.</p>
        <Link href="/" className="back-link">← Voltar para o início</Link>
      </div>
    </main>
  );
}
