import { BUSINESS_INFO } from '../config/business-info';
import { GalleryCategory, GalleryItem } from '../models/gallery.model';

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  'All',
  'Cars',
  'Washing',
  'Diamond Coating',
  'PPF',
  'Interior Detailing',
  'Other Detailing',
];

/**
 * Data-driven automotive photography collection.
 * Append additional uploaded studio images here as they become available.
 */
export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'studio-coupe',
    title: 'Studio Exterior Finish',
    category: 'Cars',
    imageUrl: BUSINESS_INFO.images.hero,
    alt: 'Black luxury sports coupe parked in a minimalist detailing studio under architectural LED lights',
    layout: 'wide',
  },
  {
    id: 'foam-wash-bay',
    title: 'Snow-Foam Vehicle Wash',
    category: 'Washing',
    imageUrl: BUSINESS_INFO.images.washing,
    alt: 'Silver luxury SUV undergoing a snow-foam wash in a bright white detailing bay',
    layout: 'tall',
  },
  {
    id: 'hydrophobic-surface',
    title: 'Diamond Coating Reflection',
    category: 'Diamond Coating',
    imageUrl: BUSINESS_INFO.images.diamondCoating,
    alt: 'Water droplets beading across a glossy black coated car surface',
    layout: 'square',
  },
  {
    id: 'ppf-installation',
    title: 'Paint Protection Film Application',
    category: 'PPF',
    imageUrl: BUSINESS_INFO.images.ppf,
    alt: 'Technician smoothing clear Paint Protection Film onto the curved hood and fender of a luxury sedan',
    layout: 'square',
  },
  {
    id: 'cockpit-detail',
    title: 'Interior Cabin Detailing',
    category: 'Interior Detailing',
    imageUrl: BUSINESS_INFO.images.carDetailing,
    alt: 'Freshly detailed luxury car interior with matte charcoal leather seats and brushed metal trim',
    layout: 'wide',
  },
  {
    id: 'panel-inspection',
    title: 'Paintwork Inspection',
    category: 'Other Detailing',
    imageUrl: BUSINESS_INFO.images.dentingPainting,
    alt: 'Graphite luxury sedan door panel reflecting straight inspection light tubes inside the studio',
    layout: 'tall',
  },
];
