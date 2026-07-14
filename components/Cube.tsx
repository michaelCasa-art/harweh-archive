'use client';

import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { FACES, type Face } from '@/lib/cube';

/* Build a canvas texture for a face: glyph + title, stone plate look */
function useFaceTexture(face: Face, hovered: boolean) {
  return useMemo(() => {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d')!;

    // surface
    ctx.fillStyle = face.sealed ? '#101010' : hovered ? '#211f19' : '#1B1B16';
    ctx.fillRect(0, 0, size, size);

    // engraved border
    ctx.strokeStyle = face.sealed ? '#2a2a2a' : hovered ? '#B8975A' : '#3A3A33';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, size - 56, size - 56);

    // glyph
    ctx.fillStyle = face.sealed ? '#333' : hovered ? '#B8975A' : '#E8E4D9';
    ctx.font = '180px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(face.glyph, size / 2, size / 2 - 30);

    // plate label
    ctx.fillStyle = face.sealed ? '#444' : '#6E6B62';
    ctx.font = '28px monospace';
    ctx.fillText(face.label.toUpperCase(), size / 2, size / 2 + 90);

    // title
    ctx.fillStyle = face.sealed ? '#555' : hovered ? '#E8E4D9' : '#9B978C';
    ctx.font = '38px serif';
    ctx.fillText(face.title, size / 2, size / 2 + 140);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }, [face, hovered]);
}

function FaceMaterial({
  face,
  hovered,
  attach,
}: {
  face: Face;
  hovered: boolean;
  attach: string;
}) {
  const tex = useFaceTexture(face, hovered);
  return (
    <meshStandardMaterial
      attach={attach}
      map={tex}
      roughness={0.85}
      metalness={face.sealed ? 0.1 : 0.35}
    />
  );
}

function CubeMesh() {
  const group = useRef<THREE.Group>(null);
  const [hoveredFace, setHoveredFace] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const router = useRouter();

  // slow ambient rotation unless the user is dragging
  useFrame((_, delta) => {
    if (group.current && !dragging && hoveredFace === null) {
      group.current.rotation.y += delta * 0.15;
      group.current.rotation.x += delta * 0.04;
    }
  });

  // pointer drag to orbit
  const last = useRef({ x: 0, y: 0 });
  const onDown = (e: ThreeEvent<PointerEvent>) => {
    setDragging(true);
    last.current = { x: e.clientX, y: e.clientY };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging || !group.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    group.current.rotation.y += dx * 0.008;
    group.current.rotation.x += dy * 0.008;
    last.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = () => setDragging(false);

  const handleClick = (face: Face) => {
    if (dragging) return;
    if (face.href) router.push(face.href);
  };

  return (
    <group
      ref={group}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      rotation={[0.3, 0.5, 0]}
    >
      <RoundedBox args={[2.2, 2.2, 2.2]} radius={0.04} smoothness={4} castShadow>
        {FACES.map((face, i) => (
          <FaceMaterial
            key={face.id}
            face={face}
            hovered={hoveredFace === i}
            attach={`material-${i}`}
          />
        ))}
      </RoundedBox>

      {/* transparent hit-planes per face for hover/click, aligned to box faces */}
      {FACES.map((face, i) => {
        const pos: [number, number, number][] = [
          [1.12, 0, 0], [-1.12, 0, 0],
          [0, 1.12, 0], [0, -1.12, 0],
          [0, 0, 1.12], [0, 0, -1.12],
        ];
        const rot: [number, number, number][] = [
          [0, Math.PI / 2, 0], [0, -Math.PI / 2, 0],
          [-Math.PI / 2, 0, 0], [Math.PI / 2, 0, 0],
          [0, 0, 0], [0, Math.PI, 0],
        ];
        return (
          <mesh
            key={face.id}
            position={pos[i]}
            rotation={rot[i]}
            onPointerOver={(e) => { e.stopPropagation(); setHoveredFace(i); document.body.style.cursor = face.href ? 'pointer' : 'not-allowed'; }}
            onPointerOut={() => { setHoveredFace(null); document.body.style.cursor = 'auto'; }}
            onClick={(e) => { e.stopPropagation(); handleClick(face); }}
          >
            <planeGeometry args={[2.2, 2.2]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Cube({ onFaceInfo }: { onFaceInfo?: (f: Face | null) => void }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', touchAction: 'none' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <directionalLight position={[-5, -2, -3]} intensity={0.3} color="#B8975A" />
      <CubeMesh />
    </Canvas>
  );
}
