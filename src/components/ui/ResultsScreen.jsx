import React from 'react';
import { motion } from 'framer-motion';
import { Home, RotateCcw, Sparkles, Star } from 'lucide-react';
import GameButton from './GameButton';

export default function ResultsScreen({ roomState, playerId, onPlayAgain, onReturnHome, loading }) {
  const players = roomState?.players || [];
  const totalCorrect = roomState?.unlockedCount || 0;
  const totalQuestions = roomState?.totalGuesses || 0;
  const reveal = roomState?.revealData;
  const unlocked = Boolean(reveal?.unlocked);

  return (
    <div className="relative z-10 min-h-screen flex items-center px-6 sm:px-10 lg:px-16 py-16 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-xl celestial-panel rounded-[2rem] p-7 sm:p-10 space-y-7 pointer-events-auto"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 celestial-pill px-3.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#EA9AB8]" />
            <span className="font-display text-[11px] tracking-[0.2em] uppercase text-[#F7F0EC]">
              {unlocked ? 'FULL CONSTELLATION REVEALED' : 'CONSTELLATION INCOMPLETE'}
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F7F0EC] leading-tight">
            {unlocked ? reveal?.constellationName : 'The Sky Remained Veiled'}
          </h2>
          <p className="text-sm text-[#A99ACB]">
            {unlocked
              ? `Together you illuminated ${totalCorrect} of ${totalQuestions} stars and awakened the full pattern.`
              : `You illuminated ${totalCorrect} of ${totalQuestions} stars (${reveal?.threshold} needed for the full constellation).`}
          </p>
        </div>

        {/* Player Final Scores */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {players.map((p, idx) => (
            <div
              key={p.id}
              className="rounded-2xl p-5 bg-[#182638]/65 border border-[#A99ACB]/25 flex items-center justify-between"
            >
              <div>
                <div className="text-[10px] font-display uppercase tracking-widest text-[#A99ACB]">
                  {p.id === playerId ? 'YOU' : 'YOUR PERSON'}
                </div>
                <div className="font-serif text-2xl text-[#F7F0EC] mt-0.5">{p.name}</div>
              </div>
              <div className="flex items-center gap-1.5 text-xl font-display font-bold text-[#C5A46D]">
                <Star className="w-5 h-5 fill-[#C5A46D] text-[#C5A46D]" />
                {p.score}
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-display text-[#F7F0EC]/75 border-t border-[#A99ACB]/15 pt-5">
          <span>
            Correct Guesses:{' '}
            <strong className="text-[#EA9AB8]">
              {totalCorrect} / {totalQuestions}
            </strong>
          </span>
          <span>
            Reveal Status:{' '}
            <strong className={unlocked ? 'text-[#C5A46D]' : 'text-[#A99ACB]'}>
              {unlocked ? 'Unlocked' : 'Incomplete'}
            </strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <GameButton
            variant="primary"
            onClick={onPlayAgain}
            disabled={loading}
            icon={RotateCcw}
          >
            PLAY AGAIN
          </GameButton>
          <GameButton variant="secondary" onClick={onReturnHome} icon={Home}>
            RETURN TO HOME
          </GameButton>
        </div>
      </motion.div>
    </div>
  );
}
