import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import StarField from './StarField';
import ShootingStar from './ShootingStar';
import CosmicParticles from './CosmicParticles';
import Constellation3D from './Constellation3D';
import CelestialOrrery from './CelestialOrrery';
import CelestialPortal from './CelestialPortal';
import FloatingPlanet from './FloatingPlanet';
import RevealScene from './RevealScene';

function CameraRig({ screen, reducedMotion }) {
  const { camera } = useThree();
  const targetPos = useMemo(() => {
    switch (screen) {
      case 'landing':
        return new THREE.Vector3(0, 0, 6.2);
      case 'create':
        return new THREE.Vector3(0, 0.2, 6.8);
      case 'join':
        return new THREE.Vector3(0, 0.2, 5.8);
      case 'waiting':
        return new THREE.Vector3(0, 0.1, 6.0);
      case 'answering':
        return new THREE.Vector3(0, 0.2, 7.0);
      case 'playing':
        return new THREE.Vector3(0, 0, 6.4);
      case 'reveal':
      case 'results':
        return new THREE.Vector3(0, 0.15, 5.8);
      default:
        return new THREE.Vector3(0, 0, 6.2);
    }
  }, [screen]);

  useFrame(({ pointer }) => {
    if (reducedMotion) {
      camera.position.copy(targetPos);
      camera.lookAt(0, 0, 0);
      return;
    }
    const desiredX = targetPos.x + pointer.x * 0.22;
    const desiredY = targetPos.y + pointer.y * 0.14;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, desiredX, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, desiredY, 0.045);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetPos.z, 0.045);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function CosmicScene({
  screen,
  roomState,
  portalCharge = 0,
  portalOpen = false,
  portalError = false,
  pulseStarId = null,
  isMobile = false,
}) {
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglSupported(checkWebGLSupport());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (!webglSupported) {
    return (
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 72% 38%, rgba(234,154,184,0.16), transparent 45%), radial-gradient(circle at 22% 72%, rgba(169,154,203,0.14), transparent 50%), linear-gradient(160deg, #0C101B 0%, #160F20 55%, #182638 100%)',
        }}
      />
    );
  }

  const playersCount = roomState?.players?.length || 1;
  const bothPresent = playersCount >= 2;
  const bothReady = bothPresent && roomState?.players?.every((p) => p.ready);

  return (
    <div className="fixed inset-0 z-0 pointer-events-auto">
      {/* Subtle atmospheric nebula backdrop behind WebGL */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 74% 42%, rgba(234,154,184,0.11) 0%, transparent 45%), radial-gradient(circle at 18% 75%, rgba(169,154,203,0.11) 0%, transparent 48%), radial-gradient(circle at 50% 50%, #160F20 0%, #0C101B 100%)',
        }}
      />

      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <CameraRig screen={screen} reducedMotion={reducedMotion} />

          <ambientLight intensity={0.45} color="#A99ACB" />
          <pointLight position={[5, 4, 5]} intensity={1.4} color="#EA9AB8" />
          <pointLight position={[-5, -3, 3]} intensity={0.9} color="#C5A46D" />

          <StarField
            count={isMobile ? 220 : 420}
            reducedMotion={reducedMotion}
            dimmed={screen === 'reveal'}
          />
          <ShootingStar reducedMotion={reducedMotion} />
          <CosmicParticles
            count={isMobile ? 45 : 95}
            reducedMotion={reducedMotion}
            color={screen === 'reveal' ? '#C5A46D' : '#A99ACB'}
          />

          {/* Screen 1: Astronomical Celestial Orrery */}
          {screen === 'landing' && (
            <group scale={isMobile ? 0.65 : 1}>
              <CelestialOrrery
                position={isMobile ? [1.6, 2.2, -1.5] : [1.85, 0.05, 0]}
                reducedMotion={reducedMotion}
              />
            </group>
          )}

          {/* Screen 3: Join Celestial Portal */}
          {screen === 'join' && (
            <CelestialPortal
              position={[0, 0.35, -0.8]}
              charge={portalCharge}
              isOpen={portalOpen}
              hasError={portalError}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Screen 4: Waiting Lobby — Two Orbiting Planets */}
          {screen === 'waiting' && (
            <group position={[0, 0.3, -0.5]}>
              <FloatingPlanet
                position={[bothPresent ? -1.15 : -1.45, 0.1, 0]}
                radius={0.55}
                color="#EA9AB8"
                emissive="#4A1936"
                atmosphereColor="#EA9AB8"
                rings={1}
                active
                scale={bothReady ? 1.12 : 1}
                reducedMotion={reducedMotion}
              />
              <FloatingPlanet
                position={[bothPresent ? 1.15 : 1.45, 0.1, 0]}
                radius={0.55}
                color="#A99ACB"
                emissive="#241B40"
                atmosphereColor="#A99ACB"
                rings={bothPresent ? 1 : 0}
                active={bothPresent}
                scale={bothReady ? 1.12 : bothPresent ? 1 : 0.85}
                reducedMotion={reducedMotion}
              />
            </group>
          )}

          {/* Screen 6: Main Gameplay — Abstract Starfield */}
          {screen === 'playing' && roomState && (
            <Constellation3D
              mode="playing"
              position={isMobile ? [0, -1.35, -1.0] : [1.65, 0.05, 0]}
              abstractStars={roomState.abstractStars || []}
              abstractEdges={roomState.abstractEdges || []}
              players={roomState.players || []}
              pulseStarId={pulseStarId}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Screen 7 & 8: Grand Reveal & Results */}
          {(screen === 'reveal' || screen === 'results') && roomState?.revealData && (
            <RevealScene
              revealData={roomState.revealData}
              position={screen === 'results' ? [isMobile ? 0 : 1.85, 0.1, -0.4] : [0, 0.25, 0]}
              reducedMotion={reducedMotion}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
