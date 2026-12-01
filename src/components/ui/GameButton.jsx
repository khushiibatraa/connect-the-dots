import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/sound';

export default function GameButton({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  icon: Icon,
}) {
  const isPrimary = variant === 'primary';
  const isGold = variant === 'gold';

  const baseStyles = isPrimary
    ? 'bg-gradient-to-r from-[#EA9AB8] via-[#E5A7C6] to-[#A99ACB] text-[#160F20] shadow-[0_0_26px_rgba(234,154,184,0.34)] hover:shadow-[0_0_38px_rgba(234,154,184,0.55)] border border-[#F7F0EC]/40'
    : isGold
    ? 'bg-gradient-to-r from-[#C5A46D]/25 to-[#EA9AB8]/20 text-[#F7F0EC] border border-[#C5A46D]/60 shadow-[0_0_24px_rgba(197,164,109,0.22)] hover:shadow-[0_0_34px_rgba(197,164,109,0.42)] hover:border-[#C5A46D]'
    : 'bg-[#160F20]/70 text-[#F7F0EC] border border-[#A99ACB]/35 hover:border-[#EA9AB8]/70 hover:bg-[#182638]/75 shadow-[0_0_20px_rgba(12,16,27,0.6)] hover:shadow-[0_0_28px_rgba(169,154,203,0.32)]';

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      onClick={(e) => {
        if (disabled) return;
        sound.playSelect();
        if (onClick) onClick(e);
      }}
      className={`group relative overflow-hidden rounded-full px-7 py-3.5 font-display text-sm font-semibold tracking-wider transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed ${baseStyles} ${className}`}
    >
      {/* Subtle orbital shimmer sweep */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {Icon && <Icon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
      </span>
    </motion.button>
  );
}
