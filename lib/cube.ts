/* ============================================================
   THE CUBE — not a logo, the operating system.
   Six faces. Each leads somewhere. One never opens.
   ============================================================ */

export type Face = {
  id: string;
  label: string;         // plate text
  title: string;         // what it is
  href: string | null;   // null = inaccessible face
  glyph: string;         // a mark, not decoration — a memory of the face
  meaning: string;       // narrative purpose (non-negotiable: cube always has meaning)
  locked?: boolean;      // unlocks over time
  sealed?: boolean;      // the one face that never opens
};

// Order matters: [ +X, -X, +Y, -Y, +Z, -Z ] to match BoxGeometry material order
export const FACES: Face[] = [
  {
    id: 'field-notes',
    label: 'I / Fragments',
    title: 'Field Notes',
    href: '/archive/field-notes',
    glyph: '⌁',
    meaning: 'Creative archaeology — thoughts caught before they finish forming.',
  },
  {
    id: 'code-room',
    label: 'II / Voice',
    title: 'Code Room',
    href: '/archive/code-room',
    glyph: '◈',
    meaning: 'The closest thing to sitting across from Harweh. Nothing disappears.',
  },
  {
    id: 'vault',
    label: 'III / Residue',
    title: 'The Vault',
    href: '/archive/vault',
    glyph: '▣',
    meaning: 'Demos, discarded artwork, abandoned ideas. Nothing is deleted.',
  },
  {
    id: 'decode',
    label: 'IV / After',
    title: 'Decode',
    href: '/archive/decode',
    glyph: '❖',
    meaning: 'Explanation, but only after enough time has passed. Mystery first.',
    locked: true,
  },
  {
    id: 'timeline',
    label: 'V / Passage',
    title: 'Timeline',
    href: '/archive/timeline',
    glyph: '⌖',
    meaning: 'The record of evolution. Not a highlight reel.',
  },
  {
    id: 'sealed',
    label: 'VI / —',
    title: 'Sealed Face',
    href: null,
    glyph: '□',
    meaning: 'Its purpose changes over time. It has not opened yet.',
    sealed: true,
  },
];
