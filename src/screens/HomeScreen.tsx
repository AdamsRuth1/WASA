import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Users,
  Images,
  MapPin,
  Trophy,
  HeartHandshake,
  ChevronRight,
} from 'lucide-react';
import { SignalsCrest } from '../components/SignalsCrest';
import type { EventConfig } from '../data/eventData';

export type HomeNavTarget = 'programme' | 'guests' | 'gallery' | 'appreciation';

interface HomeScreenProps {
  event: EventConfig;
  onNavigate: (tab: HomeNavTarget) => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ event, onNavigate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(event.targetIsoDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(event.targetIsoDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(event.targetIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [event.targetIsoDate]);

  const pad = (n: number) => String(n).padStart(2, '0');

  const quickCards: {
    label: string;
    icon: React.FC<{ className?: string }>;
    target: HomeNavTarget;
  }[] = [
      { label: 'Programme of Events', icon: CalendarDays, target: 'programme' },
      { label: 'Distinguished Guests', icon: Users, target: 'guests' },
      { label: 'Event Gallery', icon: Images, target: 'gallery' },
      { label: 'Venue & Protocol', icon: MapPin, target: 'programme' },
      { label: 'Highlights', icon: Trophy, target: 'gallery' },
      { label: 'Appreciation', icon: HeartHandshake, target: 'appreciation' },
    ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="flex flex-col items-center pb-6 space-y-4"
    >
      {/* Hero Crest & Title */}
      <div className="flex flex-col items-center text-center px-4 pt-2 space-y-1.5">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        >
          <SignalsCrest size={66} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="font-display text-sm sm:text-base font-bold tracking-[0.14em] text-white uppercase"
        >
          Nigerian Army Signals
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.14 }}
          className="font-ceremonial text-xs sm:text-sm text-[#F5D061] font-semibold"
        >
          Digital Event Programme System
        </motion.p>

        {/* WASA 2026 Purple & Gold Pill */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="flex items-center gap-2 pt-0.5"
        >
          <span className="text-[#D4AF37] text-base select-none">🌿</span>
          <div className="px-5 py-1 rounded-full bg-signals-purple border border-[#D4AF37] shadow-[0_4px_18px_rgba(212,175,55,0.3)]">
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-wider text-white">
              {event.badge}
            </span>
          </div>
          <span className="text-[#D4AF37] text-base select-none scale-x-[-1]">🌿</span>
        </motion.div>

        <p className="text-[11px] sm:text-xs text-emerald-100/85 font-medium pt-0.5">
          {event.subtitle} • 20 Dec 2026
        </p>
      </div>

      {/* Cultural Activities & Parade Photo Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.24 }}
        className="relative w-full overflow-hidden border-y border-[#D4AF37]/50 shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
      >
        <div className="relative h-40 sm:h-48 w-full bg-gradient-to-r from-amber-900 via-emerald-900 to-purple-950">
          <img
            src="/images/wasa-hero.jpg"
            alt="Nigerian Army Signals WASA 2026 Cultural Activities and Parade"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062B22]/80 via-transparent to-[#062B22]/25" />
          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] sm:text-xs font-semibold text-white/95">
            <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm border border-[#D4AF37]/40">
              {event.dateLabel}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm border border-[#D4AF37]/40">
              {event.timeLabel}
            </span>
          </div>
        </div>
      </motion.div>

      {/* 3x2 Quick-Access Grid (2x3 on very narrow screens) */}
      <div className="w-full px-4">
        <div className="grid grid-cols-2 min-[360px]:grid-cols-3 gap-2.5">
          {quickCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26 + idx * 0.04 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onNavigate(card.target)}
                className="group relative rounded-2xl bg-gradient-to-b from-[#0D4A38]/90 to-[#041D17]/95 border border-[#D4AF37]/50 p-3 flex flex-col items-center justify-between text-center min-h-[92px] shadow-lg hover:border-[#F5D061] transition-colors cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#F5D061] group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <span className="text-[11px] font-bold text-white leading-tight">
                    {card.label}
                  </span>
                  <ChevronRight className="w-3 h-3 text-[#F5D061] shrink-0" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Live Event Countdown (19 Dec 2026) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42 }}
        className="w-full px-4 pt-1"
      >
        <div className="relative rounded-2xl bg-[#041D17]/90 border border-[#D4AF37]/55 p-3.5 pt-5 text-center shadow-xl">
          {/* Gold Pill Header */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold-gradient shadow-md whitespace-nowrap">
            <p className="text-[11px] font-extrabold tracking-wider uppercase text-[#062B22]">
              {timeLeft.isPast ? 'Event Live' : 'Event Countdown'}
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Days', value: pad(timeLeft.days) },
              { label: 'Hours', value: pad(timeLeft.hours) },
              { label: 'Minutes', value: pad(timeLeft.minutes) },
              { label: 'Seconds', value: pad(timeLeft.seconds) },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl bg-[#FDFBF7] text-[#062B22] py-2 px-1 shadow-inner border border-[#D4AF37]/30"
              >
                <motion.div
                  key={unit.value}
                  initial={{ y: -4, opacity: 0.6 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="text-lg sm:text-xl font-extrabold tabular-nums leading-none"
                >
                  {unit.value}
                </motion.div>
                <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-emerald-900/70 mt-1">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
