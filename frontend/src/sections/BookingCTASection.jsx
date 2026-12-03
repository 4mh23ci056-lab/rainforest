import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { RESORT_ASSETS } from '../config/assets';
import { RESORT_CONFIG } from '../config/resortConfig';
import { useBooking } from '../hooks/useBooking';

export default function BookingCTASection() {
  const { openBookingModal } = useBooking();

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 lg:py-28 border-t border-[#D9B77C]/25"
    >
      {/* Subtle Animated Sunset Background */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        <img
          src={RESORT_ASSETS.cta.background}
          alt="Purple sunset over Rainforest Resort Sakleshpur"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Purple Sunset & Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#25152D]/90 via-[#65406F]/55 to-[#08080B]/90" />
      <div className="absolute inset-0 bg-[#08080B]/45" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 rounded-2xl glass-dark gold-border-glow px-6 sm:px-12 py-12 lg:py-14">
          {/* Left/Center Content */}
          <div className="text-center lg:text-left">
            <h2 className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#E9D5AC] drop-shadow">
              Plan Your Getaway Today!
            </h2>
            <p className="mt-2 font-serif text-lg sm:text-xl text-[#F8F4EF]/90 tracking-wide">
              Experience the magic of Rainforest Resort
            </p>
          </div>

          {/* Right Side CTA & Phone */}
          <div className="flex flex-col items-center lg:items-end gap-4 shrink-0">


            <a
              href={`tel:${RESORT_CONFIG.whatsappNumber}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#E9D5AC] hover:text-[#F8F4EF] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D9B77C]" />
              <span>{RESORT_CONFIG.contactPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
