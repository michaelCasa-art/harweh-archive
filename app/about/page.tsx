import Link from 'next/link';
export default function About() {
  return (
    <main style={{ minHeight: '100vh', padding: 'clamp(1.5rem,5vw,4rem)' }}>
      <Link href="/" className="plate">← Home</Link>
      <h1 className="display" style={{ fontSize: 'var(--step-2)', marginTop: '2rem' }}>About</h1>
    </main>
  );
}
