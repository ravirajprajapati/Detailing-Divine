import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../../core/config/business-info';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
} from '../../core/data/gallery.data';
import { GalleryCategory } from '../../core/models/gallery.model';
import { Seo } from '../../core/services/seo';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { CtaBanner } from '../../shared/components/cta-banner/cta-banner';

@Component({
  selector: 'app-gallery',
  imports: [MatIconModule, PageHero, CtaBanner],
  templateUrl: './gallery.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeLightbox()',
    '(document:keydown.arrowleft)': 'onArrowLeft()',
    '(document:keydown.arrowright)': 'onArrowRight()',
  },
})
export class Gallery {
  private readonly seo = inject(Seo);
  private readonly route = inject(ActivatedRoute);

  readonly business = BUSINESS_INFO;
  readonly categories = GALLERY_CATEGORIES;
  readonly items = GALLERY_ITEMS;

  readonly activeCategory = signal<GalleryCategory>('All');
  readonly activeIndex = signal<number | null>(null);

  readonly filteredItems = computed(() => {
    const category = this.activeCategory();
    if (category === 'All') {
      return this.items;
    }
    return this.items.filter((item) => item.category === category);
  });

  readonly activeItem = computed(() => {
    const idx = this.activeIndex();
    const list = this.filteredItems();
    if (idx === null || idx < 0 || idx >= list.length) {
      return null;
    }
    return list[idx];
  });

  constructor() {
    this.seo.updatePageMeta({
      title: 'Our Automotive Gallery | Detailing Divine Ahmedabad',
      description:
        'Explore automotive detailing, washing, diamond coating, paint protection film (PPF), and interior care photographs from Detailing Divine, Ognaj, Ahmedabad.',
      path: '/gallery',
    });

    const requested = this.route.snapshot.queryParamMap.get('category');
    if (requested && this.isValidCategory(requested)) {
      this.activeCategory.set(requested);
    }
  }

  selectCategory(category: GalleryCategory): void {
    this.activeCategory.set(category);
    this.activeIndex.set(null);
  }

  openLightbox(index: number): void {
    this.activeIndex.set(index);
  }

  closeLightbox(): void {
    this.activeIndex.set(null);
  }

  showPrev(): void {
    const total = this.filteredItems().length;
    const current = this.activeIndex();
    if (current === null || total === 0) {
      return;
    }
    this.activeIndex.set((current - 1 + total) % total);
  }

  showNext(): void {
    const total = this.filteredItems().length;
    const current = this.activeIndex();
    if (current === null || total === 0) {
      return;
    }
    this.activeIndex.set((current + 1) % total);
  }

  onArrowLeft(): void {
    if (this.activeIndex() !== null) {
      this.showPrev();
    }
  }

  onArrowRight(): void {
    if (this.activeIndex() !== null) {
      this.showNext();
    }
  }

  private isValidCategory(value: string): value is GalleryCategory {
    return (this.categories as readonly string[]).includes(value);
  }
}
