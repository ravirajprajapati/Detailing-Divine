import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-hero',
  template: `
    <section class="bg-[#F5F6F7] border-b border-[#E8E9EB]">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div
          class="grid grid-cols-1 gap-10 lg:gap-14 items-center"
          [class.lg:grid-cols-12]="imageUrl()"
        >
          <div [class.lg:col-span-6]="imageUrl()" class="space-y-5 animate-fade-up">
            <p class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#73777E]">
              <span class="inline-block w-6 h-[2px] bg-[#FFC400]" aria-hidden="true"></span>
              <span>{{ eyebrow() }}</span>
            </p>
            <h1 class="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.1] text-[#17191C]">
              {{ headline() }}
            </h1>
            <p class="text-base sm:text-lg leading-relaxed text-[#73777E] max-w-xl">
              {{ description() }}
            </p>
          </div>

          @if (imageUrl()) {
            <div class="lg:col-span-6">
              <div class="relative overflow-hidden rounded-2xl bg-[#17191C] aspect-[16/10] shadow-sm">
                <img
                  [src]="imageUrl()"
                  width="960"
                  height="717"
                  [alt]="imageAlt()"
                  loading="eager"
                  decoding="async"
                  fetchpriority="high"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHero {
  readonly eyebrow = input.required<string>();
  readonly headline = input.required<string>();
  readonly description = input.required<string>();
  readonly imageUrl = input<string>('');
  readonly imageAlt = input<string>('Detailing Divine automotive care');
}
