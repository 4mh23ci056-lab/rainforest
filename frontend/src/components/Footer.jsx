import { Link, useNavigate, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { RESORT_CONFIG } from '../config/resortConfig';
import {
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
} from './SocialIcons';

const FOOTER_LINKS = [
  { label: 'Home', sectionId: 'home', route: '/' },
  { label: 'About Us', sectionId: 'about', route: '/about' },
  { label: 'Rooms', sectionId: 'rooms', route: '/rooms' },
  { label: 'Activities', sectionId: 'activities', route: '/activities' },
  { label: 'Gallery', sectionId: 'gallery', route: '/gallery' },
  { label: 'Testimonials', sectionId: 'testimonials', route: '/#testimonials' },
  { label: 'Contact', sectionId: 'contact', route: '/contact' },
];

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLinkClick = (item) => {
    if (location.pathname === '/') {
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(item.route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#08080B] border-t border-[#D9B77C]/30 text-[#F8F4EF]">
      {/* Subtle top golden highlight line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D9B77C]/70 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center text-center md:text-left">
          {/* Left: Brand Logo */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-3">
            <BrandLogo
              size="lg"
              onClick={() => {
                navigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <p className="text-xs text-[#E9D5AC]/75 max-w-xs leading-relaxed">
              {RESORT_CONFIG.locationFull} — Comfortable nature stays, buffet meals, adventure
              activities, and memorable Western Ghats weekend getaways.
            </p>
          </div>

          {/* Center: Navigation Links */}
          <div className="md:col-span-5 flex flex-col items-center gap-4">
            <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item)}
                  className="text-xs uppercase tracking-[0.15em] text-[#F8F4EF]/80 hover:text-[#D9B77C] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Quick Page Links */}
            <div className="flex flex-wrap justify-center gap-3 text-[11px] text-[#D9B77C]/75">
              <Link to="/about" className="hover:text-[#E9D5AC] transition-colors">
                About Page
              </Link>
              <span>•</span>
              <Link to="/rooms" className="hover:text-[#E9D5AC] transition-colors">
                All Rooms
              </Link>
              <span>•</span>
              <Link to="/activities" className="hover:text-[#E9D5AC] transition-colors">
                All Activities
              </Link>
              <span>•</span>
              <Link to="/gallery" className="hover:text-[#E9D5AC] transition-colors">
                Full Gallery
              </Link>
              <span>•</span>
              <Link to="/contact" className="hover:text-[#E9D5AC] transition-colors">
                Contact Page
              </Link>
            </div>
          </div>

          {/* Right: Follow Us */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end gap-3">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D9B77C]">
              Follow Us
            </span>
            <div className="flex items-center gap-3">
              <a
                href={RESORT_CONFIG.socials.instagram}
                target={RESORT_CONFIG.socials.instagram.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B77C]/40 bg-[#10190F]/80 text-[#E9D5AC] hover:border-[#E9D5AC] hover:bg-[#25152D] transition-all"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={RESORT_CONFIG.socials.facebook}
                target={RESORT_CONFIG.socials.facebook.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B77C]/40 bg-[#10190F]/80 text-[#E9D5AC] hover:border-[#E9D5AC] hover:bg-[#25152D] transition-all"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={RESORT_CONFIG.socials.youtube}
                target={RESORT_CONFIG.socials.youtube.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B77C]/40 bg-[#10190F]/80 text-[#E9D5AC] hover:border-[#E9D5AC] hover:bg-[#25152D] transition-all"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Golden Separator */}
        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-[#D9B77C]/35 to-transparent" />

        {/* Bottom Copyright & Script Tagline */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs text-[#F8F4EF]/65 tracking-wide">
            &copy; 2026 Rainforest Resort. All Rights Reserved.
          </p>
          <p className="font-script text-2xl sm:text-3xl text-[#D9B77C]">
            {RESORT_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
