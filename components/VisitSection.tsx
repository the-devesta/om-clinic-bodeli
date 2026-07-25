'use client';

import React from 'react';

export default function VisitSection() {
  const mapsUrl = 'https://maps.app.goo.gl/Vzud4ZUAk2Aeji2G6';

  return (
    <section id="visit" style={{ maxWidth: '1280px', margin: '0 auto', padding: '56px 20px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '28px',
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e9e7dc',
            borderRadius: '18px',
            padding: '30px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-cinzel), serif',
              fontWeight: 700,
              fontSize: '24px',
              color: '#175427',
              margin: '0 0 16px',
            }}
          >
            Visit the clinic
          </h2>

          <div style={{ fontSize: '15.5px', color: '#4b5850', lineHeight: 1.8 }}>
            OM Clinic, Bodeli Main Road
            <br />
            Bodeli, Chhota Udaipur, Gujarat
            <br />
            <br />
            <b style={{ color: '#22302a' }}>Timings</b>
            <br />
            Mon – Sat · 9:30 AM – 12:30 PM &amp; 5:30 – 8:00 PM
            <br />
            Sunday closed
            <br />
            <br />
            <b style={{ color: '#22302a' }}>Phone / WhatsApp</b>
            <br />
            <a href="tel:+910000000000" style={{ color: '#1e5c30', fontWeight: 600 }}>
              +91 00000 00000
            </a>
          </div>
        </div>

        {/* Visual Map / Location Card */}
        <div
          style={{
            background: '#12301c',
            color: '#e9efe6',
            borderRadius: '18px',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            border: '1px solid #2b4a35',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#1e5c30',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#eef4ea"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-cinzel), serif',
              fontSize: '20px',
              fontWeight: 700,
              color: '#e9efe6',
              marginBottom: '8px',
            }}
          >
            Bodeli, Gujarat
          </div>
          <p style={{ color: '#9db3a4', fontSize: '14.5px', maxWidth: '300px', margin: '0 0 20px' }}>
            Conveniently located for patients across Bodeli &amp; Chhota Udaipur region.
          </p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#eef4ea',
              color: '#1e5c30',
              padding: '11px 22px',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '14.5px',
              transition: 'background 0.2s ease',
            }}
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
