import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RESORT_ASSETS } from '../config/assets';
import { GoldenLeaf } from '../components/DecorativeLeaves';

export default function AboutSection() {
  const navigate = useNavigate();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#10190F] py-20 lg:py-28"
    >
      {/* Cinematic Rainforest Background with Dark Overlay */}
      <div className="absolute inset-0">
        <img
          src={RESORT_ASSETS.about.background}
          alt="Misty rainforest hills of Sakleshpur"
          loading="lazy"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080B] via-[#10190F]/90 to-[#08080B]" />
      </div>

      {/* Subtle Floating Golden Leaf Accents */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 right-8 hidden lg:block opacity-25"
      >
        <GoldenLeaf className="h-36 w-24" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: 3-Image Decorative Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative mx-auto w-full max-w-lg h-[380px] sm:h-[440px]"
          >
            {/* Decorative Gold Leaf Behind Collage */}
            <div className="pointer-events-none absolute -top-6 -left-4 z-0 opacity-45">
              <GoldenLeaf className="h-32 w-20 -rotate-12" />
            </div>
            <div className="pointer-events-none absolute -bottom-6 right-2 z-0 opacity-40">
              <GoldenLeaf className="h-28 w-20 rotate-45" />
            </div>

            {/* Frame 1: Rainforest Waterfall (Main Back-Left) */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: -1 }}
              transition={{ duration: 0.4 }}
              className="absolute top-0 left-2 sm:left-4 z-10 w-[62%] h-[62%] -rotate-3 overflow-hidden rounded-lg border-2 border-[#D9B77C]/70 shadow-2xl bg-[#08080B]"
            >
              <img
                src={RESORT_ASSETS.about.waterfall}
                alt="Cascading rainforest waterfall in Sakleshpur"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>

            {/* Frame 2: Misty Green Mountains (Top-Right) */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: 2 }}
              transition={{ duration: 0.4 }}
              className="absolute top-12 right-0 sm:right-2 z-20 w-[56%] h-[54%] rotate-3 overflow-hidden rounded-lg border-2 border-[#E9D5AC]/75 shadow-2xl bg-[#08080B]"
            >
              <img
                src={RESORT_ASSETS.about.mountains}
                alt="Misty green mountains of Sakleshpur"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>

            {/* Frame 3: Tropical Flowers (Bottom-Center) */}
            <motion.div
              whileHover={{ scale: 1.04, rotate: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-0 left-[18%] z-30 w-[54%] h-[48%] -rotate-2 overflow-hidden rounded-lg border-2 border-[#D9B77C] shadow-[0_20px_50px_rgba(8,8,11,0.85)] bg-[#08080B]"
            >
              <img
                src={RESORT_ASSETS.about.flowers}
                alt="Exotic tropical flowers in the rainforest"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
              SAKLESHPUR RAINFOREST RESORT
            </span>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF] leading-tight">
              Best Nature Stay, Adventure &amp;{' '}
              <span className="text-gold-gradient">Weekend Getaway</span>
            </h2>

            <div className="my-5 mx-auto lg:mx-0 h-[1px] w-24 bg-gradient-to-r from-[#D9B77C] to-transparent" />

            <p className="text-sm sm:text-base text-[#F8F4EF]/85 leading-relaxed max-w-xl mx-auto lg:mx-0">
              If you are searching for the best resorts in Sakleshpur, a peaceful nature resort, or
              an adventure resort with comfortable accommodation and exciting activities, Sakleshpur
              Rainforest Resort is an ideal destination for your next holiday.
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#F8F4EF]/75 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Whether you are planning a family vacation, couples getaway, friends&apos; trip, group
              outing or weekend getaway from Bangalore, enjoy a memorable combination of comfortable
              stays, delicious food, adventure activities and relaxing nature experiences.
            </p>

            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => {
                  navigate('/about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-luxury-gold rounded-md px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Know More</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
