import { motion } from 'framer-motion';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import RoomsSection from '../sections/RoomsSection';
import ActivitiesSection from '../sections/ActivitiesSection';
import NearbyDestinationsSection from '../sections/NearbyDestinationsSection';
import GallerySection from '../sections/GallerySection';
import TestimonialsSection from '../sections/TestimonialsSection';
import BookingCTASection from '../sections/BookingCTASection';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta(
    'Rainforest Resort Sakleshpur | Luxury Stay Amidst Nature',
    'Experience a peaceful luxury getaway at Rainforest Resort, Sakleshpur. Discover beautiful surroundings, comfortable stays, nature activities and memorable experiences.'
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection />
      <AboutSection />
      <RoomsSection />
      <ActivitiesSection />
      <NearbyDestinationsSection />
      <GallerySection />
      <TestimonialsSection />
      <BookingCTASection />
    </motion.main>
  );
}
