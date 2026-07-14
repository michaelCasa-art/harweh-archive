import Link from 'next/link';
export default function Music() {
  return (
    <main style={{ minHeight: '100vh', padding: 'clamp(1.5rem,5vw,4rem)' }}>
      <Link href="/" className="plate">← Home</Link>
      <h1 className="display" style={{ fontSize: 'var(--step-2)', marginTop: '2rem' }}>
        Songs organized by worlds, not by date.
      </h1>
      <p style={{ color: 'var(--ink-dim)', marginTop: '1rem' }}>
        Each project is a chapter inside a larger universe.
      </p>
    </main>
  );
}
