export type GalleryCategory =
  | 'All'
  | 'Cars'
  | 'Washing'
  | 'Diamond Coating'
  | 'PPF'
  | 'Interior Detailing'
  | 'Other Detailing';

export interface GalleryItem {
  readonly id: string;
  readonly title: string;
  readonly category: Exclude<GalleryCategory, 'All'>;
  readonly imageUrl: string;
  readonly alt: string;
  readonly layout: 'tall' | 'wide' | 'square';
  readonly imagePosition?: string;
}
