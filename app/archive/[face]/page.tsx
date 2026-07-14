import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FACES } from '@/lib/cube';

export function generateStaticParams() {
  return FACES.filter((f) => f.href).map((f) => ({ face: f.id }));
}

export default function FacePage({ params }: { params: { face: string } }) {
  const face = FACES.find((f) => f.id === params.face && f.href);
  if (!face) notFound();

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: 'clamp(1.5rem, 5vw, 4rem)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Link href="/archive" className="plate">← The Cube</Link>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: 'var(--measure)' }}>
          <span
            className="display gold"
            style={{ fontSize: 'var(--step-3)', display: 'block' }}
          >
            {face.glyph}
          </span>
          <p className="plate" style={{ margin: '1rem 0' }}>{face.label}</p>
          <h1 className="display" style={{ fontSize: 'var(--step-2)' }}>
            {face.title}
          </h1>
          <p style={{ color: 'var(--ink-dim)', marginTop: '1.5rem' }}>
            {face.meaning}
          </p>

          {face.locked && (
            <p className="plate gold" style={{ marginTop: '2rem' }}>
              This face is still forming. Return in time.
            </p>
          )}
        </div>
      </div>

      <hr className="hairline" />
      <p className="plate" style={{ marginTop: '1.5rem' }}>
        Archive · {face.id}
      </p>
    </main>
  );
}
