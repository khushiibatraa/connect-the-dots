import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ShootingStar({ reducedMotion = false }) {
  const groupRef = useRef();
  const [state] = useState(() => ({
    active: false,
    nextSpawn: 2.5,
    progress: 0,
    start: new THREE.Vector3(),
    end: new THREE.Vector3(),
  }));

  useFrame(({ clock }, delta) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.getElapsedTime();

    if (!state.active) {
      if (t >= state.nextSpawn) {
        state.active = true;
        state.progress = 0;
        const startX = -8 + Math.random() * 14;
        const startY = 3 + Math.random() * 5;
        const z = -8 - Math.random() * 6;
        state.start.set(startX, startY, z);
        state.end.set(startX + 7 + Math.random() * 4, startY - 4 - Math.random() * 3, z);
        groupRef.current.visible = true;
      } else {
        groupRef.current.visible = false;
      }
      return;
    }

    state.progress += delta * 1.45;
    if (state.progress >= 1) {
      state.active = false;
      state.nextSpawn = t + 4 + Math.random() * 6;
      groupRef.current.visible = false;
      return;
    }

    groupRef.current.position.lerpVectors(state.start, state.end, state.progress);
    const dir = new THREE.Vector3().subVectors(state.end, state.start).normalize();
    const angle = Math.atan2(dir.y, dir.x);
    groupRef.current.rotation.z = angle;
    const fade = Math.sin(state.progress * Math.PI);
    groupRef.current.scale.set(1 + fade * 0.6, fade, 1);
  });

  return (
    <group ref={groupRef} visible={false}>
      <mesh>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#F7F0EC" toneMapped={false} />
      </mesh>
      <mesh position={[-0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.028, 0.9, 8]} />
        <meshBasicMaterial
          color="#EA9AB8"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
