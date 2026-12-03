import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { HERO_SLIDES } from '../config/resortData';

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden bg-[#08080B] flex items-end"
    >
      {/* Background Carousel with Slow Cinematic Zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1 }, scale: { duration: 7.5, ease: 'easeOut' } }}
          className="absolute inset-0 overflow-visible"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.alt}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric Sunset Purple & Deep Forest Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#08080B]/90 via-[#25152D]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-transparent to-[#08080B]/55" />

      {/* Hero Content (Lower-Left Aligned) */}
      <div className="relative z-10 w-full max-w-7xl flex flex-col items-start text-left px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pb-18 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md lg:max-w-lg"
        >
          <p className="font-script text-2xl sm:text-3xl lg:text-4xl text-[#E9D5AC] drop-shadow-md">
            {currentSlide.eyebrow}
          </p>

          <h1 className="mt-0.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F8F4EF] leading-[1.08] drop-shadow-lg">
            {currentSlide.title}
          </h1>

          <div className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#D9B77C]">
            <MapPin className="h-3.5 w-3.5 text-[#D9B77C]" />
            <span>{currentSlide.location}</span>
          </div>

          <p className="mt-3 max-w-md text-xs sm:text-sm text-[#F8F4EF]/85 leading-relaxed font-light">
            {currentSlide.description}
          </p>
        </motion.div>
      </div>

      {/* Carousel indicators removed */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3"
        role="tablist"
        aria-label="Hero slide indicators"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${idx + 1}: ${slide.location}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-400 cursor-pointer ${
                isActive
                  ? 'w-8 bg-[#D9B77C] shadow-[0_0_12px_rgba(217,183,124,0.65)]'
                  : 'w-2.5 bg-[#F8F4EF]/40 hover:bg-[#E9D5AC]/75'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
