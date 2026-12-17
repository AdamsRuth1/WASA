import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Star, X, ShieldCheck } from 'lucide-react';
import type { EventConfig, GuestProfile } from '../data/eventData';

interface GuestsScreenProps {
  event: EventConfig;
}

export const GuestsScreen: React.FC<GuestsScreenProps> = ({ event }) => {
  const [selectedGuest, setSelectedGuest] = useState<GuestProfile | null>(null);
  const host = event.guests.find((g) => g.isHost) || event.guests[0];
  const dignitaries = event.guests.filter((g) => !g.isHost);

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      transition={{ duration: 0.3 }}
      className="px-4 pt-2 pb-6 space-y-4"
    >
      {/* Featured Host Card */}
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => setSelectedGuest(host)}
        className="relative rounded-2xl p-[2px] bg-gradient-to-br from-[#F5D061] via-[#4A1C6B] to-[#D4AF37] shadow-[0_14px_32px_rgba(0,0,0,0.45)] cursor-pointer"
      >
        <div className="rounded-[14px] bg-gradient-to-b from-[#0A3D2E] via-[#062B22] to-[#041D17] overflow-hidden">
          {/* Ceremonial Portrait Frame */}
          <div className="relative h-56 sm:h-64 bg-gradient-to-b from-[#164E3F] to-[#062B22] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.22),transparent_70%)]" />
            {/* Stylized General Portrait Silhouette with Ceremonial Peak Cap & Medals */}
            <svg viewBox="0 0 180 200" className="w-44 h-48 drop-shadow-2xl">
              {/* Peak Cap */}
              <path d="M52 52 Q90 34 128 52 L122 68 L58 68 Z" fill="#0D4A38" stroke="#D4AF37" strokeWidth="2" />
              <path d="M56 66 Q90 74 124 66 L120 73 Q90 80 60 73 Z" fill="#1A1D20" stroke="#D4AF37" strokeWidth="1.5" />
              <circle cx="90" cy="52" r="6" fill="#D4AF37" />
              {/* Face */}
              <path d="M65 73 Q65 112 90 116 Q115 112 115 73 Z" fill="#5C3A21" />
              {/* Shoulders & Uniform */}
              <path d="M26 196 L38 134 Q64 118 90 122 Q116 118 142 134 L154 196 Z" fill="#0A3D2E" stroke="#D4AF37" strokeWidth="2" />
              {/* Gold Epaulettes */}
              <rect x="38" y="130" width="22" height="8" rx="3" fill="#D4AF37" />
              <rect x="120" y="130" width="22" height="8" rx="3" fill="#D4AF37" />
              {/* Medal Ribbons */}
              <rect x="102" y="146" width="24" height="6" rx="1" fill="#4A1C6B" />
              <rect x="102" y="154" width="24" height="6" rx="1" fill="#D4AF37" />
              <rect x="102" y="162" width="24" height="6" rx="1" fill="#1D70B8" />
              {/* Tie */}
              <path d="M86 122 L94 122 L92 162 L88 162 Z" fill="#1A1D20" />
            </svg>

            <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/45 text-[#F5D061] border border-[#D4AF37]/40 backdrop-blur-sm">
              <Star className="w-3 h-3 fill-[#F5D061]" />
              Chief Host
            </span>
          </div>

          {/* Nameplate */}
          <div className="bg-[#FDFBF7] text-[#1A1D20] px-4 py-3.5 text-center border-t-2 border-[#D4AF37]">
            <h2 className="text-base sm:text-lg font-extrabold text-[#062B22]">{host.name}</h2>
            <p className="text-xs font-semibold text-stone-600 mt-0.5">{host.role}</p>
            <p className="text-[11px] font-bold text-[#4A1C6B] mt-0.5">({host.title})</p>
          </div>
        </div>
      </motion.div>

      {/* Dignitaries Grid */}
      <div className="grid grid-cols-2 gap-3">
        {dignitaries.map((guest, idx) => (
          <motion.button
            key={guest.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + idx * 0.08 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelectedGuest(guest)}
            className="rounded-2xl bg-[#FDFBF7] text-[#1A1D20] p-4 shadow-lg border border-[#D4AF37]/35 flex flex-col items-center text-center space-y-2.5 cursor-pointer hover:border-[#D4AF37] transition-colors"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-950/8 border border-[#D4AF37]/40 flex items-center justify-center text-[#0A3D2E]">
              <Award className="w-8 h-8 text-[#B8860B]" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#062B22] leading-snug">
                {guest.name}
              </h3>
              <p className="text-[10px] font-semibold text-[#4A1C6B] mt-0.5">{guest.title}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Guest Citation Modal */}
      <AnimatePresence>
        {selectedGuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGuest(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-[#FDFBF7] text-[#1A1D20] p-5 shadow-2xl border-2 border-[#D4AF37] space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0A3D2E] text-[#F5D061] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#062B22]">{selectedGuest.name}</h3>
                    <p className="text-xs font-semibold text-[#4A1C6B]">{selectedGuest.role}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedGuest(null)}
                  className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg w-fit">
                {selectedGuest.unit}
              </p>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{selectedGuest.citation}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
