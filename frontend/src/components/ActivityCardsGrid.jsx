import { motion } from 'framer-motion';
import { ALL_RESORT_ACTIVITIES } from '../config/resortData';

export default function ActivityCardsGrid({ columnsClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5' }) {
  return (
    <div className={`grid ${columnsClass} gap-3.5 sm:gap-4`}>
      {ALL_RESORT_ACTIVITIES.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.3) }}
          className="group relative h-36 sm:h-40 overflow-hidden rounded-xl border border-[#D9B77C]/35 bg-[#08080B] transition-all duration-300 hover:border-[#E9D5AC]/80 hover:shadow-[0_10px_28px_rgba(8,8,11,0.85),0_0_20px_rgba(217,183,124,0.16)]"
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080B]/95 via-[#08080B]/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-3">
            <h3 className="font-serif text-sm sm:text-base font-semibold text-[#F8F4EF] leading-snug group-hover:text-[#E9D5AC] transition-colors">
              {item.title}
            </h3>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
