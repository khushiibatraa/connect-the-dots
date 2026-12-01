import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Lock, Sparkles, Star, XCircle } from 'lucide-react';
import GameButton from './GameButton';
import { sound } from '../../utils/sound';

const STAGES = [
  { id: 'answer', label: '1 · Your Answer' },
  { id: 'guess', label: '2 · Guess Theirs' },
  { id: 'round_reveal', label: '3 · The Reveal' },
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

export default function GameplayScreen({
  roomState,
  playerId,
  onSubmitAnswer,
  onSubmitGuess,
  onContinueRound,
  loading,
}) {
  const [selectedOption, setSelectedOption] = useState(null);

  const players = roomState?.players || [];
  const me = players.find((p) => p.id === playerId);
  const partner = players.find((p) => p.id !== playerId);

  const roundIndex = roomState?.roundIndex || 0;
  const totalRounds = roomState?.questionsPerPlayer || 8;
  const stage = roomState?.stage || 'answer';
  const question = roomState?.currentQuestion;
  const roundReveal = roomState?.roundReveal;

  // Reset local selection whenever round or stage changes
  useEffect(() => {
    setSelectedOption(null);
  }, [roundIndex, stage]);

  const isAnswerWaiting = stage === 'answer' && roomState?.myAnswerSubmitted;
  const isGuessWaiting = stage === 'guess' && roomState?.myGuessSubmitted;
  const isContinueWaiting = stage === 'round_reveal' && roomState?.myContinueConfirmed;

  return (
    <div className="relative z-10 min-h-screen flex flex-col justify-between px-4 sm:px-8 lg:px-14 py-6 sm:py-9 pointer-events-none">
      {/* Top bar: Star scores & Question / Stage Progress */}
      <div className="flex flex-wrap items-center justify-between gap-4 pointer-events-auto">
        <div className="flex flex-wrap items-center gap-3">
          {players.map((p, idx) => {
            const accent = idx === 0 ? '#EA9AB8' : '#A99ACB';
            return (
              <div
                key={p.id}
                className="celestial-pill rounded-full px-4 py-2 flex items-center gap-3"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor: accent,
                    boxShadow: `0 0 10px ${accent}`,
                  }}
                />
                <span className="font-display text-xs font-medium text-[#F7F0EC]">
                  {p.name}
                  {p.id === playerId ? ' (You)' : ''}
                </span>
                <motion.span
                  key={p.score}
                  initial={{ scale: 1.35 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 font-display text-xs font-bold text-[#C5A46D]"
                >
                  <Star className="w-3.5 h-3.5 fill-[#C5A46D] text-[#C5A46D]" />
                  {p.score}
                </motion.span>
              </div>
            );
          })}
        </div>

        {/* Question & Constellation Progress */}
        <div className="celestial-pill rounded-full px-4 py-2 flex flex-wrap items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#F7F0EC]">
            QUESTION {pad2(roundIndex + 1)} / {pad2(totalRounds)}
          </span>
          <div className="w-20 h-1.5 rounded-full bg-[#0C101B] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#EA9AB8] to-[#C5A46D] transition-all duration-500"
              style={{ width: `${((roundIndex + 1) / totalRounds) * 100}%` }}
            />
          </div>
          <span className="font-display text-[11px] text-[#EA9AB8]">
            {roomState?.unlockedCount || 0} / {roomState?.revealThreshold || 0} ★
          </span>
        </div>
      </div>

      {/* Main Simultaneous Gameplay Area */}
      <div className="my-auto py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <motion.div
          layout
          className={`w-full ${
            stage === 'round_reveal' ? 'max-w-2xl' : 'max-w-xl'
          } celestial-panel rounded-[2rem] p-6 sm:p-8 space-y-6 pointer-events-auto transition-all duration-300`}
        >
          {/* 3-Stage Stepper */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A99ACB]/15 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {STAGES.map((s) => {
                const active = stage === s.id;
                return (
                  <span
                    key={s.id}
                    className={`px-3 py-1 rounded-full text-[11px] font-display tracking-wide transition-all ${
                      active
                        ? s.id === 'guess'
                          ? 'bg-[#C5A46D]/25 text-[#F7F0EC] border border-[#C5A46D]/70 shadow-[0_0_16px_rgba(197,164,109,0.25)]'
                          : 'bg-[#EA9AB8]/20 text-[#F7F0EC] border border-[#EA9AB8]/65 shadow-[0_0_16px_rgba(234,154,184,0.25)]'
                        : 'text-[#52718A] border border-transparent'
                    }`}
                  >
                    {s.label}
                  </span>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* STAGE 1: BOTH PLAYERS ANSWER ABOUT THEMSELVES */}
            {stage === 'answer' && question && (
              <motion.div
                key={`answer-${roundIndex}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs tracking-[0.18em] uppercase text-[#EA9AB8]">
                    STAGE 1 — YOUR ANSWER
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-display text-[#A99ACB]">
                    <Lock className="w-3 h-3 text-[#C5A46D]" />
                    Private
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F0EC] leading-snug">
                  {question.prompt}
                </h3>

                {isAnswerWaiting ? (
                  <div className="rounded-2xl p-5 bg-[#0C101B]/65 border border-[#EA9AB8]/35 space-y-3">
                    <div className="flex items-center gap-2.5 text-sm font-display text-[#EA9AB8]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>You: Answer submitted &amp; sealed.</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm font-display text-[#A99ACB]">
                      <Clock className="w-4 h-4 shrink-0 animate-pulse" />
                      <span>
                        {partner?.name || 'Other player'}:{' '}
                        {roomState?.partnerAnswerSubmitted
                          ? 'Answer submitted.'
                          : 'Choosing an answer...'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {question.options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      return (
                        <motion.button
                          key={idx}
                          type="button"
                          whileHover={{ x: 4, scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => {
                            sound.playSelect();
                            setSelectedOption(idx);
                          }}
                          className={`w-full text-left rounded-2xl px-4 py-3.5 transition-all duration-200 border flex items-center gap-3.5 ${
                            isSelected
                              ? 'bg-[#182638]/90 border-[#EA9AB8] text-[#F7F0EC] shadow-[0_0_20px_rgba(234,154,184,0.28)]'
                              : 'bg-[#0C101B]/60 border-[#A99ACB]/20 text-[#F7F0EC]/85 hover:border-[#EA9AB8]/55'
                          }`}
                        >
                          <span
                            className={`w-3 h-3 rounded-full shrink-0 border ${
                              isSelected
                                ? 'bg-[#EA9AB8] border-[#F7F0EC] shadow-[0_0_8px_#EA9AB8]'
                                : 'border-[#A99ACB]/50'
                            }`}
                          />
                          <span className="text-sm font-sans leading-relaxed">{opt}</span>
                        </motion.button>
                      );
                    })}

                    <div className="pt-3">
                      <GameButton
                        variant="primary"
                        disabled={selectedOption === null || loading}
                        onClick={() => onSubmitAnswer(selectedOption)}
                        icon={Lock}
                        className="w-full"
                      >
                        {loading ? 'SEALING ANSWER...' : 'LOCK MY ANSWER'}
                      </GameButton>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* STAGE 2: BOTH PLAYERS GUESS EACH OTHER'S ANSWERS */}
            {stage === 'guess' && question && (
              <motion.div
                key={`guess-${roundIndex}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div>
                  <span className="font-display text-xs tracking-[0.18em] uppercase text-[#C5A46D]">
                    STAGE 2 — GUESS THEIR ANSWER
                  </span>
                  <div className="font-serif text-xl sm:text-2xl text-[#EA9AB8] mt-1">
                    HOW WELL DO YOU KNOW THEM?
                  </div>
                </div>

                <div className="rounded-2xl px-4 py-3 bg-[#182638]/55 border border-[#C5A46D]/30">
                  <div className="text-xs font-display text-[#A99ACB] mb-1">
                    Guess what <span className="text-[#F7F0EC] font-semibold">{partner?.name}</span>{' '}
                    chose for:
                  </div>
                  <div className="font-serif text-lg sm:text-xl text-[#F7F0EC]">
                    {question.prompt}
                  </div>
                </div>

                {isGuessWaiting ? (
                  <div className="rounded-2xl p-5 bg-[#0C101B]/65 border border-[#C5A46D]/40 space-y-3">
                    <div className="flex items-center gap-2.5 text-sm font-display text-[#C5A46D]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>You: Guess locked in.</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm font-display text-[#A99ACB]">
                      <Clock className="w-4 h-4 shrink-0 animate-pulse" />
                      <span>
                        {partner?.name || 'Other player'}:{' '}
                        {roomState?.partnerGuessSubmitted
                          ? 'Guess locked in.'
                          : 'Making their guess...'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {question.options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      return (
                        <motion.button
                          key={idx}
                          type="button"
                          whileHover={{ x: 4, scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => {
                            sound.playSelect();
                            setSelectedOption(idx);
                          }}
                          className={`w-full text-left rounded-2xl px-4 py-3.5 transition-all duration-200 border flex items-center gap-3.5 ${
                            isSelected
                              ? 'bg-[#182638]/90 border-[#C5A46D] text-[#F7F0EC] shadow-[0_0_20px_rgba(197,164,109,0.28)]'
                              : 'bg-[#0C101B]/60 border-[#A99ACB]/20 text-[#F7F0EC]/85 hover:border-[#C5A46D]/55'
                          }`}
                        >
                          <span
                            className={`w-3 h-3 rounded-full shrink-0 border ${
                              isSelected
                                ? 'bg-[#C5A46D] border-[#F7F0EC] shadow-[0_0_8px_#C5A46D]'
                                : 'border-[#A99ACB]/50'
                            }`}
                          />
                          <span className="text-sm font-sans leading-relaxed">{opt}</span>
                        </motion.button>
                      );
                    })}

                    <div className="pt-3">
                      <GameButton
                        variant="gold"
                        disabled={selectedOption === null || loading}
                        onClick={() => onSubmitGuess(selectedOption)}
                        icon={Sparkles}
                        className="w-full"
                      >
                        {loading ? 'LOCKING GUESS...' : 'SUBMIT MY GUESS'}
                      </GameButton>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* STAGE 3: SIMULTANEOUS REVEAL AND SCORING */}
            {stage === 'round_reveal' && question && roundReveal && (
              <motion.div
                key={`reveal-${roundIndex}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="space-y-5"
              >
                <div>
                  <span className="font-display text-xs tracking-[0.18em] uppercase text-[#EA9AB8]">
                    STAGE 3 — THE REVEAL
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#F7F0EC] mt-1">
                    {question.prompt}
                  </h3>
                </div>

                {/* Side-by-side outcomes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {roundReveal.outcomes.map((item) => {
                    const actualText = question.options[item.actualAnswerIndex];
                    const guessText = question.options[item.guessIndex];
                    return (
                      <div
                        key={item.subjectId}
                        className={`rounded-2xl p-4 border space-y-3 ${
                          item.isCorrect
                            ? 'bg-[#182638]/80 border-[#EA9AB8]/60 shadow-[0_0_24px_rgba(234,154,184,0.18)]'
                            : 'bg-[#0C101B]/65 border-[#52718A]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-lg text-[#F7F0EC]">
                            {item.subjectName}
                          </span>
                          {item.isCorrect ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-display bg-[#EA9AB8]/20 text-[#EA9AB8] border border-[#EA9AB8]/50">
                              <CheckCircle2 className="w-3 h-3" />
                              +1 ★
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-display bg-[#52718A]/20 text-[#A99ACB] border border-[#52718A]/40">
                              <XCircle className="w-3 h-3" />
                              Missed
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5 text-xs">
                          <div>
                            <div className="font-display uppercase tracking-wider text-[10px] text-[#A99ACB]">
                              Actual Answer
                            </div>
                            <div className="text-[#F7F0EC] mt-0.5 leading-snug">
                              {actualText}
                            </div>
                          </div>

                          <div className="pt-1 border-t border-[#A99ACB]/15">
                            <div className="font-display uppercase tracking-wider text-[10px] text-[#C5A46D]">
                              {item.guesserName}&apos;s Guess
                            </div>
                            <div
                              className={`mt-0.5 leading-snug ${
                                item.isCorrect ? 'text-[#EA9AB8]' : 'text-[#A99ACB]/80'
                              }`}
                            >
                              {guessText}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Continue confirmation */}
                {isContinueWaiting ? (
                  <div className="rounded-2xl px-4 py-3 bg-[#0C101B]/60 border border-[#A99ACB]/30 text-center text-xs font-display text-[#A99ACB]">
                    Waiting for <span className="text-[#F7F0EC]">{partner?.name}</span> to
                    continue...
                  </div>
                ) : (
                  <GameButton
                    variant="primary"
                    onClick={onContinueRound}
                    disabled={loading}
                    icon={ArrowRight}
                    className="w-full"
                  >
                    {loading
                      ? 'ALIGNING NEXT STAR...'
                      : roundIndex + 1 < totalRounds
                      ? 'CONTINUE TO NEXT QUESTION'
                      : 'PROCEED TO CONSTELLATION REVEAL'}
                  </GameButton>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right-side subtle caption on desktop */}
        <div className="hidden lg:block text-right max-w-xs self-end pb-4">
          <div className="font-display text-[11px] tracking-[0.2em] text-[#A99ACB]/70 uppercase">
            OBSERVATORY ATLAS
          </div>
          <p className="text-xs text-[#F7F0EC]/55 mt-1">
            Each right guess awakens a star. Reach {roomState?.revealThreshold} illuminated
            stars across {roomState?.totalGuesses} total guesses to unveil the hidden constellation.
          </p>
        </div>
      </div>
    </div>
  );
}
