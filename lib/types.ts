export interface FAQItem {
  id: string;
  q: string;
  a: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export interface ConditionItem {
  id: string;
  title: string;
  desc: string;
  link: string;
}

export interface DoctorItem {
  id: string;
  name: string;
  degree: string;
  title: string;
  bio: string;
  photoUrl: string;
  specialties: string[];
  experienceYears?: string;
}

export interface SiteContent {
  heroSubtitle: string;
  heroHeadline: string;
  heroHeadlineHighlight: string;
  heroDescription: string;
  heroPrimaryCtaText: string;
  heroSecondaryCtaText: string;
  heroLogoUrl: string;

  stats: Array<{ label: string; val: string }>;
  steps: Array<{ num: string; title: string; desc: string }>;
  doctors: DoctorItem[];

  doctorTitle: string;
  doctorName: string;
  doctorDegree: string;
  doctorBio: string;
  doctorPhotoUrl: string;
  doctorSpecialties: string[];

  topConditions: ConditionItem[];
  testimonials: TestimonialItem[];
  faqs: FAQItem[];

  clinicAddress: string;
  clinicTimings: string;
  phoneWhatsapp: string;
  googleMapsUrl: string;
}

export interface CustomPage {
  slug: string;
  title: string;
  metaDescription: string;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export const DEFAULT_DOCTORS: DoctorItem[] = [
  {
    id: 'doc-1',
    name: 'Dr. [Name]',
    degree: 'BHMS',
    title: 'Senior Homeopathy Physician',
    bio: 'Experienced homeopathy practitioner in Bodeli with over 15 years of clinical practice in constitutional treatment, chronic skin allergies, respiratory concerns, women’s health, and child immunity.',
    photoUrl: '/assets/logo.png',
    specialties: ['Constitutional Healing', 'Chronic Skin & Allergies', 'PCOS & Women Care', 'Pediatric Immunity'],
    experienceYears: '15+ Years Experience',
  },
  {
    id: 'doc-2',
    name: 'Dr. Associate Consultant',
    degree: 'BHMS, MD (Homeopathy)',
    title: 'Consultant Homeopath & Pediatric Specialist',
    bio: 'Specialist in pediatric homeopathy, recurrent respiratory infections, sinusitis, and stress-related digestive concerns. Dedicated to gentle, holistic family healthcare.',
    photoUrl: '/assets/logo.png',
    specialties: ['Pediatric Homeopathy', 'Respiratory Care', 'Digestive Health'],
    experienceYears: '10+ Years Experience',
  },
];
