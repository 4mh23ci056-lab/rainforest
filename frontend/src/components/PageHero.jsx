import { motion } from 'framer-motion';

export default function PageHero({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative h-[340px] sm:h-[400px] overflow-hidden bg-[#08080B] flex items-end">
      <motion.img
        initial={{ scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#25152D]/65 to-[#08080B]/70" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
            {eyebrow}
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#F8F4EF]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#E9D5AC]/85">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
