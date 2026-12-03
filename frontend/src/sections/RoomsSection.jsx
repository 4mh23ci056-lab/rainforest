import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROOMS_DATA } from '../config/resortData';
import RoomDetailModal from '../components/RoomDetailModal';
import FittedRoomImage from '../components/FittedRoomImage';
import { GoldenFlourish } from '../components/DecorativeLeaves';

export default function RoomsSection() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const navigate = useNavigate();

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
            OUR ROOMS
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF]">
            Stay in Comfort, Embrace Nature
          </h2>
          <GoldenFlourish className="mx-auto my-4 h-5 w-48" />
          <p className="text-sm sm:text-base text-[#F8F4EF]/75">
            Choose from our beautifully designed rooms with stunning views.
          </p>
        </motion.div>

        {/* 3 Room Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOMS_DATA.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              onClick={() => setSelectedRoom(room)}
              className="group relative flex flex-col overflow-hidden rounded-lg gold-border-glow bg-[#10190F] cursor-pointer transition-all duration-500"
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
              </div>

              {/* Card Text */}
              <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-[#10190F] to-[#08080B] p-5 text-center">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F8F4EF] transition-colors group-hover:text-[#E9D5AC]">
                    {room.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#D9B77C]">
                    {room.subtitle}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F8F4EF]/80 transition-colors group-hover:text-[#E9D5AC]">
                  View Details <ArrowRight className="h-3.5 w-3.5 text-[#D9B77C]" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Rooms Button */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => {
              navigate('/rooms');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-outline-gold rounded-md px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
          >
            <span>View All Rooms</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Room Details Modal */}
      <RoomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </section>
  );
}
