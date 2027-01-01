import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../../../core/config/business-info';
import { DETAILING_SERVICES } from '../../../core/data/services.data';
import { Contact } from '../../../core/services/contact';
import { BrandLogo } from '../brand-logo/brand-logo';
import { WhatsappIcon } from '../whatsapp-icon/whatsapp-icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, MatIconModule, BrandLogo, WhatsappIcon],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  private readonly contact = inject(Contact);

  readonly business = BUSINESS_INFO;
  readonly services = DETAILING_SERVICES;
  readonly whatsappHref = this.contact.buildWhatsappUrl();

  readonly quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ] as const;
}
