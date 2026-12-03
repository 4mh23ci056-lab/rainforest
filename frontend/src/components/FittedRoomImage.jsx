/**
 * Renders a room photo uncropped (`object-contain`) over a subtle blurred
 * backdrop of the same image so photos of any aspect ratio fit cleanly.
 */
export default function FittedRoomImage({
  src,
  alt,
  loading = 'lazy',
  className = '',
  imgClassName = '',
}) {
  return (
    <div className={`relative overflow-hidden bg-[#08080B] ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading={loading}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md"
      />
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`relative z-10 h-full w-full object-contain ${imgClassName}`}
      />
    </div>
  );
}
