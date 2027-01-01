import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BUSINESS_INFO } from '../config/business-info';
import { EnquiryPayload } from '../models/service.model';

export interface EnquiryResult {
  readonly mode: 'whatsapp';
  readonly whatsappUrl: string;
  readonly preparedMessage: string;
}

@Injectable({
  providedIn: 'root',
})
export class Contact {
  private readonly platformId = inject(PLATFORM_ID);

  readonly defaultWhatsappMessage =
    'Hello Detailing Divine, I would like to enquire about your car detailing services.';

  buildWhatsappUrl(message?: string): string {
    const text = message?.trim() || this.defaultWhatsappMessage;
    return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
  }

  formatEnquiryMessage(payload: EnquiryPayload): string {
    const lines: string[] = [
      'Hello Detailing Divine, I would like to make an enquiry.',
      '',
      `Name: ${payload.fullName.trim()}`,
      `Mobile: ${payload.mobileNumber.trim()}`,
      `Service: ${payload.service.trim()}`,
    ];

    if (payload.vehicleModel.trim().length > 0) {
      lines.push(`Vehicle: ${payload.vehicleModel.trim()}`);
    }

    if (payload.message.trim().length > 0) {
      lines.push(`Message: ${payload.message.trim()}`);
    }

    return lines.join('\n');
  }

  /**
   * Prepares a structured WhatsApp enquiry until a backend email/CRM API
   * is connected. Does not simulate silent server submission.
   */
  async submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
    const preparedMessage = this.formatEnquiryMessage(payload);
    const whatsappUrl = this.buildWhatsappUrl(preparedMessage);

    return Promise.resolve({
      mode: 'whatsapp',
      whatsappUrl,
      preparedMessage,
    });
  }

  openWhatsappUrl(url: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }
}
