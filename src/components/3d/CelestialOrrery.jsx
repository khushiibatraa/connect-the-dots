import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import GlowingStar from './GlowingStar';
import { sound } from '../../utils/sound';

export default function CelestialOrrery({
  position = [1.85, 0.05, 0],
  reducedMotion = false,
}) {
  const rootRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const orbARef = useRef();
  const orbBRef = useRef();
  const rippleRef = useRef();

  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [tetherPts, setTetherPts] = useState([
    [-0.95, 0, 0],
    [0.95, 0, 0],
  ]);

  // Subtle ecliptic dust ring
  const dustPositions = useMemo(() => {
    const count = 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
      const r = 1.45 + (Math.random() - 0.5) * 0.55;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.14;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    return arr;
  }, []);

  // Small star beads pinned to the outer armillary ring
  const ringBeads = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.95, Math.sin(a) * 1.95, 0]);
    }
    return pts;
  }, []);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime();

    if (rootRef.current && !reducedMotion) {
      rootRef.current.position.y = position[1] + Math.sin(t * 0.65) * 0.08;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.28 + Math.sin(t * 0.25) * 0.12,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointer.y * 0.16 + 0.18,
        0.045
      );
    }

    if (!reducedMotion) {
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.12;
      if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.09;
      if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.08;

      // Twin orbs orbiting each other around the central star
      const orbitAngle = t * 0.48;
      const r = hovered ? 1.02 : 0.94;
      const ax = Math.cos(orbitAngle) * r;
      const ay = Math.sin(orbitAngle) * 0.36;
      const az = Math.sin(orbitAngle) * r * 0.65;

      const bx = -ax;
      const by = -ay;
      const bz = -az;

      if (orbARef.current) orbARef.current.position.set(ax, ay, az);
      if (orbBRef.current) orbBRef.current.position.set(bx, by, bz);
      setTetherPts([
        [ax, ay, az],
        [bx, by, bz],
      ]);
    }

    if (pulse > 0) {
      const next = pulse + delta * 1.25;
      setPulse(next >= 1 ? 0 : next);
    }

    if (rippleRef.current) {
      if (pulse > 0) {
        rippleRef.current.visible = true;
        const s = 0.6 + pulse * 2.1;
        rippleRef.current.scale.set(s, s, s);
        rippleRef.current.material.opacity = (1 - pulse) * 0.55;
      } else {
        rippleRef.current.visible = false;
      }
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setPulse(0.01);
    sound.playStarPulse();
  };

  const pulseStrength = pulse > 0 ? Math.sin(pulse * Math.PI) : 0;

  return (
    <group ref={rootRef} position={position}>
      {/* Invisible interaction sphere */}
      <mesh
        visible={false}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={handleClick}
      >
        <sphereGeometry args={[1.95, 16, 16]} />
        <meshBasicMaterial />
      </mesh>

      {/* Central Starlight Core */}
      <GlowingStar
        position={[0, 0, 0]}
        size={0.14}
        color="#C5A46D"
        lit
        pulseBoost={pulseStrength * 1.1}
        reducedMotion={reducedMotion}
      />

      {/* Delicate dashed tether between the two orbiting celestial bodies */}
      <Line
        points={tetherPts}
        color="#EA9AB8"
        lineWidth={1.1}
        transparent
        opacity={0.45 + pulseStrength * 0.35}
        dashed
        dashSize={0.09}
        gapSize={0.07}
      />

      {/* Twin Orbiting Celestial Bodies (Two Explorers) */}
      <group ref={orbARef} position={[0.94, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.16, 28, 28]} />
          <meshStandardMaterial
            color="#EA9AB8"
            emissive="#EA9AB8"
            emissiveIntensity={0.45 + pulseStrength * 0.4}
            roughness={0.22}
            metalness={0.15}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.25, 20, 20]} />
          <meshBasicMaterial
            color="#EA9AB8"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      <group ref={orbBRef} position={[-0.94, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.15, 28, 28]} />
          <meshStandardMaterial
            color="#A99ACB"
            emissive="#A99ACB"
            emissiveIntensity={0.45 + pulseStrength * 0.4}
            roughness={0.22}
            metalness={0.15}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.24, 20, 20]} />
          <meshBasicMaterial
            color="#A99ACB"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Armillary / Astrolabe Orbital Rings */}
      <group rotation={[1.05, 0.28, 0.15]}>
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.55, 0.009, 14, 120]} />
          <meshStandardMaterial
            color="#C5A46D"
            emissive="#C5A46D"
            emissiveIntensity={0.28 + pulseStrength * 0.35}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
      </group>

      <group rotation={[-0.85, 0.45, -0.22]}>
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[1.95, 0.007, 14, 120]} />
            <meshBasicMaterial
              color="#A99ACB"
              transparent
              opacity={0.42}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {ringBeads.map((pt, idx) => (
            <GlowingStar
              key={idx}
              position={pt}
              size={0.032}
              color={idx % 2 === 0 ? '#F7F0EC' : '#EA9AB8'}
              lit
              pulseBoost={pulseStrength * 0.6}
              reducedMotion={reducedMotion}
            />
          ))}
        </group>
      </group>

      <group rotation={[0.25, 0.1, 0.4]}>
        <mesh ref={ring3Ref}>
          <torusGeometry args={[2.28, 0.005, 12, 96]} />
          <meshBasicMaterial
            color="#EA9AB8"
            transparent
            opacity={0.24}
            wireframe
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Ecliptic stardust halo */}
      <points rotation={[0.28, 0, -0.15]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={180}
            array={dustPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.028}
          color="#F7F0EC"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      {/* Click harmonic pulse ring */}
      <mesh ref={rippleRef} visible={false}>
        <torusGeometry args={[1.0, 0.012, 12, 64]} />
        <meshBasicMaterial
          color="#C5A46D"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Poetic floating micro-labels */}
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
