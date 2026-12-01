/**
 * Server-only constellation definitions.
 * Never imported by client gameplay code before the reveal condition is met.
 */

export const CONSTELLATIONS = {
  heart: {
    id: 'heart',
    name: 'The Blooming Heart',
    subtitle: 'Two orbits drawn together by quiet understanding',
    points: [
      [0, -1.65, 0.08],      // 0: bottom tip
      [-0.78, -0.92, 0.14],  // 1: left lower
      [-1.38, -0.15, 0.04],  // 2: left mid
      [-1.52, 0.62, -0.06],  // 3: left outer upper
      [-1.08, 1.24, 0.12],   // 4: left arch peak
      [-0.42, 1.18, 0.18],   // 5: left inner arch
      [0, 0.72, 0.24],       // 6: center cleft
      [0.42, 1.18, 0.18],    // 7: right inner arch
      [1.08, 1.24, 0.12],    // 8: right arch peak
      [1.52, 0.62, -0.06],   // 9: right outer upper
      [1.38, -0.15, 0.04],   // 10: right mid
      [0.78, -0.92, 0.14],   // 11: right lower
      [0, -0.2, 0.35],       // 12: glowing core star
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
      [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 0],
      [6, 12], [12, 0],
    ],
  },

  rocket: {
    id: 'rocket',
    name: 'The Astral Voyager',
    subtitle: 'Charting uncharted skies side by side',
    points: [
      [0, 1.85, 0.1],       // 0: nose tip
      [-0.45, 1.05, 0.15],  // 1: left nose cone
      [0.45, 1.05, 0.15],   // 2: right nose cone
      [-0.55, 0.15, 0.08],  // 3: left hull mid
      [0.55, 0.15, 0.08],   // 4: right hull mid
      [-0.5, -0.85, 0.05],  // 5: left hull base
      [0.5, -0.85, 0.05],   // 6: right hull base
      [-1.15, -1.2, -0.08], // 7: left fin tip
      [1.15, -1.2, -0.08],  // 8: right fin tip
      [0, 0.45, 0.28],      // 9: porthole center
      [-0.25, -1.35, 0.12], // 10: left thruster
      [0.25, -1.35, 0.12],  // 11: right thruster
      [0, -1.85, 0.2],      // 12: exhaust flame tip
    ],
    edges: [
      [0, 1], [0, 2], [1, 2],
      [1, 3], [2, 4], [3, 5], [4, 6], [5, 6],
      [3, 7], [7, 5], [4, 8], [8, 6],
      [9, 1], [9, 2], [5, 10], [6, 11], [10, 12], [11, 12],
    ],
  },

  cat: {
    id: 'cat',
    name: 'The Midnight Familiar',
    subtitle: 'Curious eyes watching over quiet nights',
    points: [
      [-1.15, 1.45, 0.05],  // 0: left ear tip
      [-1.25, 0.45, 0.1],   // 1: left ear outer
      [-0.52, 0.72, 0.15],  // 2: left ear inner
      [0.52, 0.72, 0.15],   // 3: right ear inner
      [1.25, 0.45, 0.1],    // 4: right ear outer
      [1.15, 1.45, 0.05],   // 5: right ear tip
      [-1.35, -0.35, 0.02], // 6: left cheek
      [1.35, -0.35, 0.02],  // 7: right cheek
      [-0.78, -1.15, 0.1],  // 8: left jaw
      [0.78, -1.15, 0.1],   // 9: right jaw
      [0, -1.35, 0.18],     // 10: chin
      [-0.48, 0.05, 0.25],  // 11: left eye
      [0.48, 0.05, 0.25],   // 12: right eye
      [0, -0.38, 0.3],      // 13: nose
    ],
    edges: [
      [0, 1], [0, 2], [2, 3], [3, 5], [5, 4],
      [1, 6], [6, 8], [8, 10], [10, 9], [9, 7], [7, 4],
      [11, 13], [12, 13], [13, 10],
    ],
  },

  crown: {
    id: 'crown',
    name: 'The Sovereign Crown',
    subtitle: 'Five starlight peaks forged in mutual devotion',
    points: [
      [-1.55, 0.85, 0.06],  // 0: far left peak
      [-0.85, -0.05, 0.14], // 1: left valley
      [-0.48, 1.15, 0.12],  // 2: inner left peak
      [0, 0.18, 0.22],      // 3: center valley
      [0, 1.48, 0.24],      // 4: center royal peak
      [0.48, 1.15, 0.12],   // 5: inner right peak
      [0.85, -0.05, 0.14],  // 6: right valley
      [1.55, 0.85, 0.06],   // 7: far right peak
      [-1.25, -0.95, 0.1],  // 8: base left
      [0, -1.05, 0.2],      // 9: base center
      [1.25, -0.95, 0.1],   // 10: base right
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 3], [3, 5], [5, 6], [6, 7],
      [0, 8], [8, 9], [9, 10], [10, 7],
      [1, 8], [6, 10], [3, 9],
    ],
  },

  sailboat: {
    id: 'sailboat',
    name: 'The Starlight Vessel',
    subtitle: 'Drifting across cosmic tides toward one horizon',
    points: [
      [0, 1.72, 0.14],      // 0: mast top
      [0, 0.85, 0.18],      // 1: mast upper
      [0, -0.45, 0.15],     // 2: mast base
      [-1.15, -0.35, 0.06], // 3: left jib sail corner
      [1.25, -0.3, 0.06],   // 4: right main sail corner
      [-1.55, -0.68, 0.1],  // 5: hull bow left
      [1.45, -0.68, 0.1],   // 6: hull stern right
      [-1.05, -1.28, 0.08], // 7: hull keel left
      [0.95, -1.28, 0.08],  // 8: hull keel right
      [0, -1.32, 0.18],     // 9: hull center keel
      [0.52, 1.48, 0.1],    // 10: pennant tip
    ],
    edges: [
      [0, 10], [10, 1], [0, 1], [1, 2],
      [0, 3], [3, 2], [1, 4], [4, 2],
      [5, 6], [5, 7], [7, 9], [9, 8], [8, 6], [2, 9],
    ],
  },

  castle: {
    id: 'castle',
    name: 'The Celestial Citadel',
    subtitle: 'A quiet sanctuary built high above the nebula',
    points: [
      [-1.35, 1.35, 0.06],  // 0: left spire tip
      [0, 1.78, 0.2],       // 1: center spire tip
      [1.35, 1.35, 0.06],   // 2: right spire tip
      [-1.6, 0.55, 0.1],    // 3: left tower top-L
      [-1.05, 0.55, 0.12],  // 4: left tower top-R
      [-0.42, 0.92, 0.18],  // 5: keep top-L
      [0.42, 0.92, 0.18],   // 6: keep top-R
      [1.05, 0.55, 0.12],   // 7: right tower top-L
      [1.6, 0.55, 0.1],     // 8: right tower top-R
      [-1.55, -1.15, 0.08], // 9: base far left
      [-0.35, -1.15, 0.16], // 10: gate left
      [0, -0.35, 0.24],     // 11: gate arch apex
      [0.35, -1.15, 0.16],  // 12: gate right
      [1.55, -1.15, 0.08],  // 13: base far right
    ],
    edges: [
      [0, 3], [0, 4], [3, 4], [3, 9], [4, 10],
      [1, 5], [1, 6], [5, 6], [4, 5], [6, 7],
      [2, 7], [2, 8], [7, 8], [8, 13], [7, 12],
      [9, 10], [10, 11], [11, 12], [12, 13],
    ],
  },

  wolf: {
    id: 'wolf',
    name: 'The Lunar Wolf',
    subtitle: 'Loyal instincts guided by silver starlight',
    points: [
      [-1.05, 1.55, 0.08],  // 0: left ear tip
      [1.05, 1.55, 0.08],   // 1: right ear tip
      [-1.25, 0.55, 0.1],   // 2: left ear outer
      [-0.45, 0.85, 0.16],  // 3: left brow
      [0.45, 0.85, 0.16],   // 4: right brow
      [1.25, 0.55, 0.1],    // 5: right ear outer
      [-1.45, -0.25, 0.02], // 6: left ruff
      [1.45, -0.25, 0.02],  // 7: right ruff
      [-0.55, 0.12, 0.24],  // 8: left eye
      [0.55, 0.12, 0.24],   // 9: right eye
      [-0.48, -0.82, 0.18], // 10: left muzzle
      [0.48, -0.82, 0.18],  // 11: right muzzle
      [0, -1.38, 0.3],      // 12: snout tip
    ],
    edges: [
      [0, 2], [0, 3], [3, 4], [4, 1], [1, 5],
      [2, 6], [6, 10], [10, 12], [12, 11], [11, 7], [7, 5],
      [3, 8], [8, 12], [4, 9], [9, 12],
    ],
  },

  butterfly: {
    id: 'butterfly',
    name: 'The Nebula Morpho',
    subtitle: 'Delicate wings shimmering between two worlds',
    points: [
      [0, 0.65, 0.24],      // 0: thorax top
      [0, -0.75, 0.2],      // 1: abdomen tip
      [-0.38, 1.38, 0.12],  // 2: left antenna
      [0.38, 1.38, 0.12],   // 3: right antenna
      [-1.65, 1.15, -0.05], // 4: left upper wing outer
      [-1.55, 0.1, 0.05],   // 5: left upper wing mid
      [1.65, 1.15, -0.05],  // 6: right upper wing outer
      [1.55, 0.1, 0.05],    // 7: right upper wing mid
      [-1.25, -1.15, 0.02], // 8: left lower wing tip
      [-0.55, -1.35, 0.1],  // 9: left lower wing inner
      [1.25, -1.15, 0.02],  // 10: right lower wing tip
      [0.55, -1.35, 0.1],   // 11: right lower wing inner
    ],
    edges: [
      [0, 1], [0, 2], [0, 3],
      [0, 4], [4, 5], [5, 0],
      [0, 6], [6, 7], [7, 0],
      [5, 8], [8, 9], [9, 1],
      [7, 10], [10, 11], [11, 1],
    ],
  },
};

export function getConstellationReveal(designId, unlockedCount, totalQuestions) {
  const def = CONSTELLATIONS[designId] || CONSTELLATIONS.heart;
  const threshold = Math.ceil(totalQuestions * 0.55);
  const unlocked = unlockedCount >= threshold;

  if (unlocked) {
    return {
      unlocked: true,
      designId: def.id,
      constellationName: def.name,
      subtitle: def.subtitle,
      points: def.points,
      edges: def.edges,
      unlockedCount,
      threshold,
    };
  }

  // Incomplete reveal: only return a subset of points/edges proportional to earned stars,
  // and NEVER expose the full constellationName or designId.
  const ratio = totalQuestions > 0 ? unlockedCount / totalQuestions : 0;
  const partialPointCount = Math.max(2, Math.floor(def.points.length * ratio));
  const partialPoints = def.points.slice(0, partialPointCount);
  const partialEdges = def.edges.filter(([a, b]) => a < partialPointCount && b < partialPointCount);

  return {
    unlocked: false,
    designId: null,
    constellationName: 'Unfinished Constellation',
    subtitle: `You illuminated ${unlockedCount} of ${threshold} stars needed to awaken the full pattern.`,
    points: partialPoints,
    edges: partialEdges,
    unlockedCount,
    threshold,
  };
}
