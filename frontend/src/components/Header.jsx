import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useBooking } from '../hooks/useBooking';

const NAV_ITEMS = [
  { label: 'Home', sectionId: 'home', path: '/' },
  { label: 'About Us', sectionId: 'about', path: '/about' },
  { label: 'Rooms', sectionId: 'rooms', path: '/rooms' },
  { label: 'Activities', sectionId: 'activities', path: '/activities' },
  { label: 'Gallery', sectionId: 'gallery', path: '/gallery' },
  { label: 'Testimonials', sectionId: 'testimonials', path: '/#testimonials' },
  { label: 'Contact', sectionId: 'contact', path: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openBookingModal } = useBooking();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section when on Home page
  useEffect(() => {
    if (location.pathname !== '/') {
      const matched = NAV_ITEMS.find((item) => item.path === location.pathname);
      setActiveSection(matched ? matched.sectionId : '');
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(item.sectionId);
        return;
      }
    }

    if (item.sectionId === 'home') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    navigate(`/#${item.sectionId}`);
    setTimeout(() => {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#08080B]/85 backdrop-blur-xl border-b border-[#D9B77C]/25 shadow-[0_8px_32px_rgba(8,8,11,0.7)] py-3'
          : 'bg-gradient-to-b from-[#08080B]/80 via-[#08080B]/35 to-transparent py-4 lg:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <div className="shrink-0">
          <BrandLogo
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative text-[13px] font-sans uppercase tracking-[0.14em] transition-colors duration-300 cursor-pointer whitespace-nowrap py-1 ${
                  isActive
                    ? 'text-[#E9D5AC] font-semibold'
                    : 'text-[#F8F4EF]/85 hover:text-[#D9B77C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="headerActiveDot"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D9B77C] to-transparent"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Book Now CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="btn-luxury-gold hidden sm:inline-flex items-center gap-2 rounded-md px-4 lg:px-5 py-2.5 text-xs lg:text-sm font-semibold tracking-wider uppercase cursor-pointer"
          >
            <span>Book Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-md border border-[#D9B77C]/40 bg-[#10190F]/75 text-[#E9D5AC] hover:border-[#E9D5AC] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#D9B77C]/25 bg-[#08080B]/95 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`w-full text-left px-3 py-2.5 rounded-md text-sm uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#25152D]/80 text-[#E9D5AC] border border-[#D9B77C]/35'
                        : 'text-[#F8F4EF]/85 hover:bg-[#10190F] hover:text-[#D9B77C]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#D9B77C]/20">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBookingModal();
                  }}
                  className="btn-luxury-gold w-full flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
