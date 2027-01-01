import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../../core/config/business-info';
import {
  APPROACH_PILLARS,
  DETAILING_SERVICES,
} from '../../core/data/services.data';
import { Contact } from '../../core/services/contact';
import { Seo } from '../../core/services/seo';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { ServiceCard } from '../../shared/components/service-card/service-card';

@Component({
  selector: 'app-about',
  imports: [RouterLink, MatIconModule, PageHero, SectionHeading, ServiceCard],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  private readonly seo = inject(Seo);
  private readonly contact = inject(Contact);

  readonly business = BUSINESS_INFO;
  readonly pillars = APPROACH_PILLARS;
  readonly services = DETAILING_SERVICES;
  readonly whatsappHref = this.contact.buildWhatsappUrl();

  constructor() {
    this.seo.updatePageMeta({
      title: 'About Detailing Divine | Gota Branch, Ahmedabad',
      description:
        'Learn about Detailing Divine, Gota Branch in Ognaj, Ahmedabad — your local destination for car detailing and paint protection enquiries.',
      path: '/about',
    });
  }
}
