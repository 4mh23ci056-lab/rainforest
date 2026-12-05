import { motion } from 'framer-motion';
import { Check, Compass, Sparkles } from 'lucide-react';
import { GETAWAY_AUDIENCE, WHY_CHOOSE_POINTS } from '../config/resortData';
import { GoldenFlourish } from '../components/DecorativeLeaves';

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative overflow-hidden bg-gradient-to-b from-[#08080B] via-[#10190F]/80 to-[#08080B] py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(101,64,111,0.14),transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
            WEEKEND GETAWAY FROM BANGALORE
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF]">
            Why Choose{' '}
            <span className="italic text-gold-gradient">Sakleshpur Rainforest Resort?</span>
          </h2>
          <GoldenFlourish className="mx-auto my-4 h-5 w-48" />
          <p className="text-sm sm:text-base text-[#F8F4EF]/80 leading-relaxed font-light">
            Looking for a peaceful weekend getaway from Bangalore? Escape city life and enjoy a
            refreshing holiday amidst the greenery of Sakleshpur—with comfortable accommodation,
            delicious meals, swimming pool access, adventure activities, and scenic surroundings in
            one memorable holiday destination.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left: A Perfect Weekend Getaway from Bangalore */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 rounded-2xl glass-plum gold-border-glow p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77C]">
                <Compass className="h-4 w-4" />
                <span>A Perfect Weekend Getaway</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F8F4EF]">
                An Excellent Choice For
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#F8F4EF]/75 leading-relaxed">
                Designed for every kind of traveller seeking nature, adventure, great food, and
                recreation in the Western Ghats:
              </p>

              <ul className="mt-5 space-y-2.5">
                {GETAWAY_AUDIENCE.map((audience) => (
                  <li
                    key={audience}
                    className="flex items-center gap-2.5 text-sm text-[#F8F4EF]/90"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#D9B77C]" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Why Choose Sakleshpur Rainforest Resort? */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl glass-dark gold-border-glow p-6 sm:p-8"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77C]">
              <Sparkles className="h-4 w-4" />
              <span>Resort Highlights</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F8F4EF]">
              Everything You Need for a Memorable Holiday
            </h3>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-[#D9B77C]/20 bg-[#08080B]/45 p-3.5 text-xs sm:text-sm text-[#F8F4EF]/85"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B77C]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
