import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Sparkles } from 'lucide-react';
import GameButton from './GameButton';

export default function WaitingLobbyScreen({ roomState, playerId, onToggleReady, loading }) {
  const [copied, setCopied] = useState(false);

  const players = roomState?.players || [];
  const me = players.find((p) => p.id === playerId);
  const partner = players.find((p) => p.id !== playerId);
  const bothPresent = players.length === 2;

  const handleCopy = () => {
    if (!roomState?.code) return;
    navigator.clipboard?.writeText(roomState.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col justify-end items-center px-4 sm:px-8 pb-12 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl celestial-panel rounded-[2rem] p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#A99ACB]/15 pb-5">
          <div>
            <span className="font-display text-[11px] tracking-[0.2em] text-[#A99ACB] uppercase">
              {bothPresent ? 'ORBITS CONNECTED' : 'AWAITING SECOND EXPLORER'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F7F0EC] mt-1">
              {bothPresent ? 'Two stars in alignment' : 'Waiting for your person...'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="celestial-pill rounded-2xl px-4 py-2.5 flex items-center gap-3 hover:border-[#EA9AB8]/60 transition-colors self-start sm:self-auto"
          >
            <div className="text-left">
              <div className="text-[10px] font-display tracking-widest text-[#A99ACB] uppercase">
                ROOM CODE
              </div>
              <div className="font-display text-lg font-bold tracking-[0.24em] text-[#F7F0EC]">
                {roomState?.code}
              </div>
            </div>
            {copied ? (
              <Check className="w-4 h-4 text-[#EA9AB8]" />
            ) : (
              <Copy className="w-4 h-4 text-[#A99ACB]" />
            )}
          </button>
        </div>

        {/* Two player status orbits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl p-4 bg-[#182638]/60 border border-[#EA9AB8]/35 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-display uppercase tracking-widest text-[#EA9AB8]">
                YOU
              </div>
              <div className="font-serif text-xl text-[#F7F0EC] mt-0.5">{me?.name}</div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-display ${
                me?.ready
                  ? 'bg-[#EA9AB8]/20 text-[#EA9AB8] border border-[#EA9AB8]/50'
                  : 'bg-[#160F20]/80 text-[#A99ACB] border border-[#A99ACB]/25'
              }`}
            >
              {me?.ready ? 'Ready' : 'Preparing'}
            </span>
          </div>

          <div
            className={`rounded-2xl p-4 border flex items-center justify-between transition-all ${
              partner
                ? 'bg-[#182638]/60 border-[#A99ACB]/45'
                : 'bg-[#0C101B]/50 border-dashed border-[#52718A]/45'
            }`}
          >
            <div>
              <div className="text-[10px] font-display uppercase tracking-widest text-[#A99ACB]">
                YOUR PERSON
              </div>
              <div className="font-serif text-xl text-[#F7F0EC] mt-0.5">
                {partner ? partner.name : 'Empty Orbit...'}
              </div>
            </div>
            {partner && (
              <span
                className={`px-3 py-1 rounded-full text-xs font-display ${
                  partner.ready
                    ? 'bg-[#A99ACB]/25 text-[#F7F0EC] border border-[#A99ACB]/60'
                    : 'bg-[#160F20]/80 text-[#A99ACB] border border-[#A99ACB]/25'
                }`}
              >
                {partner.ready ? 'Ready' : 'Preparing'}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
          <p className="text-xs text-[#A99ACB]/85 font-sans">
            {!bothPresent
              ? 'Share the room code so your person can enter this universe.'
              : me?.ready && !partner?.ready
              ? `Waiting for ${partner?.name} to mark Ready...`
              : 'When both explorers are ready, the private questions begin.'}
          </p>

          <GameButton
            variant={me?.ready ? 'gold' : 'primary'}
            disabled={loading || !bothPresent}
            onClick={() => onToggleReady(!me?.ready)}
            icon={Sparkles}
          >
            {me?.ready ? 'READY ✓' : 'READY'}
          </GameButton>
        </div>
      </motion.div>
    </div>
  );
}
