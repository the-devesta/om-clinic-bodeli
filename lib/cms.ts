import fs from 'fs';
import path from 'path';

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

export interface SiteContent {
  // Hero Section
  heroSubtitle: string;
  heroHeadline: string;
  heroHeadlineHighlight: string;
  heroDescription: string;
  heroPrimaryCtaText: string;
  heroSecondaryCtaText: string;
  heroLogoUrl: string;

  // Stats Section
  stats: Array<{ label: string; val: string }>;

  // How It Works Steps
  steps: Array<{ num: string; title: string; desc: string }>;

  // Doctor Section
  doctorTitle: string;
  doctorName: string;
  doctorDegree: string;
  doctorBio: string;
  doctorPhotoUrl: string;
  doctorSpecialties: string[];

  // Top Conditions
  topConditions: ConditionItem[];

  // Testimonials
  testimonials: TestimonialItem[];

  // FAQs
  faqs: FAQItem[];

  // Visit Info
  clinicAddress: string;
  clinicTimings: string;
  phoneWhatsapp: string;
  googleMapsUrl: string;
}

export interface CustomPage {
  slug: string;
  title: string;
  metaDescription: string;
  content: string; // Markdown or HTML content
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const SITE_CONTENT_FILE = path.join(DATA_DIR, 'site_content.json');
const CUSTOM_PAGES_FILE = path.join(DATA_DIR, 'custom_pages.json');

export const DEFAULT_SITE_CONTENT: SiteContent = {
  heroSubtitle: 'Homeopathy Clinic · Bodeli, Gujarat',
  heroHeadline: 'Care · Cure · Compassion,',
  heroHeadlineHighlight: 'now a tap away',
  heroDescription:
    'Consult our expert homeopathy doctor via video call, voice call, clinic visit, or simple WhatsApp message assistance. Pay securely online and receive every update on WhatsApp.',
  heroPrimaryCtaText: 'Book an Appointment',
  heroSecondaryCtaText: 'WhatsApp Us',
  heroLogoUrl: '/assets/logo.png',

  stats: [
    { label: 'Years of Clinical Practice', val: '15+' },
    { label: 'Recovered Patients', val: '10,000+' },
    { label: 'Patient Satisfaction', val: '98%' },
    { label: 'Natural Homeopathic Care', val: '100%' },
  ],

  steps: [
    { num: '1', title: 'Choose', desc: 'how you want to consult' },
    { num: '2', title: 'Pick', desc: 'a day and time slot' },
    { num: '3', title: 'Pay securely', desc: 'with UPI or card' },
    { num: '4', title: 'Get confirmed', desc: 'on WhatsApp instantly' },
  ],

  doctorTitle: 'Your doctor',
  doctorName: 'Dr. [Name]',
  doctorDegree: 'BHMS · Senior Homeopath',
  doctorBio:
    'Experienced homeopathy physician practicing in Bodeli, offering constitutional treatment for chronic conditions, skin allergies, respiratory concerns, women’s and child care. Every treatment is tailored to the individual’s unique physical and emotional health.',
  doctorPhotoUrl: '/assets/logo.png',
  doctorSpecialties: ['Chronic conditions', 'Skin & allergy', 'Child care'],

  topConditions: [
    {
      id: '1',
      title: 'Skin & Allergy Care',
      desc: 'Eczema, Psoriasis, Urticaria, Hives & Chronic Acne.',
      link: '/treatments#skin',
    },
    {
      id: '2',
      title: 'Asthma & Sinusitis',
      desc: 'Allergic Rhinitis, Wheezing, Bronchitis & Recurrent Sneezing.',
      link: '/treatments#chronic',
    },
    {
      id: '3',
      title: "Women's Health & PCOS",
      desc: 'Hormonal Imbalance, Irregular Periods & Thyroid Support.',
      link: '/treatments#women',
    },
    {
      id: '4',
      title: 'Child Care & Immunity',
      desc: 'Recurrent Cold/Cough, Tonsillitis & Appetite Boost.',
      link: '/treatments#child',
    },
  ],

  testimonials: [
    {
      id: 't1',
      name: 'Patel Family (Bodeli)',
      text: 'Dr. [Name] treated my son’s chronic eczema within 3 months. Highly recommended homeopathy clinic in Bodeli!',
      rating: 5,
    },
    {
      id: 't2',
      name: 'Sunita M. (Chhota Udaipur)',
      text: 'Very smooth video consultation experience. Got medicines prescribed and instructions delivered directly on WhatsApp.',
      rating: 5,
    },
    {
      id: 't3',
      name: 'Jayeshbhai K. (Vadodara)',
      text: 'My migraine headaches reduced significantly. Great personal care and clear guidance for long-term health.',
      rating: 5,
    },
  ],

  faqs: [
    {
      id: 'f1',
      q: 'How does online video/voice consultation work?',
      a: 'After selecting your consultation mode and slot on our website, you get instant confirmation on WhatsApp. For video calls, a Google Meet link arrives 15 minutes before your time.',
    },
    {
      id: 'f2',
      q: 'Are homeopathic medicines safe for young children and elderly?',
      a: 'Yes, homeopathic remedies are 100% natural, gentle, and ultra-diluted with zero toxic side effects, making them ideal for infants, children, and elderly patients.',
    },
    {
      id: 'f3',
      q: 'How can I pay for my appointment?',
      a: 'We support all secure online payment methods including UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, and NetBanking via Razorpay. For clinic visits, you can also pay in person.',
    },
    {
      id: 'f4',
      q: 'Can I reschedule or cancel my booking?',
      a: 'Yes! You can reschedule or modify your consultation free of cost up to 2 hours before the appointment by contacting clinic support on WhatsApp.',
    },
  ],

  clinicAddress: 'OM Clinic, Bodeli Main Road, Bodeli, Chhota Udaipur, Gujarat',
  clinicTimings: 'Mon – Sat · 9:30 AM – 12:30 PM & 5:30 – 8:00 PM (Sunday closed)',
  phoneWhatsapp: '+91 00000 00000',
  googleMapsUrl: 'https://maps.app.goo.gl/Vzud4ZUAk2Aeji2G6',
};

const INITIAL_CUSTOM_PAGES: CustomPage[] = [
  {
    slug: 'patient-instructions',
    title: 'Patient Pre-Consultation Instructions',
    metaDescription: 'Important pre-consultation guidelines for OM Clinic patients.',
    content: `
# Patient Pre-Consultation Guidelines

Welcome to **OM Clinic Bodeli**. Please review these guidelines before your appointment:

### 1. Medical History & Reports
- Keep your recent blood work, allergy test reports, or prior prescriptions ready to share.
- Write down your symptoms, when they first started, and what makes them better or worse.

### 2. Video & Voice Consultations
- Your Google Meet link or call confirmation will arrive on WhatsApp **15 minutes before** your slot.
- Please ensure you are in a quiet environment with a good internet connection.

### 3. Homeopathic Medicines Instructions
- Take homeopathic pills on a clean mouth, at least 15 minutes before or after food.
- Avoid strong flavors like raw onion, garlic, or mint immediately before taking doses.

Need to reschedule? Contact us on WhatsApp up to 2 hours before your slot.
    `,
    published: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// In-memory fallback caches for serverless deployments
let memorySiteContent: SiteContent = { ...DEFAULT_SITE_CONTENT };
let memoryCustomPages: CustomPage[] = [...INITIAL_CUSTOM_PAGES];

function ensureCmsFiles() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(SITE_CONTENT_FILE)) {
      fs.writeFileSync(SITE_CONTENT_FILE, JSON.stringify(DEFAULT_SITE_CONTENT, null, 2), 'utf-8');
    }
    if (!fs.existsSync(CUSTOM_PAGES_FILE)) {
      fs.writeFileSync(CUSTOM_PAGES_FILE, JSON.stringify(INITIAL_CUSTOM_PAGES, null, 2), 'utf-8');
    }
  } catch (e) {
    // Graceful fallback for read-only serverless filesystem on Vercel
  }
}

export function getSiteContent(): SiteContent {
  try {
    ensureCmsFiles();
    if (fs.existsSync(SITE_CONTENT_FILE)) {
      const raw = fs.readFileSync(SITE_CONTENT_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      memorySiteContent = { ...DEFAULT_SITE_CONTENT, ...parsed };
    }
  } catch (e) {
    // Return memory fallback if file system is read-only
  }
  return memorySiteContent;
}

export function saveSiteContent(content: Partial<SiteContent>): SiteContent {
  memorySiteContent = { ...getSiteContent(), ...content };
  try {
    ensureCmsFiles();
    fs.writeFileSync(SITE_CONTENT_FILE, JSON.stringify(memorySiteContent, null, 2), 'utf-8');
  } catch (e) {
    console.warn('Read-only filesystem on deployment, saved in memory:', e);
  }
  return memorySiteContent;
}

export function getCustomPages(): CustomPage[] {
  try {
    ensureCmsFiles();
    if (fs.existsSync(CUSTOM_PAGES_FILE)) {
      const raw = fs.readFileSync(CUSTOM_PAGES_FILE, 'utf-8');
      memoryCustomPages = JSON.parse(raw);
    }
  } catch (e) {
    // Return memory fallback if file system is read-only
  }
  return memoryCustomPages;
}

export function getCustomPageBySlug(slug: string): CustomPage | null {
  const pages = getCustomPages();
  return pages.find((p) => p.slug.toLowerCase() === slug.toLowerCase()) || null;
}

export function saveCustomPage(pageData: Partial<CustomPage> & { slug: string; title: string }): CustomPage {
  const pages = getCustomPages();
  const idx = pages.findIndex((p) => p.slug.toLowerCase() === pageData.slug.toLowerCase());

  const now = new Date().toISOString();
  const updatedPage: CustomPage = {
    slug: pageData.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
    title: pageData.title,
    metaDescription: pageData.metaDescription || '',
    content: pageData.content || '',
    published: pageData.published ?? true,
    createdAt: idx !== -1 ? pages[idx].createdAt : now,
    updatedAt: now,
  };

  if (idx !== -1) {
    pages[idx] = updatedPage;
  } else {
    pages.push(updatedPage);
  }

  memoryCustomPages = pages;

  try {
    ensureCmsFiles();
    fs.writeFileSync(CUSTOM_PAGES_FILE, JSON.stringify(memoryCustomPages, null, 2), 'utf-8');
  } catch (e) {
    console.warn('Read-only filesystem on deployment, saved custom page in memory:', e);
  }

  return updatedPage;
}

export function deleteCustomPage(slug: string): boolean {
  const pages = getCustomPages();
  memoryCustomPages = pages.filter((p) => p.slug.toLowerCase() !== slug.toLowerCase());
  try {
    ensureCmsFiles();
    fs.writeFileSync(CUSTOM_PAGES_FILE, JSON.stringify(memoryCustomPages, null, 2), 'utf-8');
  } catch (e) {
    console.warn('Read-only filesystem on deployment, deleted custom page in memory:', e);
  }
  return true;
}
