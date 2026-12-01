import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DesignSculpture, { DESIGN_OPTIONS } from './DesignSculpture';
import { sound } from '../../utils/sound';

export default function DesignSelector({ selected, onSelect }) {
  const [hovered, setHovered] = useState(null);
  const current = DESIGN_OPTIONS.find((d) => d.id === selected) || DESIGN_OPTIONS[0];

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#EA9AB8] shadow-[0_0_8px_#EA9AB8]" />
          <span className="font-display text-xs tracking-[0.18em] text-[#A99ACB] uppercase">
            CHOOSE YOUR LITTLE SECRET
          </span>
        </div>
        <span className="text-xs font-display text-[#C5A46D]">
          Private — hidden from your partner
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Central preview pedestal for selected constellation */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-5 rounded-3xl celestial-panel relative overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute w-44 h-44 rounded-full border border-[#EA9AB8]/25 border-dashed pointer-events-none"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute w-36 h-36 rounded-full border border-[#C5A46D]/25 pointer-events-none"
          />
          <motion.div
            key={current.id}
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            className="relative z-10 py-2"
          >
            <DesignSculpture designId={current.id} size={108} active />
          </motion.div>
          <div className="mt-2 text-center relative z-10">
            <div className="font-serif text-xl text-[#F7F0EC]">{current.name}</div>
            <div className="text-xs font-display text-[#EA9AB8]/85 tracking-wide mt-0.5">
              {current.tagline}
            </div>
          </div>
        </div>

        {/* Floating interactive constellation sculptures */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DESIGN_OPTIONS.map((item) => {
            const isSelected = item.id === selected;
            const isHovered = hovered === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => {
                  sound.playStarPulse();
                  onSelect(item.id);
                }}
                animate={{
                  scale: isSelected ? 1.04 : isHovered ? 1.06 : 0.96,
                  opacity: isSelected || isHovered ? 1 : 0.78,
                  y: isHovered ? -4 : 0,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className={`relative rounded-2xl p-3 flex flex-col items-center justify-center transition-colors duration-300 border ${
                  isSelected
                    ? 'bg-[#182638]/85 border-[#EA9AB8]/70 shadow-[0_0_24px_rgba(234,154,184,0.28)]'
                    : 'bg-[#160F20]/60 border-[#A99ACB]/20 hover:border-[#A99ACB]/55 hover:bg-[#182638]/55'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EA9AB8] shadow-[0_0_8px_#EA9AB8]" />
                )}
                <DesignSculpture
                  designId={item.id}
                  size={62}
                  active={isSelected || isHovered}
                />
                <span
                  className={`mt-1.5 font-display text-xs font-medium tracking-wide ${
                    isSelected ? 'text-[#F7F0EC]' : 'text-[#A99ACB]'
                  }`}
                >
                  {item.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
