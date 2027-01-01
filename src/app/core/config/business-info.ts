export interface BusinessInfo {
  readonly name: string;
  readonly displayName: string;
  readonly googleMapsName: string;
  readonly branch: string;
  readonly company: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly whatsappDigits: string;
  readonly whatsappUrl: string;
  readonly addressLine1: string;
  readonly addressLine2: string;
  readonly cityStatePin: string;
  readonly fullAddress: string;
  readonly shortLocation: string;
  readonly plusCode: string;
  readonly websiteUrl: string;
  readonly instagramUrl: string;
  readonly instagramHandle: string;
  readonly tagline: string;
  readonly secondaryMessage: string;
  readonly description: string;
  readonly serviceDisclaimer: string;
  readonly copyrightYear: number;
  readonly mapsPlaceQuery: string;
  readonly mapsSearchUrl: string;
  readonly mapsDirectionsUrl: string;
  readonly mapsFallbackEmbedUrl: string;
  readonly images: {
    readonly hero: string;
    readonly about: string;
    readonly washing: string;
    readonly diamondCoating: string;
    readonly ppf: string;
    readonly carDetailing: string;
    readonly dentingPainting: string;
    readonly boropheneCoating: string;
  };
}

const GOOGLE_MAPS_NAME = 'Detailing Divine Gota';
const FULL_ADDRESS =
  'Shop no. 9, Shantipushp Greens, New Science City Rd, Vasant Nagar, Ognaj, Ahmedabad, Gujarat 380060';
const MAPS_PLACE_QUERY = `${GOOGLE_MAPS_NAME}, ${FULL_ADDRESS}`;
const ENCODED_PLACE_QUERY = encodeURIComponent(MAPS_PLACE_QUERY);

export const BUSINESS_INFO: BusinessInfo = {
  name: 'DETAILING DIVINE',
  displayName: 'Detailing Divine',
  googleMapsName: GOOGLE_MAPS_NAME,
  branch: 'Gota Branch',
  company: 'A Unit of Twish Enterprise',
  phoneDisplay: '+91 87803 07475',
  phoneHref: 'tel:+918780307475',
  whatsappDigits: '918780307475',
  whatsappUrl: 'https://wa.me/918780307475',
  addressLine1: 'Shop no. 9, Shantipushp Greens',
  addressLine2: 'New Science City Rd, Vasant Nagar, Ognaj',
  cityStatePin: 'Ahmedabad, Gujarat 380060',
  fullAddress: FULL_ADDRESS,
  shortLocation: 'Ognaj, Ahmedabad',
  plusCode: '4G3F+25 Ahmedabad, Gujarat',
  websiteUrl: 'https://detailingdivinegota.pages.dev',
  instagramUrl: 'https://www.instagram.com/detailing_divine_gota/',
  instagramHandle: '@detailing_divine_gota',
  tagline: 'Precision. Protection. Care.',
  secondaryMessage: 'Give your car the care it deserves.',
  description:
    'Detailing Divine is your local destination for car detailing and paint protection enquiries in Ognaj, Ahmedabad. We help customers explore vehicle washing, diamond coating, paint protection film, car detailing, denting and painting, and Borophene coating services.',
  serviceDisclaimer:
    'For service availability, packages and pricing, please contact the Ognaj branch directly.',
  copyrightYear: 2027,
  mapsPlaceQuery: MAPS_PLACE_QUERY,
  mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${ENCODED_PLACE_QUERY}`,
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${ENCODED_PLACE_QUERY}`,
  mapsFallbackEmbedUrl: `https://maps.google.com/maps?q=${ENCODED_PLACE_QUERY}&t=&z=17&ie=UTF8&iwloc=&output=embed`,
  images: {
    hero: '/assets/images/hero_luxury_car_1798784029887.webp',
    about: '/assets/images/service_car_detailing_1798784031747.webp',
    washing: '/assets/images/service_washing_1798784031617.webp',
    diamondCoating: '/assets/images/service_diamond_coating_1798784032015.webp',
    ppf: '/assets/images/service_ppf_1798784032015.webp',
    carDetailing: '/assets/images/service_car_detailing_1798784031747.webp',
    dentingPainting: '/assets/images/service_paint_finish_1798784032521.webp',
    boropheneCoating: '/assets/images/hero_luxury_car_1798784029887.webp',
  },
};

export const SERVICE_DROPDOWN_OPTIONS: readonly string[] = [
  'Washing',
  'Diamond Coating',
  'Paint Protection Film (PPF)',
  'Car Detailing',
  'Denting & Painting',
  'Borophene Coating',
  'General Enquiry',
];
