export interface DetailingService {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly subtitle: string;
  readonly shortDescription: string;
  readonly detailedDescription: string;
  readonly ctaLabel: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly imagePosition?: string;
  readonly whatsappMessage: string;
  readonly dropdownValue: string;
}

export interface ApproachPillar {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

export interface WhyChooseItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

export interface EnquiryPayload {
  readonly fullName: string;
  readonly mobileNumber: string;
  readonly vehicleModel: string;
  readonly service: string;
  readonly message: string;
}
