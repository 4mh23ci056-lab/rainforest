import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
  Compass,
  SlidersHorizontal,
  Info,
} from 'lucide-react';
import {
  DESTINATIONS_DATA,
  DESTINATION_FILTER_CATEGORIES,
  DESTINATION_SORT_OPTIONS,
  DEFAULT_RESORT_ORIGIN,
  formatDistanceBadge,
} from '../config/destinationsData';
import { RESORT_CONFIG } from '../config/resortConfig';
import { RESORT_ASSETS } from '../config/assets';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { GoldenFlourish } from '../components/DecorativeLeaves';
import DestinationDetailModal from '../components/DestinationDetailModal';
import NearbyDestinationsMap from '../components/NearbyDestinationsMap';

const INITIAL_VISIBLE_COUNT = 4;

function getGridSpanClass(index, isFeaturedLayout) {
  if (!isFeaturedLayout) {
    return 'md:col-span-1 lg:col-span-3';
  }
  if (index === 0) return 'md:col-span-2 lg:col-span-4';
  if (index === 1) return 'md:col-span-1 lg:col-span-2';
  return 'md:col-span-1 lg:col-span-3';
}

function DestinationCard({
  destination,
  index,
  isFeatured,
  spanClass,
  onExplore,
}) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello Rainforest Resort, I would like to know more about visiting ${destination.name}. Please share the travel information and recommendations.`
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.35), ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D9B77C]/35 bg-[#08080B] shadow-[0_14px_40px_rgba(8,8,11,0.75)] transition-all duration-500 hover:border-[#E9D5AC]/85 hover:shadow-[0_20px_48px_rgba(8,8,11,0.9),0_0_28px_rgba(217,183,124,0.18)] ${spanClass} ${
        isFeatured ? 'min-h-[380px] sm:min-h-[430px]' : 'min-h-[360px] sm:min-h-[390px]'
      }`}
    >
      {/* Full-bleed Photographic Background */}
      <div
        onClick={() => onExplore(destination)}
        className="absolute inset-0 cursor-pointer overflow-hidden"
      >
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/60 to-[#25152D]/20 transition-opacity duration-500 group-hover:via-[#08080B]/70" />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#E9D5AC]/10 transition-all duration-500 group-hover:ring-[#E9D5AC]/35" />
      </div>

      {/* Top Badges: Distance + Travel Category Label */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D5AC]/75 bg-[#08080B]/80 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E9D5AC] backdrop-blur-md shadow-md">
          <MapPin className="h-3 w-3 text-[#D9B77C]" />
          <span>{formatDistanceBadge(destination.distanceKm, destination.isEstimate)}</span>
        </span>

        {destination.travelLabel && (
          <span className="rounded-full border border-[#D9B77C]/40 bg-[#25152D]/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F8F4EF]/90 backdrop-blur-md">
            {destination.travelLabel}
          </span>
        )}
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 mt-auto p-5 sm:p-6 space-y-3">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.2em] text-[#D9B77C]">
            <span>{destination.category}</span>
            <span className="text-[#D9B77C]/40">•</span>
            <span className="inline-flex items-center gap-1 text-[#E9D5AC]/90">
              <Clock className="h-3 w-3" />
              {destination.durationText}
              {destination.isEstimate ? ' (Est.)' : ''}
            </span>
          </div>

          <h3
            onClick={() => onExplore(destination)}
            className={`mt-1.5 font-serif font-semibold text-[#F8F4EF] transition-colors duration-300 group-hover:text-[#E9D5AC] cursor-pointer ${
              isFeatured ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {destination.name}
          </h3>
        </div>

        <p
          className={`text-[#F8F4EF]/80 leading-relaxed line-clamp-2 ${
            isFeatured ? 'text-sm sm:text-base max-w-2xl' : 'text-xs sm:text-sm'
          }`}
        >
          {destination.description}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9B77C]/20">
          <button
            type="button"
            onClick={() => onExplore(destination)}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D5AC] hover:text-[#F8F4EF] transition-colors cursor-pointer"
          >
            <span>Explore Destination</span>
            <ArrowRight className="h-4 w-4 text-[#D9B77C] transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F8F4EF]/75 hover:text-[#E9D5AC] transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D9B77C]" />
            <span>Ask Us About This Place</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function NearbyDestinationsSection() {
  const [destinations, setDestinations] = useState(DESTINATIONS_DATA);
  const [origin, setOrigin] = useState(DEFAULT_RESORT_ORIGIN);
  const [activeCategory, setActiveCategory] = useState('All Places');
  const [sortBy, setSortBy] = useState('nearest');
  const [showAll, setShowAll] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [mapActiveDestination, setMapActiveDestination] = useState(DESTINATIONS_DATA[0]);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-32, 32]);

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();

    async function loadDestinations() {
      try {
        const res = await fetch(`${RESORT_CONFIG.apiBaseUrl}/destinations`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = await res.json();
        if (ignore || !json?.success || !Array.isArray(json.data) || json.data.length === 0) {
          return;
        }
        setDestinations(json.data);
        if (json.origin) {
          setOrigin((prev) => ({ ...prev, ...json.origin }));
        }
        setMapActiveDestination((current) => {
          const match = json.data.find((d) => d.slug === current?.slug);
          return match || json.data[0];
        });
      } catch {
        // Gracefully use local editable Sakleshpur estimates when backend is unavailable
      }
    }

    loadDestinations();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, []);

  const filteredAndSorted = useMemo(() => {
    const published = destinations.filter((d) => d.published !== false);

    const filtered =
      activeCategory === 'All Places'
        ? published
        : published.filter((d) => d.filterGroups?.includes(activeCategory));

    return [...filtered].sort((a, b) => {
      if (sortBy === 'farthest') {
        return Number(b.distanceKm) - Number(a.distanceKm);
      }
      if (sortBy === 'az') {
        return a.name.localeCompare(b.name);
      }
      return Number(a.distanceKm) - Number(b.distanceKm);
    });
  }, [destinations, activeCategory, sortBy]);

  const canToggleMore =
    activeCategory === 'All Places' && filteredAndSorted.length > INITIAL_VISIBLE_COUNT;

  const visibleDestinations =
    canToggleMore && !showAll
      ? filteredAndSorted.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredAndSorted;

  const isFeaturedLayout = activeCategory === 'All Places' && sortBy === 'nearest';

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="relative overflow-hidden bg-[#08080B] py-20 lg:py-28"
    >
      {/* Layered Dark Cinematic Rainforest Background with Parallax */}
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0"
      >
        <img
          src={RESORT_ASSETS.about.mountains}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full scale-105 object-cover opacity-20"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08080B] via-[#10190F]/80 to-[#08080B]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#08080B]/95 via-[#25152D]/60 to-transparent" />
      <div className="pointer-events-none absolute right-1/4 top-24 h-96 w-96 rounded-full bg-[#65406F]/20 blur-[130px]" />
      <div className="pointer-events-none absolute left-10 bottom-32 h-80 w-80 rounded-full bg-[#D9B77C]/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9B77C]/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
            <Compass className="h-3.5 w-3.5" />
            <span>EXPLORE AROUND US</span>
          </span>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF]">
            Discover the Wonders of{' '}
            <span className="italic text-gold-gradient">Sakleshpur</span>
          </h2>

          <GoldenFlourish className="mx-auto my-4 h-5 w-48" />

          <p className="text-sm sm:text-base text-[#F8F4EF]/80 leading-relaxed font-light">
            Beyond the peaceful surroundings of Rainforest Resort lies a world of breathtaking
            waterfalls, misty mountains, historic landmarks and hidden natural treasures. Explore
            the beauty waiting just around the corner.
          </p>

          {/* Transparent Distance Source Indicator */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D9B77C]/30 bg-[#10190F]/75 px-4 py-1.5 text-[11px] text-[#E9D5AC]/90 backdrop-blur-sm">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#D9B77C]" />
            <span>
              {origin.usesLiveRoutesApi
                ? 'Live driving distances & times calculated from Rainforest Resort via Google Maps Routes API'
                : 'Approximate distances & driving times shown as editable estimates from Sakleshpur town'}
            </span>
          </div>
        </motion.div>

        {/* Category Filters & Sorting Controls */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-y border-[#D9B77C]/20 py-4">
          <div
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2"
            role="tablist"
            aria-label="Filter nearby destinations by category"
          >
            {DESTINATION_FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setShowAll(false);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'btn-luxury-gold shadow-[0_0_20px_rgba(217,183,124,0.28)]'
                      : 'border border-[#D9B77C]/30 bg-[#08080B]/60 text-[#F8F4EF]/80 hover:border-[#D9B77C]/70 hover:text-[#E9D5AC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center lg:justify-end gap-2.5 shrink-0">
            <label
              htmlFor="destination-sort"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D9B77C]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Sort:</span>
            </label>
            <select
              id="destination-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-md border border-[#D9B77C]/40 bg-[#10190F]/85 px-3.5 py-2 text-xs font-medium text-[#E9D5AC] focus:border-[#E9D5AC] focus:outline-none cursor-pointer"
            >
              {DESTINATION_SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-[#08080B] text-[#F8F4EF]">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Asymmetric Destination Cards Grid */}
        {visibleDestinations.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#D9B77C]/25 bg-[#10190F]/45 p-8 text-center text-sm text-[#F8F4EF]/75">
            No destinations match this filter yet. Try selecting &ldquo;All Places&rdquo;.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {visibleDestinations.map((dest, idx) => (
              <DestinationCard
                key={dest.slug}
                destination={dest}
                index={idx}
                isFeatured={isFeaturedLayout && idx === 0}
                spanClass={getGridSpanClass(idx, isFeaturedLayout)}
                onExplore={setSelectedDestination}
              />
            ))}
          </div>
        )}

        {/* Quick Exploration / Discover More Toggle */}
        {canToggleMore && (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-outline-gold rounded-md px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Featured Places'
                  : `Explore All Nearby Places (${filteredAndSorted.length})`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        )}

        {/* Interactive Map Experience */}
        <NearbyDestinationsMap
          destinations={filteredAndSorted}
          origin={origin}
          activeDestination={mapActiveDestination}
          onSelectDestination={setMapActiveDestination}
          onOpenDetail={setSelectedDestination}
        />
      </div>

      {/* Destination Detail Modal */}
      <DestinationDetailModal
        destination={selectedDestination}
        origin={origin}
        onClose={() => setSelectedDestination(null)}
      />
    </section>
  );
}
