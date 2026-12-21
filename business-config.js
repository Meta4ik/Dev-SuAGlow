// Centralized Business Configuration (Single Source of Truth)
// SUA GLOW — K-BEAUTY MED SPA
// Approved relocation address: 1428 W Hebron Pkwy, Suite 120, Carrollton, TX 75010
// Verified coordinates source: Google Places API findplacefromtext (exact subpremise match)
//   place_id: ChIJKVIQoYIvTIYRxtkUDBeZ1xU
//   cross-checked via ArcGIS World Geocoder (Subaddress, Score 100): 33.0218011, -96.9305242

const SUA_BUSINESS_CONFIG = {
  name: 'SUA GLOW',
  alternateName: 'SUA K-Glow',
  brandDescriptor: 'K-BEAUTY MED SPA',
  phone: '972-665-8737',
  phoneFormatted: '(972) 665-8737',
  phoneE164: '+1-972-665-8737',
  email: 'info@suaglow.com',
  website: 'https://suaglow.com',
  bookingUrl: 'https://suaglow.myaestheticrecord.com/online-booking/',
  address: {
    street: '1428 W Hebron Pkwy, Suite 120',
    city: 'Carrollton',
    state: 'TX',
    postalCode: '75010',
    postalCodeExt: '6347',
    country: 'US',
    full: '1428 W Hebron Pkwy, Suite 120, Carrollton, TX 75010',
    short: '1428 W Hebron Pkwy, Ste 120',
    cityStateZip: 'Carrollton, TX 75010'
  },
  geo: {
    latitude: 33.021801,
    longitude: -96.9305242
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010',
    gbpPlaceId: 'ChIJAZ6jKhphFI0RkQGEpYmxGtg',
    gbpProfileUrl:
      'https://www.google.com/maps/place/?q=place_id:ChIJAZ6jKhphFI0RkQGEpYmxGtg',
    addressPlaceId: 'ChIJKVIQoYIvTIYRxtkUDBeZ1xU'
  },
  hours: {
    mondayToFriday: '9:30 AM – 5:00 PM',
    saturday: '9:30 AM – 1:00 PM',
    sunday: 'Closed',
    schema: [
      { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:30', closes: '17:00' },
      { dayOfWeek: 'Saturday', opens: '09:30', closes: '13:00' }
    ]
  },
  social: {
    instagram: 'https://www.instagram.com/suaglowkbeauty',
    facebook: 'https://www.facebook.com/suaglowkbeauty',
    tiktok: 'https://www.tiktok.com/@suaglowkbeauty_'
  }
};

if (typeof window !== 'undefined') {
  window.SUA_BUSINESS_CONFIG = SUA_BUSINESS_CONFIG;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SUA_BUSINESS_CONFIG;
}
