import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../../core/config/business-info';
import { DETAILING_SERVICES } from '../../core/data/services.data';
import { Contact } from '../../core/services/contact';
import { Seo } from '../../core/services/seo';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { ServiceCard } from '../../shared/components/service-card/service-card';
import { WhatsappIcon } from '../../shared/components/whatsapp-icon/whatsapp-icon';

@Component({
  selector: 'app-services',
  imports: [RouterLink, MatIconModule, PageHero, ServiceCard, WhatsappIcon],
  templateUrl: './services.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services implements AfterViewInit {
  private readonly seo = inject(Seo);
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly contact = inject(Contact);

  readonly business = BUSINESS_INFO;
  readonly services = DETAILING_SERVICES;
  readonly whatsappHref = this.contact.buildWhatsappUrl();

  constructor() {
    this.seo.updatePageMeta({
      title: 'Car Detailing, PPF & Coating Services in Ahmedabad | Detailing Divine',
      description:
        'Explore vehicle washing, diamond coating, paint protection film (PPF), car detailing, denting & painting, and Borophene coating at Detailing Divine, Gota, Ahmedabad.',
      path: '/services',
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const targetId = this.route.snapshot.queryParamMap.get('service');
    if (targetId) {
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
    }
  }
}
