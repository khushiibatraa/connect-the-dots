import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import PlayerIdentity from './PlayerIdentity';
import GameButton from './GameButton';

export default function JoinRoomScreen({
  onBack,
  onJoin,
  onCodeProgress,
  loading,
  serverError,
}) {
  const [name, setName] = useState('');
  const [chars, setChars] = useState(['', '', '', '', '', '']);
  const [nameError, setNameError] = useState('');
  const inputsRef = useRef([]);

  const updateChars = (next) => {
    setChars(next);
    const filled = next.filter(Boolean).length;
    if (onCodeProgress) onCodeProgress(filled / 6);
  };

  const handleCharChange = (idx, value) => {
    const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!clean) {
      const next = [...chars];
      next[idx] = '';
      updateChars(next);
      return;
    }

    if (clean.length > 1) {
      // Handle paste
      const next = [...chars];
      for (let i = 0; i < 6 && i < clean.length; i++) {
        next[i] = clean[i];
      }
      updateChars(next);
      const focusIdx = Math.min(5, clean.length);
      inputsRef.current[focusIdx]?.focus();
      return;
    }

    const next = [...chars];
    next[idx] = clean[0];
    updateChars(next);
    if (idx < 5) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !chars[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const fullCode = chars.join('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError('Enter your name before stepping through the portal.');
      return;
    }
    setNameError('');
    onJoin({ code: fullCode, playerName: name.trim() });
  };

  return (
    <div className="relative z-10 min-h-screen flex items-end sm:items-center justify-center px-4 sm:px-8 py-16">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg celestial-panel rounded-[2rem] p-6 sm:p-8 space-y-6 mt-24 sm:mt-32"
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-display tracking-wider text-[#A99ACB] hover:text-[#F7F0EC] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK
          </button>
          <span className="font-display text-[11px] tracking-[0.2em] text-[#C5A46D] uppercase">
            CELESTIAL PORTAL
          </span>
        </div>

        <div className="text-center">
          <h2 className="font-serif text-3xl text-[#F7F0EC]">Enter an Existing Orbit</h2>
          <p className="text-xs text-[#A99ACB] mt-1">
            Key in the 6-character starlight code shared by your person.
          </p>
        </div>

        <PlayerIdentity
          value={name}
          onChange={(v) => {
            setName(v);
            if (nameError) setNameError('');
          }}
          label="YOUR EXPLORER NAME"
          error={nameError}
        />

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5A46D] shadow-[0_0_8px_#C5A46D]" />
            <span className="font-display text-xs tracking-[0.18em] text-[#A99ACB] uppercase">
              SECRET ACCESS CODE
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:gap-3">
            {chars.map((char, idx) => (
              <input
                key={idx}
                ref={(el) => (inputsRef.current[idx] = el)}
                type="text"
                inputMode="text"
                maxLength={6}
                value={char}
                onChange={(e) => handleCharChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className={`h-13 sm:h-14 rounded-2xl text-center font-display text-xl font-bold tracking-widest uppercase transition-all duration-200 focus:outline-none ${
                  char
                    ? 'bg-[#182638]/90 border-2 border-[#EA9AB8] text-[#F7F0EC] shadow-[0_0_18px_rgba(234,154,184,0.3)]'
                    : 'bg-[#0C101B]/75 border border-[#A99ACB]/30 text-[#F7F0EC] focus:border-[#C5A46D]'
                }`}
              />
            ))}
          </div>
        </div>

        {serverError && (
          <motion.p
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xs text-[#EA9AB8] font-display text-center"
          >
            {serverError}
          </motion.p>
        )}

        <div className="pt-1 flex justify-center">
          <GameButton
            type="submit"
            variant="primary"
            disabled={loading || fullCode.length !== 6}
            icon={Sparkles}
            className="w-full sm:w-auto px-10"
          >
            {loading ? 'OPENING PORTAL...' : 'ENTER UNIVERSE'}
          </GameButton>
        </div>
      </motion.form>
    </div>
  );
}
