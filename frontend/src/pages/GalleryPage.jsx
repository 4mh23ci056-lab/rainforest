import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import LightboxModal from '../components/LightboxModal';
import BookingCTASection from '../sections/BookingCTASection';
import { GALLERY_ITEMS } from '../config/resortData';
import { RESORT_ASSETS } from '../config/assets';
import { usePageMeta } from '../hooks/usePageMeta';

const CATEGORIES = ['All', 'Resort', 'Rooms', 'Nature', 'Landscapes', 'Dining', 'Activities'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  usePageMeta(
    'Gallery | Rainforest Resort Sakleshpur',
    'Browse photographs of Rainforest Resort Sakleshpur: cottages, waterfalls, misty hills, outdoor dining, and rainforest activities.'
  );

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#08080B]"
    >
      <PageHero
        eyebrow="OUR GALLERY"
        title="Moments That Last Forever"
        subtitle="A visual journey through our cottages, waterfalls, twilight paths, and misty hills."
        image={RESORT_ASSETS.gallery.exterior}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#D9B77C] text-[#08080B] font-semibold shadow-[0_0_16px_rgba(217,183,124,0.4)]'
                    : 'border border-[#D9B77C]/35 bg-[#10190F]/70 text-[#E9D5AC] hover:border-[#E9D5AC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-64 sm:h-72 overflow-hidden rounded-xl gold-border-glow bg-[#10190F] cursor-pointer text-left"
            >
              <img
                src={item.image}
                alt={item.alt || item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080B]/90 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#08080B]/70 text-[#E9D5AC] opacity-0 group-hover:opacity-100 transition-opacity border border-[#D9B77C]/45">
                <Maximize2 className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D9B77C]">
                  {item.category}
                </p>
                <p className="font-serif text-lg text-[#F8F4EF]">{item.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
        }
        onNext={() => setLightboxIndex((prev) => (prev + 1) % filteredItems.length)}
      />

      <BookingCTASection />
    </motion.main>
  );
}
