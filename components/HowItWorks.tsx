'use client';

import React from 'react';

export default function HowItWorks() {
  const steps = [
    { num: '1', title: 'Choose', desc: 'how you want to consult' },
    { num: '2', title: 'Pick', desc: 'a day and time slot' },
    { num: '3', title: 'Pay securely', desc: 'with UPI or card' },
    { num: '4', title: 'Get confirmed', desc: 'on WhatsApp instantly' },
  ];

  return (
    <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '8px 20px 26px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {steps.map((step) => (
          <div
            key={step.num}
            style={{
              background: '#fff',
              border: '1px solid #e9e7dc',
              borderRadius: '16px',
              padding: '20px 22px',
              display: 'flex',
              gap: '14px',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#eef4ea',
                color: '#1e5c30',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {step.num}
            </span>
            <div style={{ fontSize: '15px', color: '#4b5850' }}>
              <b style={{ color: '#22302a' }}>{step.title}</b> {step.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
