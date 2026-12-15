import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/eventData';

const CATEGORIES = ['All', 'Cultural', 'Parade', 'Activities'] as const;

export const GalleryScreen: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filtered =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      transition={{ duration: 0.3 }}
      className="px-4 pt-2 pb-6 space-y-4"
    >
      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => {
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#062B22]'
                  : 'text-emerald-100/80 bg-[#041D17] border border-[#D4AF37]/25 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="galleryFilterPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gold-gradient -z-10 shadow-md"
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Responsive Photo Grid */}
      <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <AnimatePresence>
          {filtered.map((item) => (
            <motion.button
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedItem(item)}
              className="group relative aspect-[4/4.5] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-lg text-left cursor-pointer bg-[#041D17]"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Photo Badge */}
              <div className="absolute top-2 right-2">
                <span className="w-6 h-6 rounded-full bg-black/55 text-white flex items-center justify-center backdrop-blur-sm">
                  <ImageIcon className="w-3 h-3" />
                </span>
              </div>

              {/* Caption */}
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F5D061]">
                  {item.category}
                </p>
                <p className="text-xs font-bold text-white leading-tight mt-0.5 line-clamp-2">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl overflow-hidden bg-[#062B22] border border-[#D4AF37]/50 shadow-2xl"
            >
              <div className="relative bg-black">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="w-full max-h-[60dvh] object-contain"
                />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F5D061]">
                  {selectedItem.category}
                </span>
                <h3 className="text-base font-bold text-white">{selectedItem.title}</h3>
                <p className="text-xs text-emerald-100/80 leading-relaxed">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
