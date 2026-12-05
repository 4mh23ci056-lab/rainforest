import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Phone, User, BedDouble, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import { useBooking } from '../hooks/useBooking';
import { RESORT_CONFIG } from '../config/resortConfig';
import { ROOMS_DATA } from '../config/resortData';
import {
  getTodayDateString,
  formatWhatsAppBookingMessage,
  buildWhatsAppUrl,
  validateBookingForm,
} from '../utils/whatsapp';

const ROOM_OPTIONS = ROOMS_DATA.map((room) => room.name);
const DEFAULT_ROOM_OPTION = ROOM_OPTIONS[0] || 'Executive Room';

export default function BookingModal() {
  const { isOpen, preselectedRoom, preselectedNote, closeBookingModal } = useBooking();
  const today = getTodayDateString();

  const [form, setForm] = useState({
    guestName: '',
    phoneNumber: '',
    checkInDate: '',
    checkOutDate: '',
    adults: 2,
    children: 0,
    preferredRoom: DEFAULT_ROOM_OPTION,
    specialRequirements: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        preferredRoom: preselectedRoom || prev.preferredRoom || DEFAULT_ROOM_OPTION,
        specialRequirements: preselectedNote || prev.specialRequirements || '',
      }));
      setErrors({});
      setSubmittedNotice(false);
    }
  }, [isOpen, preselectedRoom, preselectedNote]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) closeBookingModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeBookingModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = formatWhatsAppBookingMessage(form);
    const whatsappUrl = buildWhatsAppUrl(message);

    // Optional non-blocking enquiry log to backend API if available
    if (RESORT_CONFIG.apiBaseUrl) {
      fetch(`${RESORT_CONFIG.apiBaseUrl}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'whatsapp_modal' }),
      }).catch(() => {
        // Silently ignore if backend is not running; WhatsApp enquiry still proceeds reliably.
      });
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmittedNotice(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#08080B]/85 backdrop-blur-md overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeBookingModal}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            className="relative w-full max-w-2xl my-auto rounded-xl glass-dark gold-border-glow p-5 sm:p-8 text-[#F8F4EF] shadow-2xl max-h-[92vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeBookingModal}
              aria-label="Close booking enquiry modal"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B77C]/40 bg-[#08080B]/60 text-[#E9D5AC] hover:bg-[#D9B77C] hover:text-[#08080B] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="mb-6 pr-8">
              <p className="font-script text-2xl text-[#D9B77C]">Reserve Your Escape</p>
              <h2
                id="booking-modal-title"
                className="mt-0.5 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]"
              >
                WhatsApp Booking Enquiry
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#E9D5AC]/80">
                Fill in your stay preferences below. Your enquiry will open directly in WhatsApp for availability &amp; pricing.
              </p>
            </div>

            {submittedNotice ? (
              <div className="rounded-lg border border-[#D9B77C]/45 bg-[#10190F]/80 p-5 text-center space-y-3">
                <ShieldCheck className="mx-auto h-10 w-10 text-[#D9B77C]" />
                <h3 className="font-serif text-xl text-[#F8F4EF]">
                  WhatsApp Enquiry Prepared
                </h3>
                <p className="text-sm text-[#E9D5AC]/85 leading-relaxed">
                  Please send the pre-filled message in WhatsApp. Our reservations desk will review availability and reply with pricing. Sending an enquiry does not confirm a booking until confirmed by our team.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const url = buildWhatsAppUrl(formatWhatsAppBookingMessage(form));
                      window.open(url, '_blank', 'noopener,noreferrer');
                    }}
                    className="btn-luxury-gold px-5 py-2.5 rounded-md text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Re-open WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={closeBookingModal}
                    className="btn-outline-gold px-5 py-2.5 rounded-md text-sm font-medium cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Guest Name */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                      <User className="h-3.5 w-3.5 text-[#D9B77C]" />
                      Guest Name *
                    </label>
                    <input
                      type="text"
                      name="guestName"
                      value={form.guestName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] placeholder-[#F8F4EF]/40 focus:border-[#E9D5AC] focus:outline-none"
                    />
                    {errors.guestName && (
                      <p className="mt-1 text-xs text-rose-300">{errors.guestName}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                      <Phone className="h-3.5 w-3.5 text-[#D9B77C]" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] placeholder-[#F8F4EF]/40 focus:border-[#E9D5AC] focus:outline-none"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-xs text-rose-300">{errors.phoneNumber}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Check-in Date */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                      <Calendar className="h-3.5 w-3.5 text-[#D9B77C]" />
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      name="checkInDate"
                      min={today}
                      value={form.checkInDate}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] focus:border-[#E9D5AC] focus:outline-none [color-scheme:dark]"
                    />
                    {errors.checkInDate && (
                      <p className="mt-1 text-xs text-rose-300">{errors.checkInDate}</p>
                    )}
                  </div>

                  {/* Check-out Date */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                      <Calendar className="h-3.5 w-3.5 text-[#D9B77C]" />
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      name="checkOutDate"
                      min={form.checkInDate || today}
                      value={form.checkOutDate}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] focus:border-[#E9D5AC] focus:outline-none [color-scheme:dark]"
                    />
                    {errors.checkOutDate && (
                      <p className="mt-1 text-xs text-rose-300">{errors.checkOutDate}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {/* Adults */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                      <Users className="h-3.5 w-3.5 text-[#D9B77C]" />
                      Adults *
                    </label>
                    <input
                      type="number"
                      name="adults"
                      min="1"
                      max="20"
                      value={form.adults}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] focus:border-[#E9D5AC] focus:outline-none"
                    />
                    {errors.adults && (
                      <p className="mt-1 text-xs text-rose-300">{errors.adults}</p>
                    )}
                  </div>

                  {/* Children */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                      <Users className="h-3.5 w-3.5 text-[#D9B77C]" />
                      Children
                    </label>
                    <input
                      type="number"
                      name="children"
                      min="0"
                      max="15"
                      value={form.children}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] focus:border-[#E9D5AC] focus:outline-none"
                    />
                    {errors.children && (
                      <p className="mt-1 text-xs text-rose-300">{errors.children}</p>
                    )}
                  </div>

                  {/* Preferred Room */}
                  <div className="col-span-2 sm:col-span-1">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                      <BedDouble className="h-3.5 w-3.5 text-[#D9B77C]" />
                      Preferred Room *
                    </label>
                    <select
                      name="preferredRoom"
                      value={form.preferredRoom}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/90 px-3 py-2.5 text-sm text-[#F8F4EF] focus:border-[#E9D5AC] focus:outline-none"
                    >
                      {ROOM_OPTIONS.map((room) => (
                        <option key={room} value={room}>
                          {room}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special Requirements */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E9D5AC]">
                    <MessageSquare className="h-3.5 w-3.5 text-[#D9B77C]" />
                    Special Requirements
                  </label>
                  <textarea
                    name="specialRequirements"
                    rows={2}
                    value={form.specialRequirements}
                    onChange={handleChange}
                    placeholder="Meal preferences, extra bed, celebration setup, or activity requests..."
                    className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2 text-sm text-[#F8F4EF] placeholder-[#F8F4EF]/40 focus:border-[#E9D5AC] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#D9B77C]/20">
                  <p className="text-[11px] text-[#E9D5AC]/70">
                    * Opens WhatsApp with your enquiry details. Subject to availability.
                  </p>
                  <button
                    type="submit"
                    className="btn-luxury-gold px-6 py-3 rounded-md text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send Enquiry on WhatsApp
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
