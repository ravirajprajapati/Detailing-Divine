import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../../../core/config/business-info';
import { Contact } from '../../../core/services/contact';

@Component({
  selector: 'app-cta-banner',
  imports: [MatIconModule],
  template: `
    <section class="relative overflow-hidden bg-[#101317] text-white">
      <img
        [src]="imageUrl()"
        width="1200"
        height="670"
        [alt]="imageAlt()"
        loading="lazy"
        decoding="async"
        referrerpolicy="no-referrer"
        class="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-[#101317]/95 via-[#101317]/80 to-[#101317]/60"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div class="max-w-2xl space-y-6">
          <p class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFC400]">
            <span class="inline-block w-6 h-[2px] bg-[#FFC400]" aria-hidden="true"></span>
            <span>{{ business.displayName }} · {{ business.shortLocation }}</span>
          </p>

          <h2 class="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-white">
            {{ heading() }}
          </h2>

          <p class="text-base sm:text-lg leading-relaxed text-[#D1D4D9] max-w-xl">
            {{ description() }}
          </p>

          <div class="pt-2 flex flex-col sm:flex-row gap-3.5">
            <a
              [href]="business.phoneHref"
              class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#FFC400] text-[#17191C] text-sm font-semibold hover:bg-[#FFD033] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">call</mat-icon>
              <span>Call Now</span>
            </a>

            <a
              [href]="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-white/30 bg-white/5 text-white text-sm font-semibold hover:bg-white/15 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC400]"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#FFC400]" aria-hidden="true">chat</mat-icon>
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaBanner {
  private readonly contact = inject(Contact);

  readonly business = BUSINESS_INFO;
  readonly whatsappHref = this.contact.buildWhatsappUrl();

  readonly heading = input<string>("Let's take care of your car.");
  readonly description = input<string>(
    'Call or message Detailing Divine to enquire about services or arrange a visit.',
  );
  readonly imageUrl = input<string>(BUSINESS_INFO.images.hero);
  readonly imageAlt = input<string>('Luxury coupe inside the Detailing Divine studio');
}
