import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize2, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../config/resortData';
import LightboxModal from '../components/LightboxModal';
import { GoldenFlourish } from '../components/DecorativeLeaves';

export default function GallerySection() {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);
  const navigate = useNavigate();

  const total = GALLERY_ITEMS.length;

  useEffect(() => {
    if (isPaused || lightboxIndex !== null) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, lightboxIndex, total]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Show 5 visible items on desktop, wrapping seamlessly
  const visibleItems = Array.from({ length: 5 }, (_, offset) => {
    const idx = (startIndex + offset) % total;
    return { ...GALLERY_ITEMS[idx], originalIndex: idx };
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    touchStartX.current = null;
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#08080B] py-20 lg:py-28 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
            OUR GALLERY
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF]">
            Moments That Last Forever
          </h2>
          <GoldenFlourish className="mx-auto my-4 h-5 w-48" />
        </motion.div>

        {/* Carousel Wrapper */}
        <div
          className="relative mt-10"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous gallery photos"
            className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D9B77C]/55 bg-[#08080B]/85 text-[#E9D5AC] hover:bg-[#D9B77C] hover:text-[#08080B] transition-all shadow-lg cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* 5-Card Desktop Grid / Responsive Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={`${item.id}-${startIndex}`}
                type="button"
                initial={{ opacity: 0.65, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                onClick={() => setLightboxIndex(item.originalIndex)}
                className={`group relative h-56 sm:h-64 lg:h-72 overflow-hidden rounded-lg gold-border-glow bg-[#10190F] cursor-pointer text-left ${
                  idx >= 2 ? 'hidden sm:block' : ''
                } ${idx >= 3 ? 'sm:hidden lg:block' : ''}`}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080B]/90 via-transparent to-transparent opacity-70 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#08080B]/70 text-[#E9D5AC] opacity-0 group-hover:opacity-100 transition-opacity border border-[#D9B77C]/40">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#D9B77C]">
                    {item.category}
                  </p>
                  <p className="font-serif text-sm sm:text-base text-[#F8F4EF] line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next gallery photos"
            className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D9B77C]/55 bg-[#08080B]/85 text-[#E9D5AC] hover:bg-[#D9B77C] hover:text-[#08080B] transition-all shadow-lg cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* View Full Gallery */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => {
              navigate('/gallery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-outline-gold rounded-md px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Explore Full Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <LightboxModal
        items={GALLERY_ITEMS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) => (prev - 1 + total) % total)
        }
        onNext={() => setLightboxIndex((prev) => (prev + 1) % total)}
      />
    </section>
  );
}
