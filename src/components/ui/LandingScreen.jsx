import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, KeyRound, Users, Sparkles } from 'lucide-react';
import GameButton from './GameButton';

export default function LandingScreen({ onCreateRoom, onJoinRoom }) {
  return (
    <div className="relative z-10 min-h-screen flex items-center px-6 sm:px-10 lg:px-16 py-20 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="max-w-xl pointer-events-auto"
      >
        {/* Floating label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="inline-flex items-center gap-2.5 celestial-pill px-4 py-1.5 rounded-full mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-[#EA9AB8] shadow-[0_0_10px_#EA9AB8]" />
          <span className="font-display text-[11px] font-medium tracking-[0.2em] text-[#F7F0EC]/90 uppercase">
            A LITTLE GAME FOR TWO HEARTS
          </span>
        </motion.div>

        {/* Dramatic editorial heading */}
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-[#F7F0EC]">
          How well do you
          <br />
          <span className="text-[#EA9AB8] drop-shadow-[0_0_24px_rgba(234,154,184,0.38)]">
            know
          </span>{' '}
          your person?
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#F7F0EC]/75 leading-relaxed max-w-md font-sans font-light">
          A question, a guess, a little surprise. Take turns discovering how much
          you know about each other — one connected dot at a time.
        </p>

        {/* Interactive game controls */}
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <GameButton variant="primary" onClick={onCreateRoom} icon={ArrowRight}>
            CREATE A ROOM
          </GameButton>
          <GameButton variant="secondary" onClick={onJoinRoom} icon={KeyRound}>
            JOIN A ROOM
          </GameButton>
        </div>

        {/* Subtle constellation legend */}
        <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-display text-[#A99ACB]/80">
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#EA9AB8]" />
            Just 2 players
          </span>
          <span className="text-[#52718A]">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
            Hidden 3D constellation
          </span>
          <span className="text-[#52718A]">•</span>
          <span>One luminous reveal</span>
        </div>

        <p className="mt-6 text-[11px] font-display text-[#52718A] tracking-wide">
          Tip: Click the celestial orrery to send a starlight pulse through space.
        </p>
      </motion.div>
    </div>
  );
}
