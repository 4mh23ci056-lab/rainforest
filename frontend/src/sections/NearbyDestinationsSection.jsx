import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
  Compass,
  Info,
} from 'lucide-react';
import {
  DESTINATIONS_DATA,
  DEFAULT_RESORT_ORIGIN,
  formatDistanceBadge,
} from '../config/destinationsData';
import { RESORT_CONFIG } from '../config/resortConfig';
import { RESORT_ASSETS } from '../config/assets';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { GoldenFlourish } from '../components/DecorativeLeaves';
import DestinationDetailModal from '../components/DestinationDetailModal';

function DestinationPolaroidCard({ destination, index, onExplore }) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello Rainforest Resort, I would like to know more about visiting ${destination.name}. Please share the travel information and recommendations.`
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#D9B77C]/45 bg-gradient-to-b from-[#161B15] via-[#111316] to-[#0A0B0E] p-2.5 sm:p-3 shadow-[0_14px_34px_rgba(8,8,11,0.8)] transition-all duration-400 hover:border-[#E9D5AC]/85 hover:shadow-[0_18px_42px_rgba(8,8,11,0.9),0_0_24px_rgba(217,183,124,0.2)]"
    >
      {/* Polaroid Framed Equal Photo */}
      <div
        onClick={() => onExplore(destination)}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#D9B77C]/25 bg-[#08080B] cursor-pointer"
      >
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B]/55 via-transparent to-[#08080B]/20" />

        {/* Distance Badge */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#E9D5AC]/75 bg-[#08080B]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E9D5AC] backdrop-blur-md">
          <MapPin className="h-2.5 w-2.5 text-[#D9B77C]" />
          <span>{formatDistanceBadge(destination.distanceKm, destination.isEstimate)}</span>
        </span>
      </div>

      {/* Polaroid Bottom Caption Area */}
      <div className="flex flex-1 flex-col justify-between pt-3.5 pb-1 px-1">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#D9B77C]">
            <span className="truncate">{destination.category}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[#E9D5AC]/85">
              <Clock className="h-2.5 w-2.5" />
              {destination.durationText}
            </span>
          </div>

          <h3
            onClick={() => onExplore(destination)}
            className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#F8F4EF] leading-snug transition-colors duration-300 group-hover:text-[#E9D5AC] cursor-pointer line-clamp-1"
            title={destination.name}
          >
            {destination.name}
          </h3>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#D9B77C]/20 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onExplore(destination)}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E9D5AC] hover:text-[#F8F4EF] transition-colors cursor-pointer"
          >
            <span>Explore</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#D9B77C] transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask us about ${destination.name} on WhatsApp`}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F8F4EF]/75 hover:text-[#E9D5AC] transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D9B77C]" />
            <span>Ask Us</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function NearbyDestinationsSection() {
  const [destinations, setDestinations] = useState(DESTINATIONS_DATA);
  const [origin, setOrigin] = useState(DEFAULT_RESORT_ORIGIN);
  const [selectedDestination, setSelectedDestination] = useState(null);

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

    return [...published]
      .sort((a, b) => Number(a.distanceKm) - Number(b.distanceKm))
      .slice(0, 12);
  }, [destinations]);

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
            Explore the Natural Beauty of{' '}
            <span className="italic text-gold-gradient">Sakleshpur</span>
          </h2>

          <GoldenFlourish className="mx-auto my-4 h-5 w-48" />

          <p className="text-sm sm:text-base text-[#F8F4EF]/80 leading-relaxed font-light">
            Sakleshpur is one of Karnataka&apos;s most beautiful hill destinations, attracting
            tourists with its lush green coffee plantations, dense forests, waterfalls, mountain
            landscapes and scenic viewpoints. Discover waterfalls, peaceful hilltop temples,
            historic forts, scenic viewpoints and trekking destinations around Sakleshpur.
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

        {/* Equal Polaroid Destination Cards Grid (4 per row on desktop, up to 12 places) */}
        {filteredAndSorted.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#D9B77C]/25 bg-[#10190F]/45 p-8 text-center text-sm text-[#F8F4EF]/75">
            No destinations match this filter yet. Try selecting &ldquo;All Places&rdquo;.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredAndSorted.map((dest, idx) => (
              <DestinationPolaroidCard
                key={dest.slug}
                destination={dest}
                index={idx}
                onExplore={setSelectedDestination}
              />
            ))}
          </div>
        )}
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
