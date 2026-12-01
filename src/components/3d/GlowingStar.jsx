import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function GlowingStar({
  position = [0, 0, 0],
  color = '#EA9AB8',
  size = 0.085,
  lit = true,
  pulseBoost = 0,
  onClick,
  reducedMotion = false,
}) {
  const groupRef = useRef();
  const haloRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const basePulse = reducedMotion ? 1 : 1 + 0.14 * Math.sin(t * 2.4 + position[0] * 3);
    const hoverScale = hovered ? 1.38 : 1;
    const boostScale = 1 + pulseBoost * 0.6;
    const targetScale = (lit ? 1 : 0.62) * basePulse * hoverScale * boostScale;

    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.14
    );

    if (haloRef.current) {
      haloRef.current.material.opacity = lit
        ? hovered
          ? 0.55
          : 0.32 + pulseBoost * 0.35
        : hovered
        ? 0.25
        : 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = onClick ? 'pointer' : 'auto';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
    >
      {/* Core starlight sphere */}
      <mesh>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial
          color={lit ? '#F7F0EC' : '#52718A'}
          toneMapped={false}
        />
      </mesh>

      {/* Colored inner aura */}
      <mesh>
        <sphereGeometry args={[size * 1.75, 16, 16]} />
        <meshBasicMaterial
          color={lit ? color : '#52718A'}
          transparent
          opacity={lit ? 0.65 : 0.25}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Soft outer bloom halo */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[size * 3.4, 16, 16]} />
        <meshBasicMaterial
          color={lit ? color : '#A99ACB'}
          transparent
          opacity={lit ? 0.32 : 0.1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
