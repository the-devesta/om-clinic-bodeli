'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        width: '100%',
        maxWidth: '1280px',
        margin: '40px auto 32px',
        padding: '0 16px',
      }}
    >
      <div
        style={{
          background: '#12301c',
          color: '#9db3a4',
          border: '1px solid #2b4a35',
          borderRadius: '28px',
          overflow: 'hidden',
          boxShadow: '0 16px 40px rgba(18,48,28,0.25)',
        }}
      >
        <div
          style={{
            padding: '48px 32px 32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
          }}
        >
          {/* Brand & Mission */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <Image
                src="/assets/logo.png"
                alt="OM Clinic Logo"
                width={48}
                height={48}
                style={{
                  width: '48px',
                  height: '48px',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  borderRadius: '12px',
                  background: '#fff',
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-cinzel), serif',
                    fontWeight: 700,
                    fontSize: '18px',
                    color: '#e9efe6',
                    letterSpacing: '0.05em',
                  }}
                >
                  OM CLINIC
                </div>
                <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#7a9e85' }}>
                  HOMEOPATHY · BODELI
                </div>
              </div>
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#9db3a4', margin: 0 }}>
              Providing gentle, holistic, and individualised homeopathic care for chronic and acute
              health conditions in Bodeli, Chhota Udaipur, Gujarat.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: '15px',
                color: '#e9efe6',
                marginBottom: '16px',
                letterSpacing: '0.05em',
              }}
            >
              QUICK LINKS
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                fontSize: '14px',
              }}
            >
              <Link href="/" style={{ color: '#c9d8cc' }}>
                Home
              </Link>
              <Link href="/book" style={{ color: '#c9d8cc' }}>
                Book Appointment
              </Link>
              <Link href="/doctor" style={{ color: '#c9d8cc' }}>
                Doctor Profile &amp; Philosophy
              </Link>
              <Link href="/treatments" style={{ color: '#c9d8cc' }}>
                Treatments &amp; Conditions
              </Link>
              <Link href="/visit" style={{ color: '#c9d8cc' }}>
                Visit Clinic &amp; Timings
              </Link>
              <Link href="/my-booking" style={{ color: '#c9d8cc' }}>
                Track Patient Booking
              </Link>
            </div>
          </div>

          {/* Timings */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: '15px',
                color: '#e9efe6',
                marginBottom: '16px',
                letterSpacing: '0.05em',
              }}
            >
              CLINIC TIMINGS
            </div>
            <div style={{ fontSize: '14px', lineHeight: 1.7, color: '#c9d8cc' }}>
              <div>
                <b style={{ color: '#e9efe6' }}>Monday – Saturday:</b>
              </div>
              <div>Morning: 9:30 AM – 12:30 PM</div>
              <div>Evening: 5:30 PM – 8:00 PM</div>
              <div style={{ marginTop: '8px', color: '#e0b475' }}>
                <b>Sunday:</b> Closed
              </div>
            </div>
          </div>

          {/* Contact & Location */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: '15px',
                color: '#e9efe6',
                marginBottom: '16px',
                letterSpacing: '0.05em',
              }}
            >
              LOCATION &amp; CONTACT
            </div>
            <div style={{ fontSize: '14px', lineHeight: 1.7, color: '#c9d8cc' }}>
              <div>OM Clinic, Main Road</div>
              <div>Bodeli, Chhota Udaipur, Gujarat</div>
              <div style={{ marginTop: '10px' }}>
                <b>Phone / WhatsApp:</b>
              </div>
              <a href="tel:+910000000000" style={{ color: '#3fae52', fontWeight: 500 }}>
                +91 00000 00000
              </a>
              <div style={{ marginTop: '6px', fontSize: '13px', color: '#7a9e85' }}>
                Website: omclinicbodeli.com
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid #1f422b',
            padding: '18px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '13px',
            color: '#7a9e85',
            background: '#0d2415',
          }}
        >
          <div>© {new Date().getFullYear()} OM Clinic Bodeli. All rights reserved.</div>
          <div>Care · Cure · Compassion · omclinicbodeli.com</div>
        </div>
      </div>
    </footer>
  );
}
