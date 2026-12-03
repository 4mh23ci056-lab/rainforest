import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../config/resortData';
import { GoldenFlourish } from '../components/DecorativeLeaves';

function TestimonialCard({ item }) {
  return (
    <article className="relative flex flex-col justify-between rounded-xl glass-plum gold-border-glow p-6 sm:p-7 h-full">
      {/* Decorative Quote Icon */}
      <Quote className="absolute top-5 right-6 h-9 w-9 text-[#D9B77C]/20" />

      <div>
        {/* 5 Golden Stars */}
        <div className="flex items-center gap-1 text-[#D9B77C]" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star key={idx} className="h-4 w-4 fill-[#D9B77C] text-[#D9B77C]" />
          ))}
        </div>

        <p className="mt-4 text-sm sm:text-base text-[#F8F4EF]/85 leading-relaxed italic font-light">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#D9B77C]/20 flex items-center gap-3.5">
        <img
          src={item.avatar}
          alt={item.name}
          loading="lazy"
          className="h-12 w-12 rounded-full object-cover border border-[#D9B77C]/60"
        />
        <div>
          <h3 className="font-serif text-lg font-semibold text-[#F8F4EF]">
            {item.name}
          </h3>
          <p className="text-xs text-[#D9B77C]/85">{item.location}</p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const [mobileIndex, setMobileIndex] = useState(0);

  const prevSlide = () => {
    setMobileIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const nextSlide = () => {
    setMobileIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section
      id="testimonials"
      className="relative bg-gradient-to-b from-[#08080B] via-[#10190F]/85 to-[#08080B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B77C]">
            TESTIMONIALS
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F4EF]">
            What Our Guests Say
          </h2>
          <GoldenFlourish className="mx-auto my-4 h-5 w-48" />
        </motion.div>

        {/* Desktop & Tablet 3-Column Grid */}
        <div className="mt-12 hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
            >
              <TestimonialCard item={item} />
            </motion.div>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="mt-10 md:hidden">
          <TestimonialCard item={TESTIMONIALS_DATA[mobileIndex]} />
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B77C]/45 bg-[#10190F] text-[#E9D5AC] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS_DATA.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMobileIndex(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === mobileIndex ? 'w-6 bg-[#D9B77C]' : 'w-2 bg-[#F8F4EF]/35'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B77C]/45 bg-[#10190F] text-[#E9D5AC] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
