import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import OrbitalRing from './OrbitalRing';

export default function FloatingPlanet({
  position = [0, 0, 0],
  radius = 0.65,
  color = '#A99ACB',
  emissive = '#160F20',
  atmosphereColor = '#EA9AB8',
  rings = 1,
  active = true,
  scale = 1,
  reducedMotion = false,
}) {
  const groupRef = useRef();
  const sphereRef = useRef();

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    if (!reducedMotion) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * 0.9 + position[0]) * 0.08;
      if (sphereRef.current) {
        sphereRef.current.rotation.y += delta * 0.18;
      }
    }
    groupRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.08);
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Core celestial body */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={active ? 0.55 : 0.15}
          roughness={0.28}
          metalness={0.15}
          transmission={0.25}
          thickness={0.6}
          transparent
          opacity={active ? 0.95 : 0.38}
        />
      </mesh>

      {/* Atmospheric rim glow */}
      <mesh>
        <sphereGeometry args={[radius * 1.18, 24, 24]} />
        <meshBasicMaterial
          color={atmosphereColor}
          transparent
          opacity={active ? 0.18 : 0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Optional orbital rings */}
      {rings >= 1 && (
        <OrbitalRing
          radius={radius * 1.55}
          tube={0.01}
          color={atmosphereColor}
          opacity={active ? 0.45 : 0.14}
          tilt={[1.15, 0.25, 0]}
          speed={0.25}
          reducedMotion={reducedMotion}
        />
      )}
      {rings >= 2 && (
        <OrbitalRing
          radius={radius * 1.95}
          tube={0.007}
          color="#C5A46D"
          opacity={active ? 0.35 : 0.1}
          tilt={[-0.95, 0.5, 0.3]}
          speed={-0.18}
          reducedMotion={reducedMotion}
        />
      )}
    </group>
  );
}
