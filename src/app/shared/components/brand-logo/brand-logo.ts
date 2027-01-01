import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  template: `
    <span class="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <img
        src="/assets/aistudio/detailing-devine-logo_384609b0.webp"
        alt="Detailing Divine logo"
        width="40"
        height="40"
        decoding="async"
        referrerpolicy="no-referrer"
        class="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-contain bg-black shrink-0"
        [class.ring-1]="surface() === 'dark'"
        [class.ring-white/15]="surface() === 'dark'"
      />
      <span
        class="font-display text-[15px] sm:text-base font-bold tracking-[0.06em] uppercase"
        [class.text-white]="surface() === 'dark'"
        [class.text-[#17191C]]="surface() !== 'dark'"
      >
        Detailing Divine
      </span>
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandLogo {
  readonly surface = input<'light' | 'dark'>('light');
}
