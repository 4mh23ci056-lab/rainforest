import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import { RESORT_ASSETS } from '../config/assets';
import { RESORT_CONFIG } from '../config/resortConfig';
import { useBooking } from '../hooks/useBooking';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  const { openBookingModal } = useBooking();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  usePageMeta(
    'Contact Us | Rainforest Resort Sakleshpur',
    'Get in touch with Rainforest Resort Sakleshpur for booking enquiries via WhatsApp, directions, and resort information.'
  );

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatusMessage('Please fill in your name, email, and message.');
      return;
    }

    // Attempt backend persistence if configured, and also offer WhatsApp quick-send
    try {
      await fetch(`${RESORT_CONFIG.apiBaseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {
      // Fallback gracefully if backend isn't running
    }

    const waMsg = [
      'Hello Rainforest Resort,',
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || 'N/A'}`,
      `Subject: ${form.subject}`,
      `Message: ${form.message}`,
    ].join('\n');

    window.open(buildWhatsAppUrl(waMsg), '_blank', 'noopener,noreferrer');
    setStatusMessage('Your message has been prepared in WhatsApp. Our team will respond shortly.');
    setForm({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#08080B]"
    >
      <PageHero
        eyebrow="CONTACT US"
        title="Reach Our Sanctuary"
        subtitle="Connect with our Sakleshpur hospitality desk for reservations, directions, or bespoke requests."
        image={RESORT_ASSETS.about.mountains}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Info & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl glass-plum gold-border-glow p-7 space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]">
                Resort Information
              </h2>
              <p className="text-xs text-[#E9D5AC]/75">
                Reach out to Sakleshpur Rainforest Resort for bookings, group outings, and weekend
                getaway enquiries.
              </p>

              <div className="space-y-4 text-sm text-[#F8F4EF]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D9B77C] shrink-0 mt-0.5" />
                  <span>{RESORT_CONFIG.addressPlaceholder}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-[#D9B77C] shrink-0" />
                  <span>{RESORT_CONFIG.contactPhoneDisplay}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#D9B77C] shrink-0" />
                  <span className="break-all">{RESORT_CONFIG.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#D9B77C] shrink-0" />
                  <span>
                    Check-in: {RESORT_CONFIG.checkInTime} &bull; Check-out:{' '}
                    {RESORT_CONFIG.checkOutTime}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#D9B77C]/20">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="btn-luxury-gold w-full rounded-md px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Open WhatsApp Booking Form</span>
                </button>
              </div>
            </div>

            {/* Map Embed */}
            <div className="overflow-hidden rounded-2xl gold-border-glow h-64 bg-[#10190F]">
              <iframe
                title="Sakleshpur Location Map"
                src={RESORT_CONFIG.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 opacity-90"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl glass-dark gold-border-glow p-7 sm:p-9 space-y-5"
            >
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#D9B77C]">
                  SEND A MESSAGE
                </span>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]">
                  General Enquiry Form
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#E9D5AC]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Full name"
                    className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] placeholder-[#F8F4EF]/40 focus:border-[#E9D5AC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#E9D5AC]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] placeholder-[#F8F4EF]/40 focus:border-[#E9D5AC] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#E9D5AC]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] placeholder-[#F8F4EF]/40 focus:border-[#E9D5AC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#E9D5AC]">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] focus:border-[#E9D5AC] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#E9D5AC]">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your travel dates, group size, or special requests..."
                  className="w-full rounded-md border border-[#D9B77C]/35 bg-[#08080B]/75 px-3.5 py-2.5 text-sm text-[#F8F4EF] placeholder-[#F8F4EF]/40 focus:border-[#E9D5AC] focus:outline-none resize-none"
                />
              </div>

              {statusMessage && (
                <p className="rounded-md border border-[#D9B77C]/40 bg-[#10190F] px-4 py-2.5 text-xs text-[#E9D5AC]">
                  {statusMessage}
                </p>
              )}

              <button
                type="submit"
                className="btn-luxury-gold rounded-md px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send Enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
