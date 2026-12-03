import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Clock,
  Navigation,
  MessageCircle,
  Sparkles,
  Check,
  Calendar,
} from 'lucide-react';
import {
  buildGoogleMapsDirectionsUrl,
  formatDistanceBadge,
} from '../config/destinationsData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function DestinationDetailModal({ destination, origin, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && destination) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [destination, onClose]);

  const mapsUrl = destination ? buildGoogleMapsDirectionsUrl(destination, origin) : '#';
  const whatsappUrl = destination
    ? buildWhatsAppUrl(
        `Hello Rainforest Resort, I would like to know more about visiting ${destination.name}. Please share the travel information and recommendations.`
      )
    : '#';

  return (
    <AnimatePresence>
      {destination && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#08080B]/85 backdrop-blur-md overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="destination-modal-title"
            className="relative w-full max-w-2xl my-auto rounded-2xl glass-dark gold-border-glow overflow-hidden text-[#F8F4EF] shadow-2xl max-h-[92vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close destination details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B77C]/55 bg-[#08080B]/80 text-[#E9D5AC] hover:bg-[#D9B77C] hover:text-[#08080B] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Large Destination Photograph */}
            <div className="relative h-60 sm:h-80 overflow-hidden bg-[#08080B]">
              <img
                src={destination.image}
                alt={destination.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/30 to-transparent" />

              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 pr-12">
                <span className="rounded-full border border-[#E9D5AC]/70 bg-[#08080B]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E9D5AC] backdrop-blur-sm">
                  {formatDistanceBadge(destination.distanceKm, destination.isEstimate)}
                </span>
                {destination.travelLabel && (
                  <span className="rounded-full border border-[#D9B77C]/35 bg-[#25152D]/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F8F4EF]/90 backdrop-blur-sm">
                    {destination.travelLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D9B77C]">
                  {destination.category}
                </span>
                <h3
                  id="destination-modal-title"
                  className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]"
                >
                  {destination.name}
                </h3>
              </div>

              {/* Distance & Driving Time */}
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B77C]/35 bg-[#08080B]/55 px-3.5 py-1.5 text-[#E9D5AC]">
                  <MapPin className="h-3.5 w-3.5 text-[#D9B77C]" />
                  <span>
                    {destination.isEstimate
                      ? `~${destination.distanceKm} km (Est. from Sakleshpur town)`
                      : `${destination.distanceKm} km from Rainforest Resort`}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B77C]/35 bg-[#08080B]/55 px-3.5 py-1.5 text-[#E9D5AC]">
                  <Clock className="h-3.5 w-3.5 text-[#D9B77C]" />
                  <span>
                    {destination.durationText} drive
                    {destination.isEstimate ? ' (estimate)' : ''}
                  </span>
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#F8F4EF]/85 leading-relaxed">
                {destination.fullDescription || destination.description}
              </p>

              {/* Interesting Highlights */}
              {destination.highlights?.length > 0 && (
                <div className="rounded-xl border border-[#D9B77C]/25 bg-[#08080B]/45 p-4 sm:p-5">
                  <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77C]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Highlights</span>
                  </h4>
                  <ul className="space-y-2">
                    {destination.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F4EF]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B77C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verified Best Time to Visit */}
              {destination.bestTimeToVisit && (
                <div className="flex items-start gap-2.5 rounded-lg border border-[#D9B77C]/20 bg-[#10190F]/60 px-4 py-3 text-xs sm:text-sm text-[#F8F4EF]/85">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B77C]" />
                  <div>
                    <span className="font-semibold text-[#E9D5AC]">Best Time to Visit: </span>
                    <span>{destination.bestTimeToVisit}</span>
                  </div>
                </div>
              )}

              {/* Actions: Google Maps Navigation + WhatsApp Enquiry */}
              <div className="pt-4 border-t border-[#D9B77C]/20 flex flex-col sm:flex-row gap-3 sm:justify-between">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold rounded-md px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask Us About This Place</span>
                </a>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-gold rounded-md px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Navigate in Google Maps</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
