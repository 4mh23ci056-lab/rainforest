import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Compass, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import BookingCTASection from '../sections/BookingCTASection';
import ActivityDetailModal from '../components/ActivityDetailModal';
import ActivityCardsGrid from '../components/ActivityCardsGrid';
import {
  ACTIVITIES_DATA,
  DINING_INCLUSIONS,
} from '../config/resortData';
import { RESORT_ASSETS } from '../config/assets';
import { useBooking } from '../hooks/useBooking';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ActivitiesPage() {
  const [selectedActivity, setSelectedActivity] = useState(null);
  const { openBookingModal } = useBooking();

  usePageMeta(
    'Activities & Experiences | Rainforest Resort Sakleshpur',
    'Discover mountain trekking, guided nature walks, evening bonfires, bird watching, and a refreshing swimming pool at Rainforest Resort Sakleshpur.'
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
        eyebrow="THINGS TO DO"
        title="Experience Adventure & Outdoor Activities"
        subtitle="Enjoy rope adventure activities, kayaking, pedal boating, mud volleyball, swimming pool, rain dance with music, indoor games, and buffet dining."
        image={RESORT_ASSETS.activities.trekking}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {ACTIVITIES_DATA.map((activity, idx) => (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="flex flex-col overflow-hidden rounded-xl glass-plum gold-border-glow"
            >
              <div
                onClick={() => setSelectedActivity(activity)}
                className="h-56 overflow-hidden cursor-pointer group"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#F8F4EF]">
                    {activity.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#E9D5AC]/85">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#D9B77C]" />
                      {activity.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Compass className="h-3.5 w-3.5 text-[#D9B77C]" />
                      {activity.difficulty}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#F8F4EF]/80 leading-relaxed">
                    {activity.details}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D9B77C]/20 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(activity)}
                    className="text-xs uppercase tracking-wider text-[#D9B77C] hover:text-[#E9D5AC] cursor-pointer"
                  >
                    Read More
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal('Executive Room', `Enquiry for ${activity.title} activity`)
                    }
                    className="btn-luxury-gold rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Full List of Activities & Buffet Dining */}
        <div className="mt-14 space-y-7">
          <div className="rounded-2xl glass-plum gold-border-glow p-7">
            <h2 className="font-serif text-2xl font-semibold text-[#F8F4EF]">
              Activities and Experiences Include
            </h2>
            <div className="mt-5">
              <ActivityCardsGrid />
            </div>
          </div>

          <div className="rounded-2xl glass-dark gold-border-glow p-7 space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#F8F4EF]">
                Delicious Food &amp; Dining Experience
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#F8F4EF]/75">
                Freshly prepared buffet meals included during your stay:
              </p>
            </div>
            <ul className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar lg:justify-between">
              {DINING_INCLUSIONS.map((meal) => (
                <li
                  key={meal}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#D9B77C]/35 bg-[#08080B]/60 px-4 py-2 text-xs sm:text-sm text-[#F8F4EF]/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9B77C]" />
                  <span>{meal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ActivityDetailModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />
      <BookingCTASection />
    </motion.main>
  );
}
