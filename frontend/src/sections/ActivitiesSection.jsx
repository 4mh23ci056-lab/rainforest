import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, UtensilsCrossed, Compass } from 'lucide-react';
import { ALL_RESORT_ACTIVITIES, DINING_INCLUSIONS } from '../config/resortData';
import { RESORT_ASSETS } from '../config/assets';
import { GoldenFlourish } from '../components/DecorativeLeaves';
import ActivityCardsGrid from '../components/ActivityCardsGrid';

const AMBIENT_PARTICLES = [
  { id: 'p1', left: '8%', top: '18%', size: 4, duration: 7, delay: 0 },
  { id: 'p2', left: '19%', top: '72%', size: 3, duration: 8.5, delay: 1.2 },
  { id: 'p3', left: '34%', top: '30%', size: 5, duration: 9, delay: 0.6 },
  { id: 'p4', left: '46%', top: '82%', size: 3, duration: 7.5, delay: 2.1 },
  { id: 'p5', left: '62%', top: '14%', size: 4, duration: 8, delay: 0.9 },
  { id: 'p6', left: '78%', top: '56%', size: 3, duration: 6.8, delay: 1.7 },
  { id: 'p7', left: '88%', top: '24%', size: 5, duration: 9.2, delay: 0.4 },
  { id: 'p8', left: '92%', top: '80%', size: 3, duration: 7.8, delay: 1.5 },
];

export default function ActivitiesSection() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  const navigateAndScrollTop = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="activities"
      className="relative overflow-hidden bg-[#08080B] py-20 lg:py-28"
    >
      {/* Layered Cinematic Rainforest Background with Gentle Parallax */}
      <motion.div
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0"
      >
        <img
          src={RESORT_ASSETS.activities.background}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full scale-105 object-cover opacity-25"
        />
      </motion.div>

      {/* Deep Forest Black & Purple Atmospheric Lighting Overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08080B] via-[#08080B]/70 to-[#08080B]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080B]/95 via-[#25152D]/65 to-[#10190F]/85" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#65406F]/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#D9B77C]/10 blur-[140px]" />

      {/* Subtle Golden Decorative Hairlines */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9B77C]/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D9B77C]/35 to-transparent" />

      {/* Subtle Floating Golden Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {AMBIENT_PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.15, 0.55, 0.15],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#E9D5AC] shadow-[0_0_10px_rgba(233,213,172,0.7)]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
            <span>THINGS TO DO</span>
          </span>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF] leading-[1.12]">
            Experience Adventure &amp;{' '}
            <span className="italic text-gold-gradient">Outdoor Activities</span>
          </h2>

          <GoldenFlourish className="my-5 mx-auto h-5 w-44" />

          <p className="text-sm sm:text-base text-[#F8F4EF]/80 leading-relaxed font-light">
            Make your Sakleshpur holiday more exciting with a variety of adventure and recreational
            activities. Enjoy thrilling rope adventure activities, kayaking, pedal boating and mud
            volleyball while exploring the resort&apos;s recreational facilities.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigateAndScrollTop('/activities')}
              className="btn-luxury-gold w-full sm:w-auto rounded-md px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Experiences</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigateAndScrollTop('/about')}
              className="btn-outline-gold w-full sm:w-auto rounded-md px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Discover Our Resort</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Full Activities & Dining Experience Panels */}
        <div className="mt-12 space-y-7">
          {/* 15 Resort Activities & Games as Simple Photo Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl glass-plum gold-border-glow p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B77C]">
                <Compass className="h-4 w-4" />
                <span>Activities and Experiences Include</span>
              </div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#E9D5AC]/75">
                {ALL_RESORT_ACTIVITIES.length} Resort Experiences
              </span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-[#F8F4EF]/75 max-w-3xl">
              From adventure enthusiasts to families looking for a relaxing holiday, enjoy a variety
              of indoor, outdoor, and water experiences throughout your stay.
            </p>
            <div className="mt-6">
              <ActivityCardsGrid />
            </div>
          </motion.div>

          {/* Delicious Food & Dining Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-2xl glass-dark gold-border-glow p-6 sm:p-8 space-y-5"
          >
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B77C]">
                <UtensilsCrossed className="h-4 w-4" />
                <span>Delicious Food &amp; Dining Experience</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[#F8F4EF]/80 leading-relaxed">
                Enjoy a delightful dining experience with freshly prepared buffet meals during your
                stay—complete with refreshing surroundings and memorable dining moments.
              </p>
            </div>
            <ul className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar lg:justify-between">
              {DINING_INCLUSIONS.map((meal) => (
                <li
                  key={meal}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#D9B77C]/35 bg-[#08080B]/60 px-4 py-2 text-xs sm:text-sm text-[#F8F4EF]/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9B77C]" />
                  <span>{meal}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
