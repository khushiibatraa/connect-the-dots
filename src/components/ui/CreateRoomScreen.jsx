import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import PlayerIdentity from './PlayerIdentity';
import DesignSelector from './DesignSelector';
import DifficultySelector from './DifficultySelector';
import GameButton from './GameButton';

export default function CreateRoomScreen({ onBack, onCreate, loading, serverError }) {
  const [name, setName] = useState('');
  const [designId, setDesignId] = useState('heart');
  const [difficulty, setDifficulty] = useState('medium');
  const [nameError, setNameError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError('Tell the observatory who is exploring.');
      return;
    }
    setNameError('');
    onCreate({ playerName: trimmed, designId, difficulty });
  };

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-8 py-16">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl celestial-panel rounded-[2rem] p-6 sm:p-9 space-y-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-display tracking-wider text-[#A99ACB] hover:text-[#F7F0EC] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO OBSERVATORY
          </button>

          <div className="text-right">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F7F0EC]">
              Chart Your Universe
            </h2>
          </div>
        </div>

        <PlayerIdentity
          value={name}
          onChange={(val) => {
            setName(val);
            if (nameError) setNameError('');
          }}
          error={nameError}
        />

        <DesignSelector selected={designId} onSelect={setDesignId} />

        <DifficultySelector selected={difficulty} onSelect={setDifficulty} />

        {serverError && (
          <p className="text-sm text-[#EA9AB8] font-display text-center">{serverError}</p>
        )}

        <div className="pt-2 flex justify-center">
          <GameButton
            type="submit"
            variant="primary"
            disabled={loading}
            icon={Sparkles}
            className="px-10 py-4 text-sm"
          >
            {loading ? 'IGNITING STARS...' : 'CREATE MY UNIVERSE'}
          </GameButton>
        </div>
      </motion.form>
    </div>
  );
}
