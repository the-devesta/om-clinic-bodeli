'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="top"
      style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '56px 20px 40px',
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
          }}
        >
          Homeopathy · Bodeli, Gujarat
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-cinzel), serif',
            fontWeight: 700,
            fontSize: 'clamp(32px, 4.5vw, 52px)',
            lineHeight: 1.12,
            color: '#175427',
            margin: '14px 0 18px',
          }}
        >
          Care · Cure · Compassion, now a tap away
        </h1>

        <p
          style={{
            fontSize: '17px',
            lineHeight: 1.65,
            color: '#4b5850',
            margin: '0 0 28px',
            maxWidth: '560px',
          }}
        >
          Consult our homeopathy doctor the way that suits you — video call, phone call, a
          clinic visit, or simple message assistance. Pay securely online and get every update
          on WhatsApp.
        </p>

        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <Link
            href="/book"
            style={{
              background: '#1e5c30',
              color: '#f6f5ef',
              padding: '15px 30px',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '16.5px',
              boxShadow: '0 6px 16px rgba(23,84,39,0.3)',
              transition: 'background 0.2s ease',
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = '#175427')}
            onMouseOut={(e) => (e.currentTarget.style.background = '#1e5c30')}
          >
            Book an appointment
          </Link>

          <a
            href="https://wa.me/910000000000"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: '1.5px solid #2e7d3a',
              color: '#1e5c30',
              padding: '15px 26px',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '16.5px',
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              transition: 'background 0.2s ease',
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = '#eef4ea')}
            onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <span
              style={{
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                background: '#3fae52',
                display: 'inline-block',
              }}
            />
            WhatsApp us
          </a>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '26px',
            flexWrap: 'wrap',
            marginTop: '34px',
            fontSize: '13.5px',
            color: '#6d7268',
            fontWeight: 500,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#2e7d3a',
              }}
            />
            Secure payments · Razorpay
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#2e7d3a',
              }}
            />
            WhatsApp reminders
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#2e7d3a',
              }}
            />
            AI assistant, 24×7
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '34px 40px',
            boxShadow: '0 16px 40px rgba(23,84,39,0.12)',
            border: '1px solid #e9e7dc',
          }}
        >
          <Image
            src="/assets/logo.png"
            alt="OM Clinic — Care Cure Compassion — Homeopathy"
            width={340}
            height={340}
            priority
            style={{
              width: 'min(340px, 64vw)',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>
      </div>
    </section>
  );
}
