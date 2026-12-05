import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Users, ArrowRight, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import BookingCTASection from '../sections/BookingCTASection';
import RoomDetailModal from '../components/RoomDetailModal';
import FittedRoomImage from '../components/FittedRoomImage';
import { ROOMS_DATA } from '../config/resortData';
import { RESORT_ASSETS } from '../config/assets';
import { useBooking } from '../hooks/useBooking';
import { usePageMeta } from '../hooks/usePageMeta';

export default function RoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const { openBookingModal } = useBooking();

  usePageMeta(
    'Rooms & Packages | Rainforest Resort Sakleshpur',
    'Explore Executive Room, Duplex Room, Dormitory, Nature Camping, Mini Day Out, and Max Day Out packages at Rainforest Resort Sakleshpur.'
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#08080B]"
    >
      <PageHero
        eyebrow="STAY & PACKAGES"
        title="Rooms & Day Out Packages in Sakleshpur"
        subtitle="Six curated overnight stays and day-out packages inclusive of all taxes, freshly prepared buffet meals, and resort activities."
        image={RESORT_ASSETS.rooms.executive}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-12">
        {ROOMS_DATA.map((room, idx) => (
          <motion.article
            key={room.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl glass-dark gold-border-glow overflow-hidden p-5 sm:p-7 items-center ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Room Image */}
            <div
              onClick={() => setSelectedRoom(room)}
              className={`lg:col-span-6 aspect-video overflow-hidden rounded-xl border border-[#D9B77C]/40 cursor-pointer group ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <FittedRoomImage
                src={room.image}
                alt={room.name}
                className="h-full w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Room Details */}
            <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs uppercase tracking-[0.24em] text-[#D9B77C]">
                    {room.subtitle}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]">
                    {room.name}
                  </h2>
                </div>
                <span className="text-sm font-semibold text-[#E9D5AC]">{room.priceLabel}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#F8F4EF]/75">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#D9B77C]" />
                  <span>Timings: {room.timings}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#D9B77C]" />
                  <span>{room.occupancy}</span>
                </span>
              </div>

              <p className="text-sm text-[#F8F4EF]/80 leading-relaxed">{room.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {room.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-xs text-[#F8F4EF]/80">
                    <Check className="h-3.5 w-3.5 text-[#D9B77C] shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBookingModal(room.name)}
                  className="btn-luxury-gold rounded-md px-6 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Enquire via WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className="btn-outline-gold rounded-md px-5 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wider cursor-pointer"
                >
                  View Gallery &amp; Info
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      <RoomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      <BookingCTASection />
    </motion.main>
  );
}
