import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ items, currentIndex, onClose, onPrev, onNext }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && items[currentIndex];
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080B]/95 backdrop-blur-xl p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B77C]/50 bg-[#10190F]/80 text-[#E9D5AC] hover:bg-[#D9B77C] hover:text-[#08080B] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9B77C]/45 bg-[#08080B]/75 text-[#E9D5AC] hover:border-[#E9D5AC] hover:bg-[#25152D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Image Container */}
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={currentItem.image}
              alt={currentItem.alt || currentItem.title}
              className="max-h-[76vh] w-auto rounded-lg border border-[#D9B77C]/60 object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="font-serif text-xl text-[#F8F4EF]">{currentItem.title}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D9B77C]">
                {currentItem.category} &bull; {currentIndex + 1} / {items.length}
              </p>
            </div>
          </motion.div>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9B77C]/45 bg-[#08080B]/75 text-[#E9D5AC] hover:border-[#E9D5AC] hover:bg-[#25152D] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
