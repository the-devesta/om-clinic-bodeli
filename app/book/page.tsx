import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingSection';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Appointment — OM Clinic Homeopathy Bodeli',
  description:
    'Book online or clinic appointment with homeopathy doctor in Bodeli, Gujarat. Google Meet video call, voice call, clinic visit, or WhatsApp consultation.',
  alternates: {
    canonical: 'https://omclinicbodeli.com/book',
  },
};

export default function BookPage() {
  return (
    <div style={{ fontFamily: 'var(--font-jost), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Booking App Hero Header */}
        <section
          style={{
            background: 'linear-gradient(180deg, #eef4ea 0%, #f6f5ef 100%)',
            padding: '40px 20px 10px',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div
              style={{
                fontSize: '12px',
                letterSpacing: '0.28em',
                color: '#7a5b28',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '8px',
              }}
            >
              Online Appointment Portal
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 42px)',
                color: '#175427',
                margin: '0 0 12px',
              }}
            >
              Book Your Consultation
            </h1>
            <p style={{ fontSize: '16.5px', color: '#4b5850', lineHeight: 1.6, margin: 0 }}>
              Select your preferred consultation mode, pick a date &amp; time slot, and get instant
              confirmation with updates delivered directly to your WhatsApp.
            </p>
          </div>
        </section>

        {/* Core Booking Component */}
        <BookingSection />

        {/* Useful Patient Guidance Notes */}
        <section
          style={{
            maxWidth: '1160px',
            margin: '0 auto 60px',
            padding: '0 20px',
          }}
        >
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e9e7dc',
              borderRadius: '18px',
              padding: '32px',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: '20px',
                color: '#175427',
                margin: '0 0 16px',
              }}
            >
              Important Instructions for Patients
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '20px',
                fontSize: '14.5px',
                color: '#4b5850',
                lineHeight: 1.65,
              }}
            >
              <div>
                <b style={{ color: '#22302a' }}>1. Keep Prior Reports Ready</b>
                <br />
                If you have existing blood reports, skin allergy tests, or previous prescriptions, keep
                them handy to upload or share during consultation.
              </div>
              <div>
                <b style={{ color: '#22302a' }}>2. Video &amp; Voice Calls</b>
                <br />
                Your Google Meet link or call confirmation will arrive on your registered WhatsApp
                number 15 minutes prior to the slot.
              </div>
              <div>
                <b style={{ color: '#22302a' }}>3. Free Rescheduling</b>
                <br />
                You can reschedule or modify your appointment up to 2 hours before the scheduled time by
                contacting clinic support on WhatsApp.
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
