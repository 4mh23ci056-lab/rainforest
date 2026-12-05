import { motion } from 'framer-motion';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import RoomsSection from '../sections/RoomsSection';
import ActivitiesSection from '../sections/ActivitiesSection';
import NearbyDestinationsSection from '../sections/NearbyDestinationsSection';
import GallerySection from '../sections/GallerySection';
import TestimonialsSection from '../sections/TestimonialsSection';
import WhyChooseSection from '../sections/WhyChooseSection';
import BookingCTASection from '../sections/BookingCTASection';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta(
    'Rainforest Resort – Best Nature Stay, Adventure & Weekend Getaway in Sakleshpur',
    'Escape into nature and experience a refreshing holiday at Sakleshpur Rainforest Resort, surrounded by the greenery, misty hills and scenic landscapes of the Western Ghats in Karnataka.'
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
      <WhyChooseSection />
      <RoomsSection />
      <ActivitiesSection />
      <NearbyDestinationsSection />
      <GallerySection />
      <TestimonialsSection />
      <BookingCTASection />
    </motion.main>
  );
}
