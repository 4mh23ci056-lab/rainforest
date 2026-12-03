// Centralized configuration for Rainforest Resort, Sakleshpur.
// Update these environment variables in .env or edit fallback values below.

export const RESORT_CONFIG = {
  brandName: 'Rainforest Resort',
  locationShort: 'SAKLESHPURA',
  locationFull: 'Sakleshpur, Karnataka, India',
  tagline: 'Stay. Relax. Reconnect...',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919000000000',
  contactPhoneDisplay: import.meta.env.VITE_CONTACT_PHONE || '+91 90000 00000 (Editable Placeholder)',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'reservations@rainforestresortsakleshpur.example',
  addressPlaceholder: 'Rainforest Estate Road, Sakleshpur, Hassan District, Karnataka (Editable Address)',
  checkInTime: '1:00 PM (Editable)',
  checkOutTime: '11:00 AM (Editable)',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  socials: {
    instagram: import.meta.env.VITE_SOCIAL_INSTAGRAM || '#instagram',
    facebook: import.meta.env.VITE_SOCIAL_FACEBOOK || '#facebook',
    youtube: import.meta.env.VITE_SOCIAL_YOUTUBE || '#youtube',
  },
  // Editable map embed / coordinates placeholder
  mapEmbedUrl:
    import.meta.env.VITE_MAP_EMBED_URL ||
    'https://www.google.com/maps?q=Sakleshpur,Karnataka,India&output=embed',
};
