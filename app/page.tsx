import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import HowItWorks from '@/components/HowItWorks';
import Hero from '@/components/Hero';
import DoctorSection from '@/components/DoctorSection';
import VisitSection from '@/components/VisitSection';
import Link from 'next/link';
import { getSiteContent } from '@/lib/cms';
import {
  Calendar,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Star,
} from 'lucide-react';

export const revalidate = 0; // Dynamic server rendering for real-time CMS updates

export default function Home() {
  const content = getSiteContent();

  const stats = content.stats || [
    { label: 'Years of Clinical Practice', val: '15+' },
    { label: 'Recovered Patients', val: '10,000+' },
    { label: 'Patient Satisfaction', val: '98%' },
    { label: 'Natural Homeopathic Care', val: '100%' },
  ];

  const topConditions = content.topConditions || [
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
  ];

  const testimonials = content.testimonials || [];
  const faqs = content.faqs || [];

  return (
    <div style={{ fontFamily: 'var(--font-jakarta), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Dynamic Hero Section */}
        <Hero content={content} />

        {/* Stats Row */}
        <section
          style={{
            background: '#ffffff',
            borderTop: '1px solid #e9e7dc',
            borderBottom: '1px solid #e9e7dc',
            padding: '32px 20px',
          }}
        >
          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px',
              textAlign: 'center',
            }}
          >
            {stats.map((s, i) => (
              <div key={i}>
                <div
                  style={{
                    fontFamily: 'var(--font-cinzel), serif',
                    fontWeight: 700,
                    fontSize: '34px',
                    color: '#175427',
                  }}
                >
                  {s.val}
                </div>
                <div style={{ fontSize: '13.5px', color: '#6d7268', marginTop: '4px', fontWeight: 500 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works Steps */}
        <HowItWorks />

        {/* Conditions Preview Section */}
        <section style={{ maxWidth: '1280px', margin: '50px auto 60px', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#7a5b28',
                fontWeight: 600,
                marginBottom: '4px',
              }}
            >
              Specialised Natural Healing
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(26px, 3.5vw, 36px)',
                color: '#175427',
                margin: 0,
              }}
            >
              Conditions We Treat With Care
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
            }}
          >
            {topConditions.map((c, i) => (
              <div
                key={c.id || i}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-cinzel), serif',
                      fontWeight: 700,
                      fontSize: '18px',
                      color: '#22302a',
                      margin: '0 0 10px',
                    }}
                  >
                    {c.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#6d7268', lineHeight: 1.6, margin: '0 0 16px' }}>
                    {c.desc}
                  </p>
                </div>
                <Link
                  href={c.link}
                  style={{
                    color: '#1e5c30',
                    fontWeight: 600,
                    fontSize: '14.5px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  Learn More &amp; Book
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Doctor Section */}
        <DoctorSection content={content} />

        {/* Testimonials Section */}
        <section
          style={{
            background: '#fbfaf6',
            borderBottom: '1px solid #e9e7dc',
            padding: '60px 20px',
          }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-cormorant), serif',
                  fontStyle: 'italic',
                  fontSize: '18px',
                  color: '#7a5b28',
                  fontWeight: 600,
                  marginBottom: '4px',
                }}
              >
                Real Experiences
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: 'clamp(26px, 3.5vw, 36px)',
                  color: '#175427',
                  margin: 0,
                }}
              >
                What Our Patients Say
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
              }}
            >
              {testimonials.map((t, idx) => (
                <div
                  key={t.id || idx}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e9e7dc',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                      {[...Array(t.rating || 5)].map((_, r) => (
                        <Star key={r} size={16} fill="#7a5b28" color="#7a5b28" />
                      ))}
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-cormorant), serif',
                        fontStyle: 'italic',
                        fontSize: '17px',
                        color: '#4b5850',
                        lineHeight: 1.6,
                        margin: '0 0 16px',
                      }}
                    >
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '14.5px', color: '#175427' }}>
                    {t.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section style={{ maxWidth: '900px', margin: '60px auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#7a5b28',
                fontWeight: 600,
                marginBottom: '4px',
              }}
            >
              Have Questions?
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(26px, 3.5vw, 36px)',
                color: '#175427',
                margin: 0,
              }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((faq, i) => (
              <div
                key={faq.id || i}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '14px',
                  padding: '20px 24px',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '16.5px', color: '#22302a', marginBottom: '8px' }}>
                  {faq.q}
                </div>
                <div style={{ fontSize: '14.5px', color: '#6d7268', lineHeight: 1.65 }}>
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Visit Section */}
        <VisitSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
