'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DoctorItem, DEFAULT_DOCTORS } from '@/lib/types';

interface DoctorProps {
  content?: {
    doctors?: DoctorItem[];
    doctorTitle?: string;
  };
}

export default function DoctorSection({ content }: DoctorProps) {
  const doctorsList = content?.doctors && content.doctors.length > 0 ? content.doctors : DEFAULT_DOCTORS;
  const sectionTitle = content?.doctorTitle || 'Meet Our Doctors';

  return (
    <section
      id="doctor"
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
              marginBottom: '6px',
            }}
          >
            {sectionTitle}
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
            Expert Homeopathy Physicians &amp; Specialists
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
          }}
        >
          {doctorsList.map((doc) => (
            <div
              key={doc.id}
              style={{
                background: '#fbfaf6',
                border: '1px solid #e9e7dc',
                borderRadius: '20px',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 24px rgba(23,84,39,0.05)',
                transition: 'transform 0.2s ease',
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '20px' }}>
                  <div
                    style={{
                      width: '90px',
                      height: '90px',
                      borderRadius: '50%',
                      background: '#ffffff',
                      border: '2px solid #2e7d3a',
                      overflow: 'hidden',
                      flexShrink: 0,
                      position: 'relative',
                    }}
                  >
                    <Image
                      src={doc.photoUrl || '/assets/logo.png'}
                      alt={doc.name}
                      width={90}
                      height={90}
                      style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                    />
                  </div>

                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-cinzel), serif',
                        fontWeight: 700,
                        fontSize: '20px',
                        color: '#175427',
                        margin: '0 0 4px',
                      }}
                    >
                      {doc.name}
                    </h3>
                    <div style={{ fontSize: '13.5px', color: '#7a5b28', fontWeight: 600 }}>
                      {doc.degree}
                    </div>
                    {doc.experienceYears && (
                      <div style={{ fontSize: '12px', color: '#6d7268', marginTop: '2px' }}>
                        {doc.experienceYears}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    color: '#2e7d3a',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  {doc.title}
                </div>

                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.65,
                    color: '#4b5850',
                    margin: '0 0 20px',
                  }}
                >
                  {doc.bio}
                </p>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap',
                    marginBottom: '20px',
                  }}
                >
                  {doc.specialties?.map((spec, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: '#eef4ea',
                        color: '#1e5c30',
                        padding: '6px 12px',
                        borderRadius: '999px',
                        fontSize: '12.5px',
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
                    display: 'block',
                    textAlign: 'center',
                    background: '#1e5c30',
                    color: '#ffffff',
                    padding: '12px',
                    borderRadius: '12px',
                    fontWeight: 600,
                    fontSize: '14.5px',
                    boxShadow: '0 4px 12px rgba(23,84,39,0.2)',
                  }}
                >
                  Book Consultation with {doc.name.split(' ')[0] || 'Doctor'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
