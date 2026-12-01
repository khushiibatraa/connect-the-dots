import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import GameButton from './GameButton';
import { sound } from '../../utils/sound';

export default function RevealOverlay({ roomState, onContinue, loading }) {
  const reveal = roomState?.revealData;
  const unlocked = Boolean(reveal?.unlocked);

  useEffect(() => {
    if (unlocked) {
      sound.playReveal();
    }
  }, [unlocked]);

  return (
    <div className="relative z-10 min-h-screen flex flex-col justify-between items-center px-6 py-10 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-center space-y-2"
      >
        <div className="inline-flex items-center gap-2 celestial-pill px-4 py-1.5 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
          <span className="font-display text-[11px] tracking-[0.2em] uppercase text-[#F7F0EC]">
            {unlocked ? 'CONSTELLATION AWAKENED' : 'PARTIAL SKY CHARTED'}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="celestial-panel rounded-[2rem] px-8 py-6 max-w-lg w-full text-center space-y-4 pointer-events-auto"
      >
        <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F0EC]">
          {reveal?.constellationName || 'The Secret Constellation'}
        </h2>
        <p className="text-sm text-[#A99ACB] leading-relaxed">{reveal?.subtitle}</p>
        <div className="pt-2 flex justify-center">
          <GameButton
            variant={unlocked ? 'gold' : 'secondary'}
            onClick={onContinue}
            disabled={loading}
            icon={ArrowRight}
          >
            VIEW RESULTS
          </GameButton>
        </div>
      </motion.div>
    </div>
  );
}
