import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/sound';

const DIFFICULTIES = [
  {
    id: 'easy',
    title: 'Easy',
    subtitle: '6 questions per player',
    description: 'A gentle orbit — 12 turns total to awaken your constellation.',
    color: '#9BB5CE',
    glow: 'rgba(155, 181, 206, 0.35)',
    rings: 0,
    planetSize: 34,
  },
  {
    id: 'medium',
    title: 'Medium',
    subtitle: '8 questions per player',
    description: 'A balanced voyage — 16 turns total across deeper questions.',
    color: '#EA9AB8',
    glow: 'rgba(234, 154, 184, 0.42)',
    rings: 1,
    planetSize: 42,
  },
  {
    id: 'hard',
    title: 'Hard',
    subtitle: '12 questions per player',
    description: 'A full cosmic atlas — 24 turns to test how deeply you know each other.',
    color: '#C5A46D',
    glow: 'rgba(197, 164, 109, 0.42)',
    rings: 2,
    planetSize: 48,
  },
];

function PlanetOrb({ item, active }) {
  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      {/* Outer ring(s) */}
      {item.rings >= 1 && (
        <motion.div
          animate={{ rotate: active ? 360 : 0 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute w-16 h-7 rounded-full border"
          style={{
            borderColor: active ? item.color : 'rgba(169,154,203,0.3)',
            transform: 'rotate(-20deg)',
          }}
        />
      )}
      {item.rings >= 2 && (
        <motion.div
          animate={{ rotate: active ? -360 : 0 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute w-20 h-9 rounded-full border border-dashed"
          style={{
            borderColor: active ? '#EA9AB8' : 'rgba(197,164,109,0.28)',
            transform: 'rotate(24deg)',
          }}
        />
      )}

      {/* Planet sphere */}
      <motion.div
        animate={{ scale: active ? 1.16 : 1 }}
        transition={{ type: 'spring', stiffness: 250, damping: 18 }}
        className="rounded-full relative"
        style={{
          width: item.planetSize,
          height: item.planetSize,
          background: `radial-gradient(circle at 32% 30%, #F7F0EC, ${item.color} 55%, #160F20 100%)`,
          boxShadow: active ? `0 0 28px ${item.glow}` : `0 0 12px ${item.glow}`,
        }}
      />
    </div>
  );
}

export default function DifficultySelector({ selected, onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5A46D] shadow-[0_0_8px_#C5A46D]" />
        <span className="font-display text-xs tracking-[0.18em] text-[#A99ACB] uppercase">
          HOW FAR SHOULD WE EXPLORE?
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {DIFFICULTIES.map((item) => {
          const isSelected = selected === item.id;
          const isHovered = hovered === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                sound.playSelect();
                onSelect(item.id);
              }}
              animate={{
                y: isHovered ? -4 : 0,
                scale: isSelected ? 1.02 : 1,
              }}
              className={`relative text-left rounded-3xl p-4 sm:p-5 transition-all duration-300 border flex items-center gap-4 ${
                isSelected
                  ? 'bg-[#182638]/85 border-[#EA9AB8]/70 shadow-[0_0_28px_rgba(234,154,184,0.22)]'
                  : 'bg-[#160F20]/65 border-[#A99ACB]/20 hover:border-[#A99ACB]/50'
              }`}
            >
              <PlanetOrb item={item} active={isSelected || isHovered} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-xl text-[#F7F0EC]">{item.title}</span>
                  {isSelected && (
                    <span className="text-[10px] font-display uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#EA9AB8]/20 text-[#EA9AB8] border border-[#EA9AB8]/40">
                      Orbiting
                    </span>
                  )}
                </div>
                <div className="text-xs font-display font-medium text-[#C5A46D] mt-0.5">
                  {item.subtitle}
                </div>
                <p className="text-xs text-[#F7F0EC]/70 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
