import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ArrowRight, Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ActivityDetailModal({ activity, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && activity) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activity, onClose]);

  const whatsappUrl = activity
    ? buildWhatsAppUrl(
        `Hello Rainforest Resort,\n\nI would like to enquire about the ${activity.title} experience during my stay at Sakleshpur.`
      )
    : '#';

  return (
    <AnimatePresence>
      {activity && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08080B]/85 backdrop-blur-md overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="activity-modal-title"
            className="relative w-full max-w-2xl my-auto rounded-2xl glass-plum gold-border-glow overflow-hidden text-[#F8F4EF] shadow-2xl"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close activity details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B77C]/55 bg-[#08080B]/80 text-[#E9D5AC] hover:bg-[#D9B77C] hover:text-[#08080B] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Large Activity Photograph */}
            <div className="relative h-60 sm:h-80 overflow-hidden bg-[#08080B]">
              <img
                src={activity.image}
                alt={activity.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/25 to-transparent" />
              {activity.badge && (
                <span className="absolute top-4 left-4 rounded-full border border-[#D9B77C]/60 bg-[#08080B]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9D5AC] backdrop-blur-sm">
                  {activity.badge}
                </span>
              )}
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D9B77C]">
                  Rainforest Experience
                </span>
                <h3
                  id="activity-modal-title"
                  className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]"
                >
                  {activity.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#F8F4EF]/85 leading-relaxed">
                {activity.details}
              </p>

              {/* Experience Highlights */}
              {activity.highlights?.length > 0 && (
                <div className="rounded-xl border border-[#D9B77C]/25 bg-[#08080B]/45 p-4 sm:p-5">
                  <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77C]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Experience Highlights</span>
                  </h4>
                  <ul className="space-y-2">
                    {activity.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F4EF]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B77C]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* WhatsApp Enquiry CTA */}
              <div className="pt-3 border-t border-[#D9B77C]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-[#E9D5AC]/75">
                  Connect with our concierge on WhatsApp for availability during your stay.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-gold rounded-md px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <span>Enquire via WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
