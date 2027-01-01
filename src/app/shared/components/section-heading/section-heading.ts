import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <div
      class="space-y-3"
      [class.text-center]="align() === 'center'"
      [class.mx-auto]="align() === 'center'"
      [class.max-w-2xl]="align() === 'center'"
      [class.max-w-xl]="align() !== 'center'"
    >
      @if (eyebrow()) {
        <p
          class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase"
          [class.text-[#FFC400]]="surface() === 'dark'"
          [class.text-[#73777E]]="surface() !== 'dark'"
        >
          <span class="inline-block w-6 h-[2px] bg-[#FFC400]" aria-hidden="true"></span>
          <span>{{ eyebrow() }}</span>
        </p>
      }
      <h2
        class="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]"
        [class.text-white]="surface() === 'dark'"
        [class.text-[#17191C]]="surface() !== 'dark'"
      >
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p
          class="font-display text-lg font-medium"
          [class.text-[#E8E9EB]]="surface() === 'dark'"
          [class.text-[#17191C]]="surface() !== 'dark'"
        >
          {{ subtitle() }}
        </p>
      }
      @if (description()) {
        <p
          class="text-base leading-relaxed"
          [class.text-[#A7ABB2]]="surface() === 'dark'"
          [class.text-[#73777E]]="surface() !== 'dark'"
        >
          {{ description() }}
        </p>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly eyebrow = input<string>('');
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly description = input<string>('');
  readonly align = input<'left' | 'center'>('left');
  readonly surface = input<'light' | 'dark'>('light');
}
