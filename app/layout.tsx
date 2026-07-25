import type { Metadata } from 'next';
import { Cinzel, Plus_Jakarta_Sans, Cormorant_Garamond, Noto_Serif_Devanagari } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-cinzel',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://omclinicbodeli.com'),
  title: 'OM Clinic — Homeopathy Doctor in Bodeli, Gujarat | Online Appointment',
  description:
    'Consult expert homeopathy doctor in Bodeli, Gujarat via video call, voice call, clinic visit, or WhatsApp message assistance. Book appointments online securely.',
  keywords: [
    'OM Clinic',
    'OM Clinic Bodeli',
    'Homeopathy Doctor Bodeli',
    'Homeopathic Clinic Bodeli',
    'Chhota Udaipur Homeopathy',
    'Doctor Appointment Bodeli',
    'Online Consultation Gujarat',
  ],
  authors: [{ name: 'OM Clinic' }],
  creator: 'OM Clinic',
  publisher: 'OM Clinic',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://omclinicbodeli.com',
  },
  openGraph: {
    title: 'OM Clinic — Care · Cure · Compassion | Bodeli, Gujarat',
    description:
      'Book online homeopathy doctor appointments easily. Video call, voice call, clinic visit, or WhatsApp consultation with secure online payments.',
    url: 'https://omclinicbodeli.com',
    siteName: 'OM Clinic Bodeli',
    images: [
      {
        url: '/assets/logo.png',
        width: 512,
        height: 512,
        alt: 'OM Clinic — Homeopathy',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OM Clinic Bodeli — Homeopathy Doctor Appointments',
    description:
      'Care · Cure · Compassion, now a tap away in Bodeli, Gujarat. Book appointments online via video, phone, or clinic visit.',
    images: ['/assets/logo.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: 'OM Clinic',
  url: 'https://omclinicbodeli.com',
  logo: 'https://omclinicbodeli.com/assets/logo.png',
  image: 'https://omclinicbodeli.com/assets/logo.png',
  description:
    'Leading Homeopathy Clinic in Bodeli, Gujarat providing specialized treatments for chronic conditions, skin & allergies, and child health.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'OM Clinic',
    addressLocality: 'Bodeli',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  medicalSpecialty: 'Homeopathic',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '12:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '17:30',
      closes: '20:00',
    },
  ],
  telephone: '+91 00000 00000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${plusJakarta.variable} ${cormorant.variable} ${devanagari.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
