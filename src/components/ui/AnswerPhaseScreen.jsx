import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Lock, Sparkles } from 'lucide-react';
import GameButton from './GameButton';
import { sound } from '../../utils/sound';

export default function AnswerPhaseScreen({ roomState, playerId, onSubmitAnswers, loading }) {
  const questions = roomState?.questions || [];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));

  const me = roomState?.players?.find((p) => p.id === playerId);
  const partner = roomState?.players?.find((p) => p.id !== playerId);

  if (roomState?.myAnswersSubmitted) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="celestial-panel rounded-[2rem] p-8 sm:p-10 max-w-md w-full text-center space-y-5"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 mx-auto rounded-full border border-dashed border-[#EA9AB8]/60 flex items-center justify-center"
          >
            <Sparkles className="w-6 h-6 text-[#EA9AB8]" />
          </motion.div>
          <h2 className="font-serif text-3xl text-[#F7F0EC]">Your stars are sealed</h2>
          <p className="text-sm text-[#A99ACB] leading-relaxed">
            Your answers are safely tucked away. Waiting for{' '}
            <span className="text-[#F7F0EC] font-medium">{partner?.name || 'your partner'}</span>{' '}
            to finish charting theirs...
          </p>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[step];
  if (!currentQ) return null;

  const selectedOption = answers[step];
  const isLast = step === questions.length - 1;
  const progressPct = ((step + 1) / questions.length) * 100;

  const handleSelect = (optIdx) => {
    sound.playSelect();
    const next = [...answers];
    next[step] = optIdx;
    setAnswers(next);
  };

  const handleNext = () => {
    if (selectedOption === null || selectedOption === undefined) return;
    if (isLast) {
      onSubmitAnswers(answers);
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-8 py-16">
      <div className="w-full max-w-2xl celestial-panel rounded-[2rem] p-6 sm:p-9 space-y-7">
        {/* Header & private badge */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-display tracking-[0.18em] text-[#A99ACB] uppercase">
            <span>
              QUESTION {step + 1} OF {questions.length}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-display text-[#C5A46D] celestial-pill px-3 py-1 rounded-full">
            <Lock className="w-3 h-3" />
            Private to {me?.name || 'you'}
          </div>
        </div>

        {/* Animated star-trail progress */}
        <div className="h-1.5 w-full rounded-full bg-[#0C101B]/80 overflow-hidden border border-[#A99ACB]/15">
          <motion.div
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-[#EA9AB8] via-[#A99ACB] to-[#C5A46D] shadow-[0_0_12px_rgba(234,154,184,0.65)]"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F7F0EC] leading-snug">
              {currentQ.prompt}
            </h2>

            <div className="grid grid-cols-1 gap-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    whileHover={{ x: 4, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleSelect(idx)}
                    className={`w-full text-left rounded-2xl px-5 py-4 transition-all duration-200 border flex items-center gap-4 ${
                      isSelected
                        ? 'bg-[#182638]/90 border-[#EA9AB8] text-[#F7F0EC] shadow-[0_0_22px_rgba(234,154,184,0.25)]'
                        : 'bg-[#0C101B]/60 border-[#A99ACB]/20 text-[#F7F0EC]/85 hover:border-[#A99ACB]/55 hover:bg-[#182638]/45'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full shrink-0 border transition-all ${
                        isSelected
                          ? 'bg-[#EA9AB8] border-[#F7F0EC] shadow-[0_0_10px_#EA9AB8]'
                          : 'border-[#A99ACB]/50'
                      }`}
                    />
                    <span className="text-sm sm:text-base font-sans leading-relaxed">
                      {opt}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="text-xs font-display tracking-wider text-[#A99ACB] hover:text-[#F7F0EC] disabled:opacity-30"
          >
            ← PREVIOUS
          </button>

          <GameButton
            variant="primary"
            disabled={selectedOption === null || selectedOption === undefined || loading}
            onClick={handleNext}
            icon={ArrowRight}
          >
            {loading ? 'SEALING...' : isLast ? 'SEAL MY ANSWERS' : 'NEXT QUESTION'}
          </GameButton>
        </div>
      </div>
    </div>
  );
}
