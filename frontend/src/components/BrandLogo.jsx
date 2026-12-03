import { RESORT_ASSETS } from '../config/assets';

export default function BrandLogo({ size = 'md', onClick }) {
  const isLarge = size === 'lg';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex items-center text-left focus:outline-none cursor-pointer ${
        isLarge ? 'gap-3' : 'gap-2 sm:gap-3'
      }`}
      aria-label="Rainforest Resort Sakleshpura Home"
    >
      {/* Resort Logo */}
      <img
        src={RESORT_ASSETS.brand.logo}
        alt="Rainforest Resort Logo"
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_10px_rgba(217,183,124,0.22)] ${
          isLarge ? 'h-16' : 'h-9 sm:h-11 lg:h-12'
        }`}
      />

      {/* Brand Name & Location */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-wide text-[#F8F4EF] transition-colors group-hover:text-[#E9D5AC] whitespace-nowrap ${
            isLarge ? 'text-2xl' : 'text-sm sm:text-lg xl:text-xl'
          }`}
        >
          Rainforest <span className="text-[#D9B77C]">Resort</span>
        </span>
        <span
          className={`font-sans font-semibold text-[#D9B77C]/90 uppercase whitespace-nowrap ${
            isLarge
              ? 'mt-1 text-[10px] tracking-[0.3em]'
              : 'mt-0.5 sm:mt-1 text-[8px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.3em]'
          }`}
        >
          SAKLESHPURA
        </span>
      </div>
    </button>
  );
}
