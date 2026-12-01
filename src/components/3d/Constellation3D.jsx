import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import GlowingStar from './GlowingStar';
import StarConnection from './StarConnection';
import OrbitalRing from './OrbitalRing';
import { sound } from '../../utils/sound';

// Hero showcase constellation for Screen 1 (Landing)
const HERO_POINTS = [
  [0, -1.55, 0.12],
  [-0.75, -0.85, 0.18],
  [-1.32, -0.1, 0.05],
  [-1.42, 0.65, -0.05],
  [-0.95, 1.22, 0.14],
  [-0.38, 1.15, 0.2],
  [0, 0.68, 0.28],
  [0.38, 1.15, 0.2],
  [0.95, 1.22, 0.14],
  [1.42, 0.65, -0.05],
  [1.32, -0.1, 0.05],
  [0.75, -0.85, 0.18],
  [0, -0.15, 0.36],
];

const HERO_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
  [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 0],
  [6, 12],
];

export default function Constellation3D({
  mode = 'landing',
  position = [1.8, 0, 0],
  abstractStars = [],
  abstractEdges = [],
  players = [],
  pulseStarId = null,
  reducedMotion = false,
  onHeroPulse,
}) {
  const groupRef = useRef();
  const [heroPulse, setHeroPulse] = useState(0);

  useFrame(({ clock, pointer }, delta) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    if (!reducedMotion) {
      const baseRotY = Math.sin(t * 0.28) * 0.16 + pointer.x * 0.22;
      const baseRotX = Math.cos(t * 0.22) * 0.07 - pointer.y * 0.15;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        baseRotY,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        baseRotX,
        0.05
      );
      groupRef.current.position.y = position[1] + Math.sin(t * 0.7) * 0.08;
    }

    if (heroPulse > 0) {
      setHeroPulse((p) => Math.max(0, p - delta * 1.4));
    }
  });

  const handleHeroClick = () => {
    setHeroPulse(1);
    sound.playStarPulse();
    if (onHeroPulse) onHeroPulse();
  };

  const playerColorMap = useMemo(() => {
    const map = {};
    if (players[0]) map[players[0].id] = '#EA9AB8';
    if (players[1]) map[players[1].id] = '#A99ACB';
    return map;
  }, [players]);

  if (mode === 'landing') {
    return (
      <group ref={groupRef} position={position}>
        {/* Outer orbital rings */}
        <OrbitalRing
          radius={2.35}
          tube={0.006}
          color="#A99ACB"
          opacity={0.28}
          tilt={[0.6, 0.35, 0.1]}
          speed={0.08}
          reducedMotion={reducedMotion}
        />
        <OrbitalRing
          radius={2.05}
          tube={0.005}
          color="#C5A46D"
          opacity={0.22}
          tilt={[-0.45, -0.3, 0.2]}
          speed={-0.11}
          dashed
          reducedMotion={reducedMotion}
        />

        {/* Constellation connections */}
        {HERO_EDGES.map(([a, b], idx) => (
          <StarConnection
            key={idx}
            start={HERO_POINTS[a]}
            end={HERO_POINTS[b]}
            color={idx === 12 ? '#C5A46D' : '#EA9AB8'}
            opacity={0.62 + heroPulse * 0.35}
            lineWidth={1.6 + heroPulse * 1.2}
            dashed={idx === 12}
            reducedMotion={reducedMotion}
          />
        ))}

        {/* Constellation stars */}
        {HERO_POINTS.map((pt, idx) => (
          <GlowingStar
            key={idx}
            position={pt}
            color={idx === 12 ? '#F7F0EC' : '#EA9AB8'}
            size={idx === 12 ? 0.11 : 0.072}
            lit
            pulseBoost={heroPulse}
            onClick={handleHeroClick}
            reducedMotion={reducedMotion}
          />
        ))}

        {/* Floating poetic micro-labels */}
        <Html position={[1.75, 1.45, 0]} center distanceFactor={8} zIndexRange={[10, 0]}>
          <div className="celestial-pill px-3 py-1 rounded-full text-[11px] font-display tracking-wide text-[#F7F0EC]/85 whitespace-nowrap pointer-events-none select-none">
            ♥ made for two
          </div>
        </Html>
        <Html position={[-1.65, -1.25, 0.2]} center distanceFactor={8} zIndexRange={[10, 0]}>
          <div className="celestial-pill px-3 py-1 rounded-full text-[11px] font-display tracking-wide text-[#A99ACB] whitespace-nowrap pointer-events-none select-none">
            ✦ one dot closer
          </div>
        </Html>
        <Html position={[1.45, -1.65, 0]} center distanceFactor={8} zIndexRange={[10, 0]}>
          <div className="text-right pointer-events-none select-none">
            <div className="font-serif text-sm text-[#F7F0EC]/85 whitespace-nowrap">
              every right guess
            </div>
            <div className="text-[10px] font-display text-[#A99ACB]/75 whitespace-nowrap">
              brings you closer
            </div>
          </div>
        </Html>
      </group>
    );
  }

  // Gameplay mode: strictly abstract starfield (never reveals hidden picture)
  return (
    <group ref={groupRef} position={position}>
      <OrbitalRing
        radius={2.55}
        tube={0.006}
        color="#52718A"
        opacity={0.25}
        tilt={[0.45, 0.2, 0]}
        speed={0.06}
        reducedMotion={reducedMotion}
      />
      <OrbitalRing
        radius={2.15}
        tube={0.005}
        color="#C5A46D"
        opacity={0.18}
        tilt={[-0.6, 0.3, 0.15]}
        speed={-0.08}
        reducedMotion={reducedMotion}
      />

      {abstractEdges.map(([a, b], idx) => {
        const starA = abstractStars[a];
        const starB = abstractStars[b];
        if (!starA || !starB) return null;
        return (
          <StarConnection
            key={`${a}-${b}-${idx}`}
            start={starA.position}
            end={starB.position}
            color="#EA9AB8"
            opacity={0.78}
            lineWidth={1.8}
            reducedMotion={reducedMotion}
          />
        );
      })}

      {abstractStars.map((star) => (
        <GlowingStar
          key={star.id}
          position={star.position}
          lit={star.lit}
          color={star.litBy ? playerColorMap[star.litBy] || '#EA9AB8' : '#52718A'}
          size={star.lit ? 0.095 : 0.06}
          pulseBoost={pulseStarId === star.id ? 1.2 : 0}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
