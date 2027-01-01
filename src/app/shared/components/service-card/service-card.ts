import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DetailingService } from '../../../core/models/service.model';
import { Contact } from '../../../core/services/contact';
import { WhatsappIcon } from '../whatsapp-icon/whatsapp-icon';

@Component({
  selector: 'app-service-card',
  imports: [RouterLink, MatIconModule, WhatsappIcon],
  templateUrl: './service-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceCard {
  private readonly contact = inject(Contact);

  readonly service = input.required<DetailingService>();
  readonly variant = input<'overview' | 'detailed' | 'compact'>('overview');

  whatsappUrl(): string {
    return this.contact.buildWhatsappUrl(this.service().whatsappMessage);
  }
}
