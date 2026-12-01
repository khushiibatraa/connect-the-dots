import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';

export default function StarConnection({
  start,
  end,
  color = '#EA9AB8',
  opacity = 0.72,
  lineWidth = 1.6,
  dashed = false,
  reducedMotion = false,
}) {
  const lineRef = useRef();

  const points = useMemo(() => [start, end], [start, end]);

  useFrame(({ clock }) => {
    if (reducedMotion || !lineRef.current || !lineRef.current.material) return;
    const t = clock.getElapsedTime();
    lineRef.current.material.opacity = opacity * (0.85 + 0.15 * Math.sin(t * 2 + start[0]));
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      color={color}
      lineWidth={lineWidth}
      transparent
      opacity={opacity}
      dashed={dashed}
      dashSize={0.12}
      gapSize={0.08}
    />
  );
}
