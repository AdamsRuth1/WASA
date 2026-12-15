import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Shield, Info, Car, Phone } from 'lucide-react';
import type { EventConfig } from '../data/eventData';

interface ProgrammeScreenProps {
  event: EventConfig;
}

export const ProgrammeScreen: React.FC<ProgrammeScreenProps> = ({ event }) => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'details'>('schedule');
  const [expandedId, setExpandedId] = useState<string | null>('s10');

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      transition={{ duration: 0.3 }}
      className="px-4 pt-2 pb-6 space-y-4"
    >
      {/* Segmented Control */}
      <div className="relative grid grid-cols-2 p-1 rounded-full bg-[#041D17] border border-[#D4AF37]/30 shadow-inner">
        {(['schedule', 'details'] as const).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative z-10 py-2 text-xs sm:text-sm font-bold capitalize transition-colors cursor-pointer ${
                isActive ? 'text-[#062B22]' : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="programmeTabIndicator"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gold-gradient shadow-md -z-10"
                />
              )}
              {tab}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'schedule' ? (
          <motion.div
            key="schedule"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl bg-[#FDFBF7] text-[#1A1D20] p-4 shadow-xl border border-[#D4AF37]/30"
          >
            <div className="relative pl-6 space-y-3 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#D4AF37] before:via-[#4A1C6B] before:to-emerald-700">
              {event.schedule.map((item, idx) => {
                const isExpanded = expandedId === item.id;
                const isActive = item.status === 'active';

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="relative"
                  >
                    {/* Timeline Dot */}
                    <span
                      className={`absolute -left-6 top-3.5 w-4 h-4 rounded-full border-2 border-white shadow-sm flex items-center justify-center ${
                        isActive
                          ? 'bg-[#4A1C6B] ring-4 ring-[#4A1C6B]/25'
                          : item.status === 'completed'
                          ? 'bg-[#0D6E3F]'
                          : 'bg-[#D4AF37]'
                      }`}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F5D061] animate-ping" />}
                    </span>

                    <button
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      className={`w-full text-left rounded-xl p-3 transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-gradient-to-r from-[#4A1C6B]/12 via-purple-100/70 to-[#D4AF37]/15 border-[#4A1C6B]/40 shadow-sm'
                          : 'bg-white/80 hover:bg-emerald-50/70 border-stone-200/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-extrabold tracking-wide text-[#0A3D2E]">
                              {item.time}
                            </span>
                            {isActive && (
                              <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-[#4A1C6B] text-[#F5D061]">
                                Now
                              </span>
                            )}
                          </div>
                          <h3 className="text-xs sm:text-sm font-bold text-[#1A1D20] leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-stone-500 shrink-0 mt-1 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-2.5 mt-2.5 border-t border-stone-200/80 space-y-2 text-xs text-stone-600">
                              {item.location && (
                                <p className="flex items-center gap-1.5 font-semibold text-[#0A3D2E]">
                                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                                  {item.location}
                                </p>
                              )}
                              {item.description && <p className="leading-relaxed">{item.description}</p>}
                              {item.subItems && (
                                <ul className="space-y-1 pt-1">
                                  {item.subItems.map((sub) => (
                                    <li key={sub} className="flex items-center gap-2 text-[11px] font-medium text-stone-700">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                                      {sub}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            {[
              {
                icon: Shield,
                title: 'Dress Code & Regimental Protocol',
                text: 'Officers & Soldiers: Ceremonial / Traditional Attire as ordered. Invited Guests: Traditional or Smart Formal.',
              },
              {
                icon: Car,
                title: 'Parking & Parade Ground Access',
                text: 'VIP Parking is designated at Gate 1 (Commandant’s Wing). General Guest Parking is at Signals Barracks Sports Complex.',
              },
              {
                icon: Info,
                title: 'About WASA',
                text: 'West African Social Activities (WASA) is a cherished Nigerian Army tradition celebrating cultural diversity, family bonds, and operational success.',
              },
              {
                icon: Phone,
                title: 'Protocol & Medical Desk',
                text: 'Signals Protocol Desk & Medical Aid Post are stationed beside Stand A throughout the event.',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl bg-[#FDFBF7] text-[#1A1D20] p-4 shadow-md border border-[#D4AF37]/30 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0A3D2E] text-[#F5D061] flex items-center justify-center shrink-0">
                  <card.icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#062B22]">{card.title}</h3>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">{card.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
