import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import OrbitalRing from './OrbitalRing';

export default function CelestialPortal({
  position = [0, 0.4, 0],
  charge = 0, // 0 to 1 based on characters entered
  isOpen = false,
  hasError = false,
  reducedMotion = false,
}) {
  const groupRef = useRef();
  const coreRef = useRef();

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    const targetScale = isOpen ? 1.45 : 0.9 + charge * 0.25;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

    if (!reducedMotion) {
      groupRef.current.rotation.z += delta * (0.15 + charge * 0.45);
      if (hasError) {
        groupRef.current.position.x = position[0] + Math.sin(t * 28) * 0.08;
      } else {
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, position[0], 0.15);
      }
    }

    if (coreRef.current) {
      coreRef.current.material.opacity = isOpen ? 0.72 : 0.14 + charge * 0.35;
    }
  });

  const ringColor = hasError ? '#F87171' : isOpen ? '#C5A46D' : '#EA9AB8';

  return (
    <group ref={groupRef} position={position}>
      {/* Portal energy core */}
      <mesh ref={coreRef}>
        <circleGeometry args={[1.15, 48]} />
        <meshBasicMaterial
          color={hasError ? '#7F1D1D' : '#160F20'}
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      <OrbitalRing
        radius={1.25}
        tube={0.018}
        color={ringColor}
        opacity={0.75}
        tilt={[0.15, 0.1, 0]}
        speed={0.45}
        reducedMotion={reducedMotion}
      />
      <OrbitalRing
        radius={1.55}
        tube={0.01}
        color="#A99ACB"
        opacity={0.5}
        tilt={[-0.25, 0.2, 0]}
        speed={-0.35}
        reducedMotion={reducedMotion}
      />
      <OrbitalRing
        radius={1.85}
        tube={0.008}
        color="#C5A46D"
        opacity={0.38}
        tilt={[0.35, -0.15, 0.2]}
        speed={0.22}
        dashed
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
