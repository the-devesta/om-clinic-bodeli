'use client';

import React from 'react';
import Image from 'next/image';

export default function DoctorSection() {
  return (
    <section
      id="doctor"
      style={{
        background: '#ffffff',
        borderTop: '1px solid #e9e7dc',
        borderBottom: '1px solid #e9e7dc',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '56px 20px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              width: 'min(360px, 80vw)',
              height: '400px',
              borderRadius: '18px',
              background: '#f6f5ef',
              border: '1px solid #e9e7dc',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              boxShadow: '0 12px 30px rgba(23,84,39,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                background: '#eef4ea',
                border: '2px solid #2e7d3a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
              }}
            >
              <Image
                src="/assets/logo.png"
                alt="OM Clinic Doctor"
                width={90}
                height={90}
                style={{ borderRadius: '50%' }}
              />
            </div>
            <div
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: '20px',
                color: '#175427',
                marginBottom: '4px',
              }}
            >
              OM CLINIC
            </div>
            <div
              style={{
                fontSize: '13px',
                color: '#7a5b28',
                letterSpacing: '0.15em',
                fontWeight: 500,
              }}
            >
              HOMEOPATHY SPECIALIST
            </div>
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: '12.5px',
              letterSpacing: '0.28em',
              color: '#7a5b28',
              textTransform: 'uppercase',
              fontWeight: 500,
            }}
          >
            Your doctor
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-cinzel), serif',
              fontWeight: 700,
              fontSize: 'clamp(24px, 3vw, 32px)',
              color: '#175427',
              margin: '12px 0 14px',
            }}
          >
            Dr. [Name], BHMS
          </h2>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.7,
              color: '#4b5850',
              margin: '0 0 18px',
              maxWidth: '520px',
            }}
          >
            Experienced homeopathy physician practicing in Bodeli, offering constitutional treatment
            for chronic conditions, skin allergies, respiratory concerns, women&apos;s and child care.
            Every treatment is tailored to the individual&apos;s unique physical and emotional health.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              fontSize: '14px',
              color: '#1e5c30',
              fontWeight: 500,
            }}
          >
            <span
              style={{
                background: '#eef4ea',
                padding: '9px 16px',
                borderRadius: '999px',
              }}
            >
              Chronic conditions
            </span>
            <span
              style={{
                background: '#eef4ea',
                padding: '9px 16px',
                borderRadius: '999px',
              }}
            >
              Skin &amp; allergy
            </span>
            <span
              style={{
                background: '#eef4ea',
                padding: '9px 16px',
                borderRadius: '999px',
              }}
            >
              Child care
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
