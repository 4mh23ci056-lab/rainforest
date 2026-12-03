import { Trees, BedDouble, Compass, UtensilsCrossed, Sparkles } from 'lucide-react';
import { RESORT_HIGHLIGHTS } from '../config/resortData';

const ICON_MAP = {
  Trees,
  BedDouble,
  Compass,
  UtensilsCrossed,
  Sparkles,
};

export default function HighlightsStrip() {
  return (
    <section
      aria-label="Resort Highlights"
      className="relative z-20 border-y border-[#D9B77C]/30 bg-gradient-to-r from-[#08080B]/95 via-[#25152D]/90 to-[#08080B]/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center overflow-x-auto no-scrollbar py-4 sm:py-5 lg:justify-between">
          {RESORT_HIGHLIGHTS.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || Sparkles;
            const isLast = idx === RESORT_HIGHLIGHTS.length - 1;
            return (
              <div
                key={item.id}
                className="flex shrink-0 items-center"
              >
                <div className="flex items-center gap-3 px-4 sm:px-5 lg:px-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B77C]/40 bg-[#10190F]/70 text-[#D9B77C]">
                    <IconComponent className="h-5 w-5 stroke-[1.5]" />
                  </div>
                  <span className="font-serif text-sm sm:text-base font-medium tracking-wide text-[#F8F4EF] whitespace-nowrap">
                    {item.title}
                  </span>
                </div>
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="h-8 w-[1px] bg-gradient-to-b from-transparent via-[#D9B77C]/45 to-transparent"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
