import { RESORT_ASSETS } from '../config/assets';

export default function BrandLogo({ size = 'md', onClick }) {
  const isLarge = size === 'lg';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
      aria-label="Rainforest Resort Sakleshpura Home"
    >
      {/* Resort Logo */}
      <img
        src={RESORT_ASSETS.brand.logo}
        alt="Rainforest Resort Logo"
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_10px_rgba(217,183,124,0.22)] ${
          isLarge ? 'h-16' : 'h-11 sm:h-12'
        }`}
      />

      {/* Brand Name & Location */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-wide text-[#F8F4EF] transition-colors group-hover:text-[#E9D5AC] ${
            isLarge ? 'text-2xl' : 'text-lg sm:text-xl'
          }`}
        >
          Rainforest <span className="text-[#D9B77C]">Resort</span>
        </span>
        <span className="mt-1 text-[10px] font-sans font-semibold tracking-[0.3em] text-[#D9B77C]/90 uppercase">
          SAKLESHPURA
        </span>
      </div>
    </button>
  );
}
