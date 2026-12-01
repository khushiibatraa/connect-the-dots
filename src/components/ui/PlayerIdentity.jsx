import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function PlayerIdentity({
  value,
  onChange,
  label = "FIRST, WHO'S EXPLORING?",
  placeholder = 'Enter your name...',
  error = '',
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#EA9AB8] shadow-[0_0_8px_#EA9AB8]" />
        <label className="font-display text-xs tracking-[0.18em] text-[#A99ACB] uppercase">
          {label}
        </label>
      </div>

      <div className="relative flex items-center gap-3.5 py-2">
        {/* Orbiting celestial avatar */}
        <div className="relative w-11 h-11 rounded-full flex items-center justify-center shrink-0 bg-[#182638]/70 border border-[#A99ACB]/30">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-[#EA9AB8]/40"
          />
          <Sparkles
            className={`w-4 h-4 transition-colors duration-300 ${
              focused || value ? 'text-[#EA9AB8]' : 'text-[#A99ACB]/70'
            }`}
          />
        </div>

        <div className="relative flex-1">
          <input
            type="text"
            maxLength={24}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            className="w-full bg-transparent text-lg sm:text-xl font-serif text-[#F7F0EC] placeholder:text-[#52718A] focus:outline-none py-1.5"
          />
          {/* Base underline */}
          <div className="h-[1px] w-full bg-[#A99ACB]/25" />
          {/* Animated glowing focus underline */}
          <motion.div
            initial={false}
            animate={{
              scaleX: focused || value.trim().length > 0 ? 1 : 0,
              opacity: focused ? 1 : value.trim().length > 0 ? 0.65 : 0,
            }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-[2px] w-full origin-left bg-gradient-to-r from-[#EA9AB8] via-[#A99ACB] to-[#C5A46D] shadow-[0_0_12px_rgba(234,154,184,0.7)] -mt-[1px]"
          />
        </div>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-xs text-[#EA9AB8] font-display"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
