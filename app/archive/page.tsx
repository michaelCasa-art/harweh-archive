'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import Link from 'next/link';
import { FACES, type Face } from '@/lib/cube';

// R3F must not SSR
const Cube = dynamic(() => import('@/components/Cube'), { ssr: false });

export default function ArchiveHome() {
  const [active, setActive] = useState<Face | null>(null);

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* top plate */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          padding: '2rem clamp(1.5rem, 5vw, 4rem)',
        }}
      >
        <Link href="/" className="plate">← The Harweh Archive</Link>
        <span className="plate">The Cube · Index 000</span>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) minmax(280px, 380px)',
          gap: '2rem',
          alignItems: 'stretch',
          padding: '0 clamp(1.5rem, 5vw, 4rem) 2rem',
        }}
      >
        {/* CUBE STAGE */}
        <section
          style={{
            position: 'relative',
            minHeight: '60vh',
            border: '1px solid var(--line)',
            background:
              'radial-gradient(120% 90% at 50% 40%, #1B1B16 0%, #14140F 70%)',
          }}
        >
          <p
            className="display"
            style={{
              position: 'absolute',
              top: '2rem',
              left: '2rem',
              fontSize: 'var(--step-1)',
              maxWidth: '18ch',
              color: 'var(--ink-dim)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            Every face leads somewhere.
            <br />
            <span className="gold">One never opens.</span>
          </p>

          <Cube />

          <p
            className="plate"
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: 0.6,
              pointerEvents: 'none',
            }}
          >
            drag to turn · tap a face to enter
          </p>
        </section>

        {/* LEGEND */}
        <aside
          style={{
            display: 'flex',
            flexDirection: 'column',
            borderTop: '1px solid var(--line)',
          }}
        >
          {FACES.map((face) => {
            const disabled = !face.href;
            const inner = (
              <div
                onMouseEnter={() => setActive(face)}
                onMouseLeave={() => setActive(null)}
                style={{
                  padding: '1.15rem 0.25rem',
                  borderBottom: '1px solid var(--line)',
                  display: 'grid',
                  gridTemplateColumns: '2.5rem 1fr',
                  gap: '0.75rem',
                  alignItems: 'baseline',
                  opacity: disabled ? 0.4 : 1,
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  transition: 'padding-left 0.3s ease, color 0.3s ease',
                  paddingLeft: active?.id === face.id ? '0.9rem' : '0.25rem',
                  color: active?.id === face.id ? 'var(--gold)' : 'var(--ink)',
                }}
              >
                <span
                  className="display"
                  style={{ fontSize: '1.6rem', lineHeight: 1 }}
                >
                  {face.glyph}
                </span>
                <span>
                  <span
                    className="display"
                    style={{ fontSize: 'var(--step-1)', display: 'block' }}
                  >
                    {face.title}
                  </span>
                  <span className="plate" style={{ display: 'block', marginTop: '0.35rem' }}>
                    {face.sealed ? 'sealed · —' : face.locked ? 'unlocks in time' : 'open'}
                  </span>
                  <span
                    style={{
                      fontSize: 'var(--step--1)',
                      color: 'var(--ink-dim)',
                      display: 'block',
                      marginTop: '0.4rem',
                      lineHeight: 1.4,
                    }}
                  >
                    {face.meaning}
                  </span>
                </span>
              </div>
            );

            return face.href ? (
              <Link key={face.id} href={face.href}>{inner}</Link>
            ) : (
              <div key={face.id}>{inner}</div>
            );
          })}
        </aside>
      </div>
    </main>
  );
}
