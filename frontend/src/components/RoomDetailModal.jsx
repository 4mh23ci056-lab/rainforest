import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Check, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { useBooking } from '../hooks/useBooking';
import FittedRoomImage from './FittedRoomImage';

export default function RoomDetailModal({ room, onClose }) {
  const { openBookingModal } = useBooking();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && room) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [room, onClose]);

  return (
    <AnimatePresence>
      {room && (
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
            aria-labelledby="room-modal-title"
            className="relative w-full max-w-3xl my-auto rounded-xl glass-dark gold-border-glow overflow-hidden text-[#F8F4EF] shadow-2xl max-h-[92vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close room details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B77C]/50 bg-[#08080B]/75 text-[#E9D5AC] hover:bg-[#D9B77C] hover:text-[#08080B] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Top Image Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 bg-[#08080B]">
              <FittedRoomImage
                src={room.image}
                alt={room.name}
                loading="eager"
                className="sm:col-span-2 aspect-video sm:aspect-auto sm:h-72"
              />
              <div className="hidden sm:block h-72 overflow-hidden">
                <img
                  src={room.gallery?.[1] || room.image}
                  alt={`${room.name} view`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#D9B77C]/20 pb-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.22em] text-[#D9B77C]">
                    {room.subtitle}
                  </span>
                  <h3
                    id="room-modal-title"
                    className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]"
                  >
                    {room.name}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-sm font-semibold text-[#E9D5AC]">{room.priceLabel}</p>
                  <div className="mt-1 flex flex-wrap sm:justify-end items-center gap-3 text-xs text-[#F8F4EF]/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#D9B77C]" />
                      {room.timings}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#D9B77C]" />
                      {room.occupancy}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#F8F4EF]/85 leading-relaxed">{room.description}</p>

              {/* Sample Amenities */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77C]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Package Inclusions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#F8F4EF]/85"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#D9B77C]" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#D9B77C]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <span className="text-[11px] text-[#E9D5AC]/75">
                  {room.priceLabel} &bull; Timings: {room.timings}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const roomName = room.name;
                    onClose();
                    openBookingModal(roomName);
                  }}
                  className="btn-luxury-gold rounded-md px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book This Room</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
