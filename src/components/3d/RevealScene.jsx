import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import GlowingStar from './GlowingStar';
import StarConnection from './StarConnection';
import OrbitalRing from './OrbitalRing';

export default function RevealScene({
  revealData,
  position = [0, 0.2, 0],
  reducedMotion = false,
}) {
  const groupRef = useRef();
  const [visibleSteps, setVisibleSteps] = useState(0);

  const points = revealData?.points || [];
  const edges = revealData?.edges || [];
  const unlocked = Boolean(revealData?.unlocked);

  useEffect(() => {
    setVisibleSteps(0);
    if (!points.length) return;
    const total = points.length + edges.length;
    const interval = setInterval(() => {
      setVisibleSteps((prev) => {
        if (prev >= total) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, reducedMotion ? 10 : 120);
    return () => clearInterval(interval);
  }, [points.length, edges.length, reducedMotion]);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      Math.sin(t * 0.35) * 0.2 + pointer.x * 0.25,
      0.04
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointer.y * 0.12,
      0.04
    );
  });

  const starColor = unlocked ? '#EA9AB8' : '#A99ACB';
  const edgeColor = unlocked ? '#C5A46D' : '#52718A';

  return (
    <group ref={groupRef} position={position}>
      {unlocked && (
        <>
          <OrbitalRing
            radius={2.5}
            tube={0.008}
            color="#C5A46D"
            opacity={0.42}
            tilt={[0.45, 0.2, 0]}
            speed={0.14}
            reducedMotion={reducedMotion}
          />
          <OrbitalRing
            radius={2.85}
            tube={0.005}
            color="#EA9AB8"
            opacity={0.28}
            tilt={[-0.35, -0.25, 0.1]}
            speed={-0.1}
            reducedMotion={reducedMotion}
          />
        </>
      )}

      {edges.map(([a, b], idx) => {
        if (idx >= Math.max(0, visibleSteps - points.length)) return null;
        if (!points[a] || !points[b]) return null;
        return (
          <StarConnection
            key={`edge-${idx}`}
            start={points[a]}
            end={points[b]}
            color={edgeColor}
            opacity={unlocked ? 0.88 : 0.45}
            lineWidth={unlocked ? 2.2 : 1.3}
            reducedMotion={reducedMotion}
          />
        );
      })}

      {points.map((pt, idx) => {
        if (idx > visibleSteps) return null;
        return (
          <GlowingStar
            key={`star-${idx}`}
            position={pt}
            color={starColor}
            size={unlocked ? 0.092 : 0.072}
            lit={unlocked || idx % 2 === 0}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </group>
  );
}
