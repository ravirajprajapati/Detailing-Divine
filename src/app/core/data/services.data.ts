import { BUSINESS_INFO } from '../config/business-info';
import {
  ApproachPillar,
  DetailingService,
  WhyChooseItem,
} from '../models/service.model';

export const DETAILING_SERVICES: readonly DetailingService[] = [
  {
    id: 'washing',
    number: '01',
    title: 'Washing',
    shortTitle: 'Washing',
    subtitle: 'Thorough & safe exterior cleaning',
    shortDescription: 'Get in touch to enquire about vehicle washing services.',
    detailedDescription:
      'Get in touch with our team to enquire about vehicle washing services and available options for your car.',
    ctaLabel: 'Enquire About Washing',
    imageUrl: BUSINESS_INFO.images.washing,
    imageAlt: 'Luxury SUV receiving a thick snow-foam wash in a clean detailing bay',
    imagePosition: 'object-center',
    whatsappMessage:
      'Hello Detailing Divine, I would like to enquire about car washing services.',
    dropdownValue: 'Washing',
  },
  {
    id: 'diamond-coating',
    number: '02',
    title: 'Diamond Coating',
    shortTitle: 'Diamond Coating',
    subtitle: 'High-gloss, long-lasting protection',
    shortDescription:
      'Ask our team about diamond coating options for your vehicle.',
    detailedDescription:
      'Ask our team about diamond coating options for your vehicle and discuss the right solution for your requirements.',
    ctaLabel: 'Enquire About Diamond Coating',
    imageUrl: BUSINESS_INFO.images.diamondCoating,
    imageAlt: 'Water beads resting on glossy dark diamond-coated automotive paintwork',
    imagePosition: 'object-center',
    whatsappMessage:
      'Hello Detailing Divine, I would like to enquire about Diamond Coating.',
    dropdownValue: 'Diamond Coating',
  },
  {
    id: 'ppf',
    number: '03',
    title: 'Paint Protection Film (PPF)',
    shortTitle: 'PPF',
    subtitle: 'Ultimate paint protection from scratches & chips',
    shortDescription:
      "Enquire about PPF solutions for your vehicle's exterior.",
    detailedDescription:
      "Explore PPF solutions for your vehicle's exterior. Contact our team to discuss paint protection film options.",
    ctaLabel: 'Enquire About PPF',
    imageUrl: BUSINESS_INFO.images.ppf,
    imageAlt: 'Technician applying clear Paint Protection Film to the hood and fender of a luxury sedan',
    imagePosition: 'object-center',
    whatsappMessage:
      'Hello Detailing Divine, I would like to know more about Paint Protection Film services.',
    dropdownValue: 'Paint Protection Film (PPF)',
  },
  {
    id: 'car-detailing',
    number: '04',
    title: 'Car Detailing',
    shortTitle: 'Car Detailing',
    subtitle: 'Deep cleaning for a fresh & new feel',
    shortDescription: 'Speak with us about detailing services for your car.',
    detailedDescription:
      'Speak with our team about detailing services and available options for your vehicle.',
    ctaLabel: 'Enquire About Detailing',
    imageUrl: BUSINESS_INFO.images.carDetailing,
    imageAlt: 'Clean minimalist luxury car interior cockpit with matte leather seating',
    imagePosition: 'object-center',
    whatsappMessage:
      'Hello Detailing Divine, I would like to enquire about your car detailing services.',
    dropdownValue: 'Car Detailing',
  },
  {
    id: 'denting-painting',
    number: '05',
    title: 'Denting & Painting',
    shortTitle: 'Denting & Painting',
    subtitle: 'Expert dent repair & flawless paint finish',
    shortDescription:
      'Contact us to discuss denting and painting requirements.',
    detailedDescription:
      "Contact our team to discuss your vehicle's denting and painting requirements.",
    ctaLabel: 'Enquire About Denting & Painting',
    imageUrl: BUSINESS_INFO.images.dentingPainting,
    imageAlt: 'Metallic graphite sedan side profile under clean studio inspection lights',
    imagePosition: 'object-center',
    whatsappMessage:
      'Hello Detailing Divine, I would like to enquire about Denting & Painting requirements.',
    dropdownValue: 'Denting & Painting',
  },
  {
    id: 'borophene-coating',
    number: '06',
    title: 'Borophene Coating',
    shortTitle: 'Borophene Coating',
    subtitle: 'Advanced, durable & hydrophobic protection',
    shortDescription: 'Ask our team for details about Borophene coating.',
    detailedDescription:
      'Ask our team for details about Borophene coating options and suitability for your vehicle.',
    ctaLabel: 'Enquire About Borophene Coating',
    imageUrl: BUSINESS_INFO.images.boropheneCoating,
    imageAlt: 'Obsidian black luxury coupe reflecting clean linear studio ceiling lights',
    imagePosition: 'object-center',
    whatsappMessage:
      'Hello Detailing Divine, I would like to enquire about Borophene Coating.',
    dropdownValue: 'Borophene Coating',
  },
];

export const APPROACH_PILLARS: readonly ApproachPillar[] = [
  {
    number: '01',
    title: 'Precision',
    description:
      'Thoughtful attention to vehicle care and detailing requirements.',
    icon: 'center_focus_strong',
  },
  {
    number: '02',
    title: 'Protection',
    description:
      'Explore paint protection solutions designed for your vehicle.',
    icon: 'shield',
  },
  {
    number: '03',
    title: 'Care',
    description:
      'Direct assistance to help you understand available services.',
    icon: 'handshake',
  },
];

export const WHY_CHOOSE_ITEMS: readonly WhyChooseItem[] = [
  {
    number: '01',
    title: 'Attention to Detail',
    description:
      'Every enquiry begins with understanding the specific care and finish your vehicle needs.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Vehicle Protection',
    description:
      'Explore exterior and surface care options including PPF, Diamond Coating, and Borophene Coating.',
    icon: 'verified_user',
  },
  {
    number: '03',
    title: 'Multiple Car Care Services',
    description:
      'Washing, detailing, coating, PPF, and denting & painting enquiries brought together under one roof.',
    icon: 'directions_car',
  },
  {
    number: '04',
    title: 'Direct Customer Assistance',
    description:
      'Speak directly with our Gota, Ahmedabad branch by phone or WhatsApp for clear guidance.',
    icon: 'support_agent',
  },
];
