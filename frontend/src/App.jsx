import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { BookingProvider } from './hooks/useBooking';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const RoomsPage = lazy(() => import('./pages/RoomsPage'));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#08080B]">
      <div className="h-10 w-10 rounded-full border-2 border-[#D9B77C]/30 border-t-[#D9B77C] animate-spin" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <BookingProvider>
          <div className="min-h-screen flex flex-col bg-[#08080B] text-[#F8F4EF]">
            <Header />
            <div className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
            <BookingModal />
          </div>
        </BookingProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
