import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { ROOMS_DATA } from '../config/resortData';
import RoomDetailModal from '../components/RoomDetailModal';
import FittedRoomImage from '../components/FittedRoomImage';
import { GoldenFlourish } from '../components/DecorativeLeaves';
import { useBooking } from '../hooks/useBooking';

export default function RoomsSection() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const { openBookingModal } = useBooking();

  return (
    <section id="rooms" className="relative bg-[#08080B] py-20 lg:py-28">
      {/* Subtle Purple Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(101,64,111,0.16),transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
            STAY &amp; PACKAGES
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF]">
            Rooms &amp; Day Out Packages in{' '}
            <span className="italic text-gold-gradient">Sakleshpur</span>
          </h2>
          <GoldenFlourish className="mx-auto my-4 h-5 w-48" />
          <p className="text-sm sm:text-base text-[#F8F4EF]/80 leading-relaxed">
            Explore all six overnight stay and day-out packages with per-person pricing inclusive of
            all taxes, buffet meals, swimming pool, and adventure activities.
          </p>
        </motion.div>

        {/* All 6 Room & Package Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOMS_DATA.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              onClick={() => setSelectedRoom(room)}
              className="group relative flex flex-col overflow-hidden rounded-xl gold-border-glow bg-[#10190F] cursor-pointer transition-all duration-500"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-[#D9B77C]/20">
                <FittedRoomImage
                  src={room.image}
                  alt={`${room.name} - ${room.subtitle}`}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Subtle Golden Inner Frame */}
                <div className="pointer-events-none absolute inset-2 z-20 rounded border border-[#D9B77C]/25 transition-colors duration-300 group-hover:border-[#E9D5AC]/65" />
                <span className="absolute top-3 right-3 z-20 rounded-full border border-[#D9B77C]/60 bg-[#08080B]/85 px-3 py-1 text-xs font-semibold text-[#E9D5AC] backdrop-blur-sm">
                  {room.price}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-[#10190F] to-[#08080B] p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F8F4EF] transition-colors group-hover:text-[#E9D5AC]">
                      {room.name}
                    </h3>
                  </div>

                  <p className="mt-1 text-sm font-semibold text-[#E9D5AC]">
                    {room.price}{' '}
                    <span className="text-xs font-normal text-[#F8F4EF]/75">
                      ({room.taxNote})
                    </span>
                  </p>

                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#D9B77C]/30 bg-[#08080B]/60 px-3 py-1 text-xs text-[#D9B77C]">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>Timings: {room.timings}</span>
                  </div>

                  <div className="mt-4 border-t border-[#D9B77C]/20 pt-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9B77C] mb-2">
                      Package Inclusions
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#F8F4EF]/85">
                      {room.amenities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#D9B77C]" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D9B77C]/20 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F8F4EF]/80 transition-colors group-hover:text-[#E9D5AC]">
                    View Details <ArrowRight className="h-3.5 w-3.5 text-[#D9B77C]" />
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openBookingModal(room.name);
                    }}
                    className="btn-luxury-gold rounded-md px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Room Details Modal */}
      <RoomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </section>
  );
}
