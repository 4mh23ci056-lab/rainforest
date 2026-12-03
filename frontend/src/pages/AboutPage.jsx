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
    title: 'Resort Surroundings',
    text: 'Surrounded by the mist-draped peaks of Sakleshpur in Karnataka’s Western Ghats, every vista opens onto untouched rainforest canopies, natural streams, and crisp mountain air.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Hospitality',
    text: 'Warm Malnad hospitality meets quiet luxury. Our attentive team curates unhurried stays—from personalized nature walks to evening bonfires and comforting regional cuisine.',
  },
  {
    icon: Leaf,
    title: 'Nature & Sustainability',
    text: 'Designed in harmony with the forest floor, our timber-inspired architecture preserves native flora, minimizes light pollution, and champions mindful eco-conscious travel.',
  },
];

export default function AboutPage() {
  const { openBookingModal } = useBooking();
  usePageMeta(
    'About Us | Rainforest Resort Sakleshpur',
    'Discover the story, serene Western Ghats surroundings, warm hospitality, and sustainable luxury of Rainforest Resort in Sakleshpur, Karnataka.'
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
        title="A Hidden Paradise in Sakleshpur"
        subtitle="Where misty Western Ghats rainforests meet timeless luxury and heartfelt hospitality."
        image={RESORT_ASSETS.about.mountains}
      />

      {/* Resort Introduction */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D9B77C]">
              OUR SANCTUARY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F8F4EF]">
              Crafted for Quiet Luxury &amp; Deep Connection with Nature
            </h2>
            <p className="text-sm sm:text-base text-[#F8F4EF]/80 leading-relaxed">
              Nestled in the serene hills of Sakleshpur, Rainforest Resort offers a perfect blend
              of luxury and nature. Whether you seek relaxation, adventure, or quality time with
              your loved ones, our resort is your ideal getaway.
            </p>
            <p className="text-sm sm:text-base text-[#F8F4EF]/75 leading-relaxed">
              Sample Story (Editable): Inspired by the rich biodiversity of Karnataka’s coffee and
              rainforest belt, every pathway, cottage, and canopy deck is thoughtfully positioned
              to let nature take center stage.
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
