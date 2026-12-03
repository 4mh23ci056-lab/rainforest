import { createContext, useContext, useState, useCallback } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedRoom, setPreselectedRoom] = useState('Deluxe Rooms');
  const [preselectedNote, setPreselectedNote] = useState('');

  const openBookingModal = useCallback((roomName = 'Deluxe Rooms', note = '') => {
    setPreselectedRoom(roomName || 'Deluxe Rooms');
    setPreselectedNote(note || '');
    setIsOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        preselectedRoom,
        preselectedNote,
        openBookingModal,
        closeBookingModal,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
}
