import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { Award, ShieldCheck, HeartPulse, CheckCircle2, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Doctor Profile & Homeopathy Philosophy — OM Clinic Bodeli',
  description:
    'Learn about Dr. [Name], BHMS — expert homeopathy physician in Bodeli, Gujarat. Individualized, natural, and holistic healing philosophy.',
  alternates: {
    canonical: 'https://omclinicbodeli.com/doctor',
  },
};

export default function DoctorPage() {
  const highlights = [
    {
      icon: <Award size={28} color="#1e5c30" />,
      title: 'BHMS Qualification',
      desc: 'Graduated from reputed Homoeopathic Medical College with rigorous clinical training.',
    },
    {
      icon: <ShieldCheck size={28} color="#1e5c30" />,
      title: '15+ Years Experience',
      desc: 'Successfully treated thousands of chronic and complex cases in Bodeli and Gujarat.',
    },
    {
      icon: <HeartPulse size={28} color="#1e5c30" />,
      title: 'Holistic & Root Cause Healing',
      desc: 'Focus on restoring overall health balance rather than merely suppressing symptoms.',
    },
  ];

  const pillars = [
    {
      title: '1. Individualized Care',
      text: 'No two patients are identical. Remedies are selected based on complete physical, mental, and emotional characteristics.',
    },
    {
      title: '2. Zero Side Effects',
      text: 'Homeopathic medicines use ultra-diluted natural remedies that stimulate self-healing without toxicity or side effects.',
    },
    {
      title: '3. Long-Term Remission',
      text: 'By strengthening the body’s innate immune system, treatments aim for lasting recovery from chronic conditions.',
    },
  ];

  return (
    <div style={{ fontFamily: 'var(--font-jost), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Doctor Hero Header */}
        <section
          style={{
            background: 'linear-gradient(180deg, #eef4ea 0%, #f6f5ef 100%)',
            padding: '56px 20px 40px',
          }}
        >
          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '12.5px',
                  letterSpacing: '0.28em',
                  color: '#7a5b28',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: '10px',
                }}
              >
                Lead Homeopathic Physician
              </div>
              <h1
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: 'clamp(32px, 4.5vw, 48px)',
                  color: '#175427',
                  margin: '0 0 16px',
                  lineHeight: 1.15,
                }}
              >
                Dr. [Name], BHMS
              </h1>
              <p
                style={{
                  fontSize: '17.5px',
                  lineHeight: 1.65,
                  color: '#4b5850',
                  margin: '0 0 24px',
                  maxWidth: '540px',
                }}
              >
                Dedicated to bringing compassionate, evidence-guided homeopathic healing to Bodeli and
                surrounding areas. Specialising in chronic skin disorders, pediatric health, allergies,
                and lifestyle disorders.
              </p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link
                  href="/book"
                  style={{
                    background: '#1e5c30',
                    color: '#f6f5ef',
                    padding: '14px 28px',
                    borderRadius: '999px',
                    fontWeight: 500,
                    fontSize: '16px',
                    boxShadow: '0 4px 14px rgba(23,84,39,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Calendar size={18} />
                  Book Doctor Consultation
                </Link>
              </div>
            </div>

            {/* Doctor Photo Showcase */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '24px',
                  padding: '36px 40px',
                  boxShadow: '0 16px 40px rgba(23,84,39,0.1)',
                  textAlign: 'center',
                  width: 'min(360px, 90vw)',
                }}
              >
                <div
                  style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    background: '#eef4ea',
                    border: '3px solid #2e7d3a',
                    margin: '0 auto 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Image
                    src="/assets/logo.png"
                    alt="Dr. Name - OM Clinic"
                    width={100}
                    height={100}
                    style={{ borderRadius: '50%' }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-cinzel), serif',
                    fontWeight: 700,
                    fontSize: '22px',
                    color: '#175427',
                  }}
                >
                  Dr. [Name]
                </div>
                <div style={{ fontSize: '14px', color: '#7a5b28', fontWeight: 500, marginTop: '4px' }}>
                  BHMS · Senior Homeopath
                </div>
                <div style={{ fontSize: '13px', color: '#6d7268', marginTop: '12px' }}>
                  OM Clinic · Bodeli, Gujarat
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clinical Highlights Grid */}
        <section style={{ maxWidth: '1280px', margin: '60px auto', padding: '0 20px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {highlights.map((h, i) => (
              <div
                key={i}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '16px',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '12px',
                    background: '#eef4ea',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {h.icon}
                </div>
                <div style={{ fontWeight: 600, fontSize: '18px', color: '#22302a' }}>{h.title}</div>
                <div style={{ fontSize: '14.5px', color: '#4b5850', lineHeight: 1.6 }}>{h.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Treatment Philosophy Section */}
        <section
          style={{
            background: '#ffffff',
            borderTop: '1px solid #e9e7dc',
            borderBottom: '1px solid #e9e7dc',
            padding: '60px 20px',
          }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div
                style={{
                  fontSize: '12.5px',
                  letterSpacing: '0.28em',
                  color: '#7a5b28',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: '8px',
                }}
              >
                Our Philosophy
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
                Care · Cure · Compassion
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
              }}
            >
              {pillars.map((p, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#fbfaf6',
                    border: '1px solid #e9e7dc',
                    borderRadius: '16px',
                    padding: '28px',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'var(--font-cinzel), serif',
                      fontWeight: 700,
                      fontSize: '18px',
                      color: '#175427',
                      margin: '0 0 12px',
                    }}
                  >
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '14.5px', color: '#4b5850', lineHeight: 1.7, margin: 0 }}>
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
