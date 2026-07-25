import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Link from 'next/link';
import Image from 'next/image';
import { getSiteContent } from '@/lib/cms';
import { DEFAULT_DOCTORS } from '@/lib/types';
import { Metadata } from 'next';
import { Calendar, CheckCircle2, ShieldCheck, HeartPulse, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Homeopathy Doctors & Philosophy — OM Clinic Bodeli',
  description:
    'Meet Dr. [Name] and our team of senior homeopathic physicians in Bodeli. Learn about our individualised classical homeopathy healing philosophy.',
};

export const revalidate = 0;

export default function DoctorPage() {
  const content = getSiteContent();
  const doctorsList = content.doctors && content.doctors.length > 0 ? content.doctors : DEFAULT_DOCTORS;

  return (
    <div style={{ fontFamily: 'var(--font-jakarta), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Page Banner */}
        <section
          style={{
            background: 'linear-gradient(180deg, #eef4ea 0%, #f6f5ef 100%)',
            padding: '56px 20px 40px',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div
              style={{
                fontSize: '12px',
                letterSpacing: '0.28em',
                color: '#7a5b28',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '10px',
              }}
            >
              Expert Homeopathic Care · Bodeli, Gujarat
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(32px, 4.5vw, 48px)',
                color: '#175427',
                margin: '0 0 16px',
              }}
            >
              Our Doctors &amp; Healing Philosophy
            </h1>
            <p style={{ fontSize: '17px', color: '#4b5850', lineHeight: 1.65, margin: 0 }}>
              Gentle, non-invasive, and constitutional homeopathy tailored to your body&apos;s natural immunity.
            </p>
          </div>
        </section>

        {/* Doctor Roster Grid */}
        <section style={{ maxWidth: '1280px', margin: '50px auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {doctorsList.map((doc) => (
              <div
                key={doc.id}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '24px',
                  padding: '36px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '36px',
                  alignItems: 'center',
                  boxShadow: '0 12px 30px rgba(23,84,39,0.06)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div
                    style={{
                      width: '260px',
                      height: '280px',
                      borderRadius: '20px',
                      background: '#f6f5ef',
                      border: '2px solid #2e7d3a',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '20px',
                      boxShadow: '0 8px 24px rgba(23,84,39,0.08)',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        width: '130px',
                        height: '130px',
                        borderRadius: '50%',
                        background: '#ffffff',
                        border: '2px solid #2e7d3a',
                        overflow: 'hidden',
                        marginBottom: '14px',
                      }}
                    >
                      <Image
                        src={doc.photoUrl || '/assets/logo.png'}
                        alt={doc.name}
                        width={130}
                        height={130}
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                      />
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-cinzel), serif',
                        fontWeight: 700,
                        fontSize: '18px',
                        color: '#175427',
                      }}
                    >
                      {doc.name}
                    </div>
                    <div style={{ fontSize: '13px', color: '#7a5b28', fontWeight: 600, marginTop: '2px' }}>
                      {doc.degree}
                    </div>
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '12.5px',
                      letterSpacing: '0.2em',
                      color: '#7a5b28',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      marginBottom: '6px',
                    }}
                  >
                    {doc.title}
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-cinzel), serif',
                      fontWeight: 700,
                      fontSize: '28px',
                      color: '#175427',
                      margin: '0 0 14px',
                    }}
                  >
                    {doc.name}, {doc.degree}
                  </h2>

                  <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#4b5850', marginBottom: '20px' }}>
                    {doc.bio}
                  </p>

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
                    {doc.specialties?.map((spec, i) => (
                      <span
                        key={i}
                        style={{
                          background: '#eef4ea',
                          color: '#1e5c30',
                          padding: '8px 16px',
                          borderRadius: '999px',
                          fontSize: '13.5px',
                          fontWeight: 600,
                        }}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/book"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: '#1e5c30',
                      color: '#ffffff',
                      padding: '14px 28px',
                      borderRadius: '999px',
                      fontWeight: 600,
                      fontSize: '15.5px',
                      boxShadow: '0 6px 16px rgba(23,84,39,0.25)',
                    }}
                  >
                    <Calendar size={18} /> Book Appointment with {doc.name.split(' ')[0] || 'Doctor'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3 Pillars of Classical Homeopathy */}
        <section
          style={{
            background: '#fbfaf6',
            borderTop: '1px solid #e9e7dc',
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
                }}
              >
                Core Principles
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: 'clamp(26px, 3.5vw, 36px)',
                  color: '#175427',
                  margin: '4px 0 0',
                }}
              >
                Three Pillars of Classical Homeopathy
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
              }}
            >
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '16px',
                  padding: '28px',
                }}
              >
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#eef4ea', color: '#1e5c30', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <HeartPulse size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '19px', color: '#22302a', margin: '0 0 10px' }}>
                  1. Individualised Care
                </h3>
                <p style={{ fontSize: '14.5px', color: '#6d7268', lineHeight: 1.65, margin: 0 }}>
                  No two patients receive identical prescriptions. Every remedy is selected after analyzing physical symptoms, emotional state, and personal medical history.
                </p>
              </div>

              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '16px',
                  padding: '28px',
                }}
              >
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#eef4ea', color: '#1e5c30', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <ShieldCheck size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '19px', color: '#22302a', margin: '0 0 10px' }}>
                  2. Gentle &amp; Safe Remedies
                </h3>
                <p style={{ fontSize: '14.5px', color: '#6d7268', lineHeight: 1.65, margin: 0 }}>
                  Homeopathic medicines stimulate the body&apos;s self-healing mechanisms gently without causing drug dependency, toxic side effects, or organ stress.
                </p>
              </div>

              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '16px',
                  padding: '28px',
                }}
              >
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#eef4ea', color: '#1e5c30', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Award size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '19px', color: '#22302a', margin: '0 0 10px' }}>
                  3. Root Cause Resolution
                </h3>
                <p style={{ fontSize: '14.5px', color: '#6d7268', lineHeight: 1.65, margin: 0 }}>
                  Rather than suppressing superficial symptoms temporarily, homeopathic constitutional treatment addresses the root cause for lasting relief.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
