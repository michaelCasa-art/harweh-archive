import Link from 'next/link';

export default function Home() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.5rem, 5vw, 4rem)',
      }}
    >
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span className="plate">HARWEH</span>
        <nav style={{ display: 'flex', gap: '2rem' }}>
          <Link href="/music" className="plate">Music</Link>
          <Link href="/about" className="plate">About</Link>
          <Link href="/archive" className="plate gold">Archive</Link>
        </nav>
      </header>

      <section style={{ maxWidth: 'var(--measure)' }}>
        <p className="plate" style={{ marginBottom: '1.5rem' }}>
          Est. — · A living archive
        </p>
        <h1
          className="display"
          style={{ fontSize: 'var(--step-3)', marginBottom: '1.5rem' }}
        >
          Every song is a room.
          <br />
          Every room leaves a <span className="gold">code.</span>
        </h1>
        <p style={{ color: 'var(--ink-dim)', maxWidth: '52ch' }}>
          Not a website. An archive of a world in progress — its music, its
          fragments, its abandoned ideas. Nothing here is deleted. Everything
          becomes history.
        </p>
      </section>

      <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Link
          href="/archive"
          className="display"
          style={{
            fontSize: 'var(--step-1)',
            borderBottom: '1px solid var(--gold)',
            paddingBottom: '0.2rem',
          }}
        >
          Enter the Cube →
        </Link>
        <span className="plate">Scroll · listen · return</span>
      </footer>
    </main>
  );
}
