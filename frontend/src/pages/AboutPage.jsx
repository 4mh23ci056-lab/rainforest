import { motion } from 'framer-motion';
import { Leaf, Mountain, HeartHandshake, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import BookingCTASection from '../sections/BookingCTASection';
import { RESORT_ASSETS } from '../config/assets';
import { useBooking } from '../hooks/useBooking';
import { usePageMeta } from '../hooks/usePageMeta';

const PILLARS = [
  {
    icon: Mountain,
    title: 'Western Ghats Surroundings',
    text: 'Surrounded by the beautiful greenery, misty hills, coffee plantations, and scenic landscapes of Sakleshpur in Karnataka’s Western Ghats.',
  },
  {
    icon: HeartHandshake,
    title: 'Comfortable Stays & Buffet Dining',
    text: 'Thoughtful accommodation for couples, families, friends, and groups—complete with Welcome Drink, Buffet Lunch, Evening Hi-Tea with Snacks, Buffet Dinner, and Buffet Breakfast.',
  },
  {
    icon: Leaf,
    title: 'Adventure & Recreation',
    text: 'Enjoy rope adventure activities, kayaking, pedal boating, mud volleyball, swimming pool, rain dance with music, nature walks, bonfire with music, and indoor/outdoor games.',
  },
];

export default function AboutPage() {
  const { openBookingModal } = useBooking();
  usePageMeta(
    'About Us | Sakleshpur Rainforest Resort',
    'Escape into nature at Sakleshpur Rainforest Resort—best nature stay, adventure & weekend getaway from Bangalore in the Western Ghats of Karnataka.'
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
        eyebrow="ABOUT OUR RESORT"
        title="Best Nature Stay & Weekend Getaway in Sakleshpur"
        subtitle="Surrounded by the beautiful greenery, misty hills, and scenic landscapes of the Western Ghats in Karnataka."
        image={RESORT_ASSETS.about.mountains}
      />

      {/* Resort Introduction */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D9B77C]">
              SAKESHPUR RAINFOREST RESORT
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F8F4EF]">
              Nature, Comfort, Food &amp; Adventure in One Destination
            </h2>
            <p className="text-sm sm:text-base text-[#F8F4EF]/85 leading-relaxed">
              Escape into nature and experience a refreshing holiday at Sakleshpur Rainforest Resort,
              surrounded by the beautiful greenery, misty hills and scenic landscapes of the Western
              Ghats in Karnataka.
            </p>
            <p className="text-sm sm:text-base text-[#F8F4EF]/75 leading-relaxed">
              Whether you are planning a family vacation, couples getaway, friends&apos; trip, group
              outing or weekend getaway from Bangalore, enjoy a memorable combination of comfortable
              stays, delicious buffet meals, adventure activities and relaxing nature experiences.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="btn-luxury-gold rounded-md px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Plan Your Stay</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-lg gold-border-glow h-64 sm:h-72">
              <img
                src={RESORT_ASSETS.about.waterfall}
                alt="Rainforest waterfall in Sakleshpur"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-lg gold-border-glow h-64 sm:h-72 mt-6">
              <img
                src={RESORT_ASSETS.about.flowers}
                alt="Tropical flowers at Rainforest Resort"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl glass-plum gold-border-glow p-7 space-y-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9B77C]/50 bg-[#10190F] text-[#D9B77C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#F8F4EF]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#F8F4EF]/75 leading-relaxed">{pillar.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <BookingCTASection />
    </motion.main>
  );
}
