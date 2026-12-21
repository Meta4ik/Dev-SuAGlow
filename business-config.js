// Centralized Business Configuration (Single Source of Truth)
// SUA GLOW — K-BEAUTY MED SPA
// Approved relocation address: 1428 W Hebron Pkwy, Suite 130, Carrollton, TX 75010
// Verified coordinates source: Google Places API findplacefromtext (exact subpremise match)
//   place_id: ChIJU5m3oYIvTIYRDCTkf6SeKlw
//   cross-checked via ArcGIS World Geocoder (Subaddress, Score 100): 33.0218081, -96.9307477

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
    street: '1428 W Hebron Pkwy, Suite 130',
    city: 'Carrollton',
    state: 'TX',
    postalCode: '75010',
    postalCodeExt: '6341',
    country: 'US',
    full: '1428 W Hebron Pkwy, Suite 130, Carrollton, TX 75010',
    short: '1428 W Hebron Pkwy, Ste 130',
    cityStateZip: 'Carrollton, TX 75010'
  },
  geo: {
    latitude: 33.0217941,
    longitude: -96.9303991
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s1428+W+Hebron+Pkwy,+Suite+130,+Carrollton,+TX+75010',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=1428+W+Hebron+Pkwy,+Suite+130,+Carrollton,+TX+75010',
    gbpPlaceId: 'ChIJAZ6jKhphFI0RkQGEpYmxGtg',
    gbpProfileUrl:
      'https://www.google.com/maps/place/?q=place_id:ChIJAZ6jKhphFI0RkQGEpYmxGtg',
    addressPlaceId: 'ChIJU5m3oYIvTIYRDCTkf6SeKlw'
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
