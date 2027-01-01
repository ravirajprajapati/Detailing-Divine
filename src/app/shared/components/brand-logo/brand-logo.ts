import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  template: `
    <span class="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0">
      <img
        src="/assets/aistudio/detailing-devine-logo-transparent.webp"
        alt="Detailing Divine logo"
        width="124"
        height="78"
        decoding="async"
        referrerpolicy="no-referrer"
        class="h-7 sm:h-8 w-auto object-contain shrink-0"
      />
      <span
        class="font-display text-[15px] sm:text-base font-bold tracking-[0.06em] uppercase"
        [class.text-white]="surface() === 'dark'"
        [class.text-[#17191C]]="surface() !== 'dark'"
      >
        <span class="text-[#FFC400]">D</span>etailing <span class="text-[#FFC400]">D</span>ivine
      </span>
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandLogo {
  readonly surface = input<'light' | 'dark'>('light');
}
