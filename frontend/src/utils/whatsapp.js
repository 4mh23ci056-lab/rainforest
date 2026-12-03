import { RESORT_CONFIG } from '../config/resortConfig';

export const getTodayDateString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatWhatsAppBookingMessage = ({
  guestName,
  phoneNumber,
  checkInDate,
  checkOutDate,
  adults,
  children,
  preferredRoom,
  specialRequirements,
}) => {
  return [
    'Hello Rainforest Resort,',
    '',
    'I would like to enquire about a booking.',
    '',
    `Name: ${guestName.trim()}`,
    `Phone: ${phoneNumber.trim()}`,
    `Check-in: ${checkInDate}`,
    `Check-out: ${checkOutDate}`,
    `Adults: ${adults}`,
    `Children: ${children}`,
    `Preferred Room: ${preferredRoom}`,
    `Special Requirements: ${specialRequirements?.trim() || 'None'}`,
    '',
    'Please share availability and pricing.',
  ].join('\n');
};

export const buildWhatsAppUrl = (message) => {
  const sanitizedPhone = RESORT_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
};

export const validateBookingForm = (form) => {
  const errors = {};
  const todayStr = getTodayDateString();

  if (!form.guestName || form.guestName.trim().length < 2) {
    errors.guestName = 'Please enter your full name.';
  }

  const digitsOnly = (form.phoneNumber || '').replace(/[^\d]/g, '');
  if (digitsOnly.length < 10) {
    errors.phoneNumber = 'Please enter a valid 10+ digit phone number.';
  }

  if (!form.checkInDate) {
    errors.checkInDate = 'Please select a check-in date.';
  } else if (form.checkInDate < todayStr) {
    errors.checkInDate = 'Check-in date cannot be in the past.';
  }

  if (!form.checkOutDate) {
    errors.checkOutDate = 'Please select a check-out date.';
  } else if (form.checkInDate && form.checkOutDate <= form.checkInDate) {
    errors.checkOutDate = 'Check-out date must be after check-in date.';
  }

  if (!form.adults || Number(form.adults) < 1) {
    errors.adults = 'At least 1 adult is required.';
  }

  if (Number(form.children) < 0) {
    errors.children = 'Children count cannot be negative.';
  }

  if (!form.preferredRoom) {
    errors.preferredRoom = 'Please choose a preferred room.';
  }

  return errors;
};
