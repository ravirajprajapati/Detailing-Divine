import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../../core/config/business-info';
import { GALLERY_ITEMS } from '../../core/data/gallery.data';
import {
  DETAILING_SERVICES,
  WHY_CHOOSE_ITEMS,
} from '../../core/data/services.data';
import { Contact } from '../../core/services/contact';
import { Seo } from '../../core/services/seo';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { ServiceCard } from '../../shared/components/service-card/service-card';
import { CtaBanner } from '../../shared/components/cta-banner/cta-banner';
import { WhatsappIcon } from '../../shared/components/whatsapp-icon/whatsapp-icon';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule, SectionHeading, ServiceCard, CtaBanner, WhatsappIcon],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly seo = inject(Seo);
  private readonly contact = inject(Contact);

  readonly business = BUSINESS_INFO;
  readonly services = DETAILING_SERVICES;
  readonly whyChooseItems = WHY_CHOOSE_ITEMS;
  readonly galleryPreview = GALLERY_ITEMS.slice(0, 6);
  readonly whatsappHref = this.contact.buildWhatsappUrl();

  constructor() {
    this.seo.updatePageMeta({
      title: 'Detailing Divine | Car Detailing & PPF in Gota, Ahmedabad',
      description:
        'Discover car detailing, paint protection film (PPF), diamond coating, borophene coating, washing, and denting & painting at Detailing Divine, Gota, Ahmedabad.',
      path: '/',
    });
  }
}
