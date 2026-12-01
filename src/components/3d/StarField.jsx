import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Instanced 3D starfield with depth, gentle twinkling, and subtle parallax.
 */
export default function StarField({ count = 420, reducedMotion = false, dimmed = false }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const stars = useMemo(() => {
    const colors = [
      new THREE.Color('#F7F0EC'),
      new THREE.Color('#EA9AB8'),
      new THREE.Color('#A99ACB'),
      new THREE.Color('#C5A46D'),
      new THREE.Color('#9BB5CE'),
    ];

    return Array.from({ length: count }, (_, i) => {
      const r = 10 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      const z = -Math.abs(r * Math.cos(phi)) - 2;
      return {
        pos: [x, y, z],
        baseScale: 0.025 + Math.random() * 0.055,
        speed: 0.6 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        color: colors[i % colors.length],
      };
    });
  }, [count]);

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();

    if (!reducedMotion) {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        pointer.x * 0.06,
        0.03
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -pointer.y * 0.04,
        0.03
      );
    }

    const dimFactor = dimmed ? 0.55 : 1;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = reducedMotion
        ? 1
        : 0.65 + 0.45 * Math.sin(t * s.speed + s.phase);
      const scale = s.baseScale * twinkle * dimFactor;
      dummy.position.set(s.pos[0], s.pos[1], s.pos[2]);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, s.color);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} key={count} args={[null, null, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial toneMapped={false} transparent opacity={0.92} />
    </instancedMesh>
  );
}
