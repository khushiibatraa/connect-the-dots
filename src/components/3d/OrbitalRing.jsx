import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function OrbitalRing({
  radius = 2.4,
  tube = 0.008,
  color = '#C5A46D',
  opacity = 0.35,
  tilt = [0.4, 0.2, 0],
  speed = 0.12,
  dashed = false,
  reducedMotion = false,
}) {
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (reducedMotion || !ringRef.current) return;
    ringRef.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <mesh ref={ringRef}>
        <torusGeometry args={[radius, tube, 12, dashed ? 48 : 96]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={opacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          wireframe={dashed}
        />
      </mesh>
    </group>
  );
}
