import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Contact } from '../../../core/services/contact';
import { WhatsappIcon } from '../whatsapp-icon/whatsapp-icon';

@Component({
  selector: 'app-whatsapp-button',
  imports: [WhatsappIcon],
  template: `
    <a
      [href]="whatsappUrl()"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Detailing Divine on WhatsApp"
      class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FFC400] text-[#17191C] shadow-lg ring-1 ring-[#101317]/15 hover:bg-[#FFD033] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191C]"
    >
      <app-whatsapp-icon [size]="26" />
    </a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappButton {
  private readonly contact = inject(Contact);
  readonly message = input<string | undefined>(undefined);

  whatsappUrl(): string {
    return this.contact.buildWhatsappUrl(this.message());
  }
}
