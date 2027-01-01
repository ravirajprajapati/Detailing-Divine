import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../../core/config/business-info';
import { Contact as ContactService } from '../../core/services/contact';
import { MapsConfig } from '../../core/services/maps-config';
import { Seo } from '../../core/services/seo';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { ContactForm } from '../../shared/components/contact-form/contact-form';
import { CtaBanner } from '../../shared/components/cta-banner/cta-banner';
import { WhatsappIcon } from '../../shared/components/whatsapp-icon/whatsapp-icon';

@Component({
  selector: 'app-contact',
  imports: [MatIconModule, PageHero, SectionHeading, ContactForm, CtaBanner, WhatsappIcon],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact implements OnInit {
  private readonly seo = inject(Seo);
  private readonly route = inject(ActivatedRoute);
  private readonly contactService = inject(ContactService);
  private readonly mapsConfig = inject(MapsConfig);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly platformId = inject(PLATFORM_ID);

  readonly business = BUSINESS_INFO;
  readonly whatsappHref = this.contactService.buildWhatsappUrl();
  readonly preselectedService = signal('');
  readonly mapEmbedUrl = signal<SafeResourceUrl | null>(null);
  readonly mapLoading = signal(false);

  constructor() {
    this.seo.updatePageMeta({
      title: 'Contact Detailing Divine | Gota, Ahmedabad',
      description:
        'Call, WhatsApp, or visit Detailing Divine at Shantipushp Greens, New Science City Road, Ognaj, Ahmedabad for car detailing and PPF enquiries.',
      path: '/contact',
    });

    const serviceParam = this.route.snapshot.queryParamMap.get('service');
    if (serviceParam) {
      this.preselectedService.set(serviceParam);
    }
  }

  async ngOnInit(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.mapLoading.set(true);
    try {
      const apiKey = await this.mapsConfig.ensureLoaded();
      const rawUrl = this.mapsConfig.buildEmbedUrl(apiKey);
      this.mapEmbedUrl.set(
        this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl),
      );
    } finally {
      this.mapLoading.set(false);
    }
  }
}
