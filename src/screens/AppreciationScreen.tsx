import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award } from 'lucide-react';
import { SignalsCrest } from '../components/SignalsCrest';
import type { EventConfig } from '../data/eventData';

interface AppreciationScreenProps {
  event: EventConfig;
}

const SPARKLES = [
  { top: '8%', left: '12%', delay: 0 },
  { top: '16%', right: '14%', delay: 0.6 },
  { top: '48%', left: '8%', delay: 1.2 },
  { top: '62%', right: '10%', delay: 0.4 },
  { bottom: '12%', left: '18%', delay: 0.9 },
  { bottom: '16%', right: '16%', delay: 1.5 },
];

export const AppreciationScreen: React.FC<AppreciationScreenProps> = ({ event }) => {
  const paragraphs = event.appreciation.body.split('\n\n');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative px-4 pt-3 pb-8 overflow-hidden"
    >
      {/* Floating Ceremonial Gold Sparkles */}
      {SPARKLES.map((sp, i) => (
        <motion.div
          key={i}
          style={{ top: sp.top, left: sp.left, right: sp.right, bottom: sp.bottom }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.35, 0.95, 0.35],
            scale: [0.85, 1.15, 0.85],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: sp.delay,
            ease: 'easeInOut',
          }}
          className="absolute z-0 pointer-events-none text-[#F5D061]"
        >
          <Sparkles className="w-4 h-4" />
        </motion.div>
      ))}

      {/* Unfurling Ceremonial Scroll */}
      <motion.div
        initial={{ scaleY: 0.82, opacity: 0, y: 20 }}
        animate={{ scaleY: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
        className="relative z-10 rounded-3xl p-[3px] bg-gradient-to-br from-[#F5D061] via-[#4A1C6B] to-[#D4AF37] shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
      >
        {/* Shimmer sweep over frame */}
        <div className="relative rounded-[21px] bg-parchment text-[#1A1D20] px-6 py-8 sm:px-8 sm:py-10 overflow-hidden">
          <div className="absolute inset-0 w-1/2 bg-white/35 blur-md animate-shimmer pointer-events-none" />

          {/* Subtle Crest Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
            <SignalsCrest size={220} />
          </div>

          {/* Ornate Gold Corner Flourishes */}
          <div className="absolute top-3 left-3 w-9 h-9 border-t-2 border-l-2 border-[#B8860B]/70 rounded-tl-xl" />
          <div className="absolute top-3 right-3 w-9 h-9 border-t-2 border-r-2 border-[#B8860B]/70 rounded-tr-xl" />
          <div className="absolute bottom-3 left-3 w-9 h-9 border-b-2 border-l-2 border-[#B8860B]/70 rounded-bl-xl" />
          <div className="absolute bottom-3 right-3 w-9 h-9 border-b-2 border-r-2 border-[#B8860B]/70 rounded-br-xl" />

          {/* Top Crest Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 220 }}
            className="flex justify-center mb-3"
          >
            <SignalsCrest size={52} />
          </motion.div>

          {/* Animated Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="font-ceremonial italic text-3xl sm:text-4xl font-bold text-center text-[#8B1E1E] mb-2"
          >
            {event.appreciation.salutation}
          </motion.h2>

          {/* Gold Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.28, duration: 0.45 }}
            className="mx-auto w-28 h-0.5 bg-gradient-to-r from-transparent via-[#B8860B] to-transparent mb-5"
          />

          {/* Staggered Paragraphs */}
          <div className="relative z-10 space-y-4 text-center text-sm sm:text-[15px] leading-relaxed font-medium text-[#2A241E]">
            {paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34 + idx * 0.14 }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Closing & Ceremonial Seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="relative z-10 mt-7 flex flex-col items-center space-y-2"
          >
            <p className="font-ceremonial italic text-2xl font-bold text-[#4A1C6B]">
              {event.appreciation.closing}
            </p>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#062B22]/10 border border-[#B8860B]/40 text-[11px] font-bold text-[#062B22]">
              <Award className="w-3.5 h-3.5 text-[#B8860B]" />
              <span>MAJ GEN MT ABDULLAHI • Commander Corps of Signals</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};
