export default function BrandLogo({ size = 'md', onClick }) {
  const isLarge = size === 'lg';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
      aria-label="Rainforest Resort Sakleshpura Home"
    >
      {/* Golden Tree Emblem */}
      <div
        className={`relative flex items-center justify-center rounded-full border border-[#D9B77C]/50 bg-[#10190F]/80 transition-all duration-300 group-hover:border-[#E9D5AC] group-hover:shadow-[0_0_18px_rgba(217,183,124,0.3)] ${
          isLarge ? 'h-12 w-12' : 'h-10 w-10'
        }`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={isLarge ? 'h-7 w-7' : 'h-6 w-6'}
        >
          <path
            d="M24 6C17.5 13 12 19.5 12 27C12 31.8 16.5 34.5 24 34.5C31.5 34.5 36 31.8 36 27C36 19.5 30.5 13 24 6Z"
            stroke="#D9B77C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M24 12C20 17 17 21.5 17 26.5C17 29.5 20 31.2 24 31.2C28 31.2 31 29.5 31 26.5C31 21.5 28 17 24 12Z"
            stroke="#E9D5AC"
            strokeWidth="1.1"
            strokeOpacity="0.65"
          />
          <path
            d="M24 18V41M24 27L18.5 22.5M24 31L29.5 26"
            stroke="#E9D5AC"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M17 41H31"
            stroke="#D9B77C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </div>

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
