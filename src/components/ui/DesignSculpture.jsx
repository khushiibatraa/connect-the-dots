import React from 'react';

export const DESIGN_OPTIONS = [
  { id: 'heart', name: 'Blooming Heart', tagline: 'Radiant core' },
  { id: 'rocket', name: 'Rocket', tagline: 'Astral voyager' },
  { id: 'cat', name: 'Cat', tagline: 'Midnight familiar' },
  { id: 'crown', name: 'Crown', tagline: 'Sovereign peaks' },
  { id: 'sailboat', name: 'Sailboat', tagline: 'Starlight vessel' },
  { id: 'castle', name: 'Castle', tagline: 'Nebula citadel' },
  { id: 'wolf', name: 'Wolf', tagline: 'Lunar guardian' },
  { id: 'butterfly', name: 'Butterfly', tagline: 'Cosmic morpho' },
];

const SHAPES = {
  heart: {
    points: [
      [50, 82], [28, 62], [16, 42], [20, 24], [36, 18], [50, 31],
      [64, 18], [80, 24], [84, 42], [72, 62], [50, 52],
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
      [6, 7], [7, 8], [8, 9], [9, 0], [5, 10],
    ],
    color: '#EA9AB8',
  },
  rocket: {
    points: [
      [50, 12], [38, 32], [62, 32], [35, 58], [65, 58],
      [22, 72], [78, 72], [50, 45], [44, 78], [56, 78], [50, 90],
    ],
    edges: [
      [0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4],
      [3, 5], [5, 8], [4, 6], [6, 9], [8, 10], [9, 10],
    ],
    color: '#A99ACB',
  },
  cat: {
    points: [
      [24, 18], [22, 42], [38, 34], [62, 34], [78, 42], [76, 18],
      [20, 62], [80, 62], [34, 80], [66, 80], [50, 84], [38, 52], [62, 52], [50, 62],
    ],
    edges: [
      [0, 1], [0, 2], [2, 3], [3, 5], [5, 4],
      [1, 6], [6, 8], [8, 10], [10, 9], [9, 7], [7, 4], [11, 13], [12, 13],
    ],
    color: '#C5A46D',
  },
  crown: {
    points: [
      [16, 34], [32, 56], [40, 26], [50, 48], [50, 18],
      [60, 26], [68, 56], [84, 34], [24, 76], [76, 76],
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7],
      [0, 8], [8, 9], [9, 7],
    ],
    color: '#C5A46D',
  },
  sailboat: {
    points: [
      [50, 14], [50, 62], [22, 60], [78, 60],
      [16, 72], [84, 72], [28, 84], [72, 84], [64, 22],
    ],
    edges: [
      [0, 8], [8, 1], [0, 1], [0, 2], [2, 1], [0, 3], [3, 1],
      [4, 5], [4, 6], [6, 7], [7, 5],
    ],
    color: '#9BB5CE',
  },
  castle: {
    points: [
      [22, 20], [50, 14], [78, 20], [16, 40], [28, 40],
      [40, 32], [60, 32], [72, 40], [84, 40], [18, 80], [42, 80], [50, 62], [58, 80], [82, 80],
    ],
    edges: [
      [0, 3], [0, 4], [3, 9], [4, 5], [1, 5], [1, 6],
      [6, 7], [2, 7], [2, 8], [8, 13], [9, 10], [10, 11], [11, 12], [12, 13],
    ],
    color: '#A99ACB',
  },
  wolf: {
    points: [
      [26, 18], [74, 18], [22, 42], [38, 34], [62, 34], [78, 42],
      [18, 60], [82, 60], [38, 52], [62, 52], [50, 84],
    ],
    edges: [
      [0, 2], [0, 3], [3, 4], [4, 1], [1, 5],
      [2, 6], [6, 10], [10, 7], [7, 5], [3, 8], [8, 10], [4, 9], [9, 10],
    ],
    color: '#9BB5CE',
  },
  butterfly: {
    points: [
      [50, 34], [50, 72], [40, 18], [60, 18],
      [16, 26], [20, 52], [84, 26], [80, 52],
      [26, 78], [40, 82], [74, 78], [60, 82],
    ],
    edges: [
      [0, 1], [0, 2], [0, 3],
      [0, 4], [4, 5], [5, 0],
      [0, 6], [6, 7], [7, 0],
      [5, 8], [8, 9], [9, 1],
      [7, 10], [10, 11], [11, 1],
    ],
    color: '#EA9AB8',
  },
};

export default function DesignSculpture({ designId, size = 76, active = false }) {
  const shape = SHAPES[designId] || SHAPES.heart;
  const strokeColor = active ? '#EA9AB8' : shape.color;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="overflow-visible"
    >
      <defs>
        <filter id={`glow-${designId}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Subtle orbital ring */}
      <ellipse
        cx="50"
        cy="50"
        rx="44"
        ry="24"
        transform="rotate(-18 50 50)"
        fill="none"
        stroke={active ? '#C5A46D' : '#A99ACB'}
        strokeWidth="0.7"
        strokeOpacity={active ? 0.65 : 0.22}
        strokeDasharray="3 4"
      />

      {/* Constellation edges */}
      <g filter={`url(#glow-${designId})`}>
        {shape.edges.map(([a, b], idx) => {
          const p1 = shape.points[a];
          const p2 = shape.points[b];
          if (!p1 || !p2) return null;
          return (
            <line
              key={idx}
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke={strokeColor}
              strokeWidth={active ? 1.8 : 1.25}
              strokeOpacity={active ? 0.95 : 0.68}
              strokeLinecap="round"
            />
          );
        })}

        {/* Star nodes */}
        {shape.points.map(([x, y], idx) => (
          <g key={idx}>
            <circle
              cx={x}
              cy={y}
              r={active ? 4.2 : 3}
              fill={strokeColor}
              fillOpacity={active ? 0.38 : 0.2}
            />
            <circle
              cx={x}
              cy={y}
              r={active ? 2 : 1.5}
              fill="#F7F0EC"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
