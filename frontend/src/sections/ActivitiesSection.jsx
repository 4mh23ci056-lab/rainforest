import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ACTIVITIES_DATA } from '../config/resortData';
import { RESORT_ASSETS } from '../config/assets';
import ActivityDetailModal from '../components/ActivityDetailModal';
import { GoldenFlourish } from '../components/DecorativeLeaves';

const CARD_LAYOUTS = [
  {
    spanClass: 'col-span-2 sm:col-span-12',
    heightClass: 'h-[250px] sm:h-[290px]',
    variant: 'featured',
  },
  {
    spanClass: 'col-span-1 sm:col-span-7',
    heightClass: 'h-[185px] sm:h-[225px]',
    variant: 'medium',
  },
  {
    spanClass: 'col-span-1 sm:col-span-5',
    heightClass: 'h-[185px] sm:h-[225px]',
    variant: 'medium',
  },
  {
    spanClass: 'col-span-1 sm:col-span-5',
    heightClass: 'h-[170px] sm:h-[185px]',
    variant: 'small',
  },
  {
    spanClass: 'col-span-1 sm:col-span-7',
    heightClass: 'h-[170px] sm:h-[185px]',
    variant: 'small',
  },
];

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

function ActivityCard({ activity, layout, index, onSelect }) {
  const isFeatured = layout.variant === 'featured';
  const isSmall = layout.variant === 'small';

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(activity)}
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${layout.spanClass} ${layout.heightClass} w-full overflow-hidden rounded-xl border border-[#D9B77C]/35 bg-[#08080B] text-left shadow-[0_14px_38px_rgba(8,8,11,0.75)] transition-all duration-500 hover:border-[#E9D5AC]/85 hover:shadow-[0_18px_42px_rgba(8,8,11,0.9),0_0_28px_rgba(217,183,124,0.2)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D5AC]`}
    >
      {/* Full-bleed Photographic Background */}
      <img
        src={activity.image}
        alt={activity.title}
        loading="lazy"
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Atmospheric Dark & Purple Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080B]/95 via-[#08080B]/45 to-[#25152D]/15 transition-opacity duration-500 group-hover:via-[#08080B]/55" />
      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[#E9D5AC]/10 transition-all duration-500 group-hover:ring-[#E9D5AC]/40" />

      {/* Featured Signature Label */}
      {isFeatured && activity.badge && (
        <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#D9B77C]/60 bg-[#08080B]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9D5AC] backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-[#D9B77C]" />
          <span>{activity.badge}</span>
        </div>
      )}

      {/* Card Content */}
      <div
        className={`absolute inset-x-0 bottom-0 z-10 ${
          isFeatured ? 'p-4 sm:p-6' : isSmall ? 'p-3.5 sm:p-4' : 'p-3.5 sm:p-5'
        }`}
      >
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3
              className={`font-serif font-semibold text-[#F8F4EF] tracking-wide transition-colors duration-300 group-hover:text-[#E9D5AC] ${
                isFeatured
                  ? 'text-xl sm:text-2xl lg:text-3xl'
                  : isSmall
                    ? 'text-base sm:text-lg lg:text-xl'
                    : 'text-base sm:text-xl'
              }`}
            >
              {activity.title}
            </h3>

            <p
              className={`mt-1 text-[#F8F4EF]/80 leading-snug transition-all duration-300 ${
                isFeatured
                  ? 'text-xs sm:text-sm max-w-lg line-clamp-2 sm:opacity-90 sm:group-hover:opacity-100'
                  : 'text-[11px] sm:text-xs line-clamp-2 sm:max-h-0 sm:overflow-hidden sm:opacity-0 sm:translate-y-2 sm:group-hover:max-h-14 sm:group-hover:opacity-100 sm:group-hover:translate-y-0'
              }`}
            >
              {activity.shortDescription}
            </p>

            {isFeatured && (
              <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E9D5AC]">
                <span>Explore Experience</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D9B77C] transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            )}
          </div>

          {!isFeatured && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D9B77C]/40 bg-[#08080B]/65 text-[#D9B77C] backdrop-blur-sm transition-all duration-300 group-hover:border-[#E9D5AC] group-hover:bg-[#D9B77C]/15 group-hover:text-[#E9D5AC]">
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}

export default function ActivitiesSection() {
  const [selectedActivity, setSelectedActivity] = useState(null);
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Hero Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
              <span className="hidden lg:inline-block h-px w-7 bg-gradient-to-r from-transparent to-[#D9B77C]" />
              <span>THINGS TO DO</span>
            </span>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF] leading-[1.12]">
              Explore Beyond the{' '}
              <span className="italic text-gold-gradient">Ordinary</span>
            </h2>

            <GoldenFlourish className="my-5 mx-auto lg:mx-0 h-5 w-44" />

            <p className="text-sm sm:text-base text-[#F8F4EF]/80 leading-relaxed max-w-lg mx-auto lg:mx-0 font-light">
              Discover the wild beauty of Sakleshpur. From mist-covered mountain trails to magical
              evenings beneath the stars, every moment becomes an unforgettable experience.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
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

          {/* RIGHT COLUMN: Asymmetrical Photographic Activity Cards */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-12 gap-3.5 sm:gap-4">
            {ACTIVITIES_DATA.map((activity, idx) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                layout={CARD_LAYOUTS[idx] || CARD_LAYOUTS[CARD_LAYOUTS.length - 1]}
                index={idx}
                onSelect={setSelectedActivity}
              />
            ))}
          </div>
        </div>
      </div>

      <ActivityDetailModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />
    </section>
  );
}
