import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import {
  BUSINESS_INFO,
  SERVICE_DROPDOWN_OPTIONS,
} from '../../../core/config/business-info';
import { Contact, EnquiryResult } from '../../../core/services/contact';
import { WhatsappIcon } from '../whatsapp-icon/whatsapp-icon';

const MOBILE_PATTERN = /^[+]?[0-9\s-]{10,16}$/;

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, MatIconModule, WhatsappIcon],
  templateUrl: './contact-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactForm {
  private readonly fb = inject(FormBuilder);
  private readonly contact = inject(Contact);

  readonly initialService = input<string>('');
  readonly business = BUSINESS_INFO;
  readonly serviceOptions = SERVICE_DROPDOWN_OPTIONS;

  readonly submitting = signal(false);
  readonly submitError = signal('');
  readonly submittedResult = signal<EnquiryResult | null>(null);

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    mobileNumber: [
      '',
      [Validators.required, Validators.pattern(MOBILE_PATTERN)],
    ],
    vehicleModel: [''],
    service: ['', [Validators.required]],
    message: [''],
  });

  constructor() {
    effect(() => {
      const requested = this.initialService().trim();
      if (requested && this.serviceOptions.includes(requested)) {
        this.form.controls.service.setValue(requested);
      }
    });
  }

  hasError(
    controlName: 'fullName' | 'mobileNumber' | 'service',
    errorKey?: string,
  ): boolean {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return false;
    }
    return errorKey ? control.hasError(errorKey) : control.invalid;
  }

  async onSubmit(): Promise<void> {
    this.submitError.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const digitsOnly = this.form.controls.mobileNumber.value.replaceAll(
      ' ',
      '',
    ).replaceAll('-', '').replaceAll('+', '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      this.form.controls.mobileNumber.setErrors({ pattern: true });
      this.form.controls.mobileNumber.markAsTouched();
      return;
    }

    this.submitting.set(true);
    try {
      const payload = this.form.getRawValue();
      const result = await this.contact.submitEnquiry(payload);
      this.submittedResult.set(result);
      this.contact.openWhatsappUrl(result.whatsappUrl);
    } catch {
      this.submitError.set(
        'We could not prepare your WhatsApp enquiry. Please call us directly on +91 87803 07475.',
      );
    } finally {
      this.submitting.set(false);
    }
  }

  resetForm(): void {
    this.submittedResult.set(null);
    this.submitError.set('');
    this.form.reset({
      fullName: '',
      mobileNumber: '',
      vehicleModel: '',
      service: '',
      message: '',
    });
  }
}
