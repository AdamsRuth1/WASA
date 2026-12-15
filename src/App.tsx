import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Home,
  CalendarDays,
  Users,
  Images,
  MoreHorizontal,
  ChevronLeft,
  Menu,
  X,
  Share2,
  HeartHandshake,
  Check,
} from 'lucide-react';
import { SignalsCrest } from './components/SignalsCrest';
import { WASA_2026_EVENT } from './data/eventData';
import { HomeScreen } from './screens/HomeScreen';
import { ProgrammeScreen } from './screens/ProgrammeScreen';
import { GuestsScreen } from './screens/GuestsScreen';
import { GalleryScreen } from './screens/GalleryScreen';
import { AppreciationScreen } from './screens/AppreciationScreen';

type TabId = 'home' | 'programme' | 'guests' | 'gallery' | 'appreciation';

const NAV_ITEMS: { id: TabId | 'more'; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'programme', label: 'Programme', icon: CalendarDays },
  { id: 'guests', label: 'Guests', icon: Users },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'more', label: 'More', icon: MoreHorizontal },
];

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [showMore, setShowMore] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const activeEvent = WASA_2026_EVENT;

  const screenTitle: Record<TabId, string> = {
    home: '',
    programme: 'Programme of Events',
    guests: 'Distinguished Guests',
    gallery: 'Event Gallery',
    appreciation: 'Appreciation',
  };

  const handleShare = async () => {
    const shareData = {
      title: `Nigerian Army Signals — ${activeEvent.badge}`,
      text: `${activeEvent.title} ${activeEvent.badge} at ${activeEvent.venue}`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share
      }
    } else {
      await navigator.clipboard?.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full flex justify-center bg-[#031611]">
      {/* Responsive Mobile-First App Shell */}
      <div className="relative w-full max-w-[480px] min-h-[100dvh] flex flex-col bg-emerald-ceremonial shadow-[0_0_60px_rgba(0,0,0,0.7)] sm:border-x sm:border-[#D4AF37]/20 overflow-hidden">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#062B22]/90 backdrop-blur-md border-b border-[#D4AF37]/20">
          {activeTab === 'home' ? (
            <button
              onClick={() => setShowMore(true)}
              className="p-2 -ml-2 rounded-full text-emerald-100 hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('home')}
              className="p-2 -ml-2 rounded-full text-emerald-100 hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Back to Home"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div className="flex items-center gap-2">
            {activeTab === 'appreciation' && <SignalsCrest size={28} />}
            {screenTitle[activeTab] ? (
              <h1 className="font-display text-sm sm:text-base font-bold tracking-wide text-white">
                {screenTitle[activeTab]}
              </h1>
            ) : (
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5D061]">
                {activeEvent.badge}
              </span>
            )}
          </div>

          <button
            onClick={handleShare}
            className="p-2 -mr-2 rounded-full text-emerald-100 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Share programme"
          >
            {copiedShare ? (
              <Check className="w-5 h-5 text-emerald-400" />
            ) : (
              <Share2 className="w-5 h-5" />
            )}
          </button>
        </header>

        {/* Main Scrollable Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <HomeScreen
                key="home"
                event={activeEvent}
                onNavigate={(tab) => setActiveTab(tab)}
              />
            )}
            {activeTab === 'programme' && <ProgrammeScreen key="programme" event={activeEvent} />}
            {activeTab === 'guests' && <GuestsScreen key="guests" event={activeEvent} />}
            {activeTab === 'gallery' && <GalleryScreen key="gallery" />}
            {activeTab === 'appreciation' && (
              <AppreciationScreen key="appreciation" event={activeEvent} />
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation Bar */}
        <nav className="fixed bottom-0 w-full max-w-[480px] z-30 bg-[#041D17]/95 backdrop-blur-lg border-t border-[#D4AF37]/25 px-2 pt-1.5 pb-safe">
          <div className="grid grid-cols-5 items-center">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === activeTab || (item.id === 'more' && activeTab === 'appreciation');
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'more') {
                      setShowMore(true);
                    } else {
                      setActiveTab(item.id);
                    }
                  }}
                  className="relative flex flex-col items-center justify-center py-1.5 gap-0.5 cursor-pointer"
                >
                  {isActive && (
                    <motion.div
                      layoutId="bottomNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute -top-1.5 w-8 h-1 rounded-full bg-gold-gradient"
                    />
                  )}
                  <Icon
                    className={`w-5 h-5 transition-colors ${
                      isActive ? 'text-[#F5D061]' : 'text-emerald-100/60'
                    }`}
                  />
                  <span
                    className={`text-[10px] font-semibold transition-colors ${
                      isActive ? 'text-[#F5D061]' : 'text-emerald-100/60'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* More Options Drawer */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMore(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end justify-center"
            >
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[480px] rounded-t-3xl bg-[#062B22] border-t-2 border-[#D4AF37] p-5 space-y-3 pb-8"
              >
                <div className="flex items-center justify-between pb-1">
                  <h2 className="font-display text-sm font-bold text-[#F5D061] uppercase tracking-wider">
                    More Options
                  </h2>
                  <button
                    onClick={() => setShowMore(false)}
                    className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setActiveTab('appreciation');
                    setShowMore(false);
                  }}
                  className="w-full flex items-center gap-3 p-3.5 rounded-2xl bg-[#FDFBF7] text-[#062B22] font-bold text-sm shadow-md cursor-pointer"
                >
                  <HeartHandshake className="w-5 h-5 text-[#8B1E1E]" />
                  Commander&apos;s Appreciation
                </button>

                <button
                  onClick={handleShare}
                  className="w-full flex items-center gap-3 p-3.5 rounded-2xl bg-[#041D17] border border-[#D4AF37]/35 text-white font-bold text-xs cursor-pointer"
                >
                  {copiedShare ? (
                    <Check className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Share2 className="w-5 h-5 text-[#F5D061]" />
                  )}
                  {copiedShare ? 'Programme Link Copied!' : 'Share Digital Programme'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
