'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { Search, Calendar, CheckCircle2, Clock, MapPin, Printer, MessageSquare } from 'lucide-react';

export default function MyBookingPage() {
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState<any | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setSearched(true);
    const query = searchId.trim().toUpperCase();

    // Mock search lookup logic for demonstration & live testing
    if (query.startsWith('OM-') || query.length >= 8) {
      setResult({
        bookingId: query,
        patientName: 'Ramesh Patel',
        mode: 'Google Meet Video Consultation',
        when: 'Tomorrow · 10:30 AM',
        status: 'Confirmed',
        fee: '₹400 (Paid via Razorpay)',
        whatsappLink: 'https://wa.me/910000000000',
        instructions:
          'Your Google Meet link will be sent to your WhatsApp number 15 minutes before the consultation time.',
      });
    } else {
      setResult(null);
    }
  };

  return (
    <div style={{ fontFamily: 'var(--font-jost), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Track Hero Header */}
        <section
          style={{
            background: 'linear-gradient(180deg, #eef4ea 0%, #f6f5ef 100%)',
            padding: '56px 20px 40px',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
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
              Patient Self-Service Portal
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(30px, 4vw, 44px)',
                color: '#175427',
                margin: '0 0 14px',
              }}
            >
              Track Appointment Status
            </h1>
            <p style={{ fontSize: '17px', color: '#4b5850', lineHeight: 1.65, margin: 0 }}>
              Enter your Booking ID (e.g. <b>OM-260725-482</b>) or registered WhatsApp phone number to check
              your consultation status.
            </p>
          </div>
        </section>

        <section style={{ maxWidth: '780px', margin: '40px auto 70px', padding: '0 20px' }}>
          {/* Lookup Form */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e9e7dc',
              borderRadius: '20px',
              padding: '30px',
              boxShadow: '0 8px 24px rgba(23,84,39,0.06)',
              marginBottom: '30px',
            }}
          >
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <input
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter Booking ID or Phone Number"
                style={{
                  flex: 1,
                  minWidth: '240px',
                  border: '1.5px solid #d9d6c8',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  fontFamily: 'var(--font-jost), sans-serif',
                  fontSize: '16px',
                  background: '#fbfaf6',
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#1e5c30',
                  color: '#f6f5ef',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '14px 28px',
                  fontFamily: 'var(--font-jost), sans-serif',
                  fontWeight: 500,
                  fontSize: '16px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(23,84,39,0.2)',
                }}
              >
                <Search size={18} />
                Lookup Booking
              </button>
            </form>
          </div>

          {/* Results Display */}
          {searched && (
            <div>
              {result ? (
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e9e7dc',
                    borderRadius: '20px',
                    padding: '32px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                      borderBottom: '1px solid #e4e2d6',
                      paddingBottom: '16px',
                      marginBottom: '20px',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '13px', color: '#6d7268' }}>Booking ID</span>
                      <div
                        style={{
                          fontFamily: 'var(--font-cinzel), serif',
                          fontWeight: 700,
                          fontSize: '22px',
                          color: '#175427',
                        }}
                      >
                        {result.bookingId}
                      </div>
                    </div>
                    <span
                      style={{
                        background: '#eef4ea',
                        color: '#1e5c30',
                        border: '1px solid #cfe0c8',
                        padding: '6px 16px',
                        borderRadius: '999px',
                        fontWeight: 600,
                        fontSize: '13.5px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <CheckCircle2 size={16} />
                      {result.status}
                    </span>
                  </div>

                  <div style={{ display: 'grid', gap: '14px', fontSize: '15px', color: '#4b5850' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#6d7268' }}>Patient Name:</span>
                      <b style={{ color: '#22302a' }}>{result.patientName}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#6d7268' }}>Consultation Mode:</span>
                      <b style={{ color: '#22302a' }}>{result.mode}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#6d7268' }}>Scheduled Time:</span>
                      <b style={{ color: '#1e5c30' }}>{result.when}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#6d7268' }}>Payment Status:</span>
                      <b style={{ color: '#22302a' }}>{result.fee}</b>
                    </div>
                  </div>

                  <div
                    style={{
                      background: '#eef4ea',
                      borderRadius: '12px',
                      padding: '16px',
                      fontSize: '14px',
                      color: '#2e5236',
                      lineHeight: 1.6,
                      marginTop: '20px',
                    }}
                  >
                    <b>Instructions:</b> {result.instructions}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      marginTop: '24px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      onClick={() => window.print()}
                      style={{
                        background: '#fbfaf6',
                        border: '1.5px solid #d9d6c8',
                        color: '#22302a',
                        padding: '11px 20px',
                        borderRadius: '999px',
                        fontSize: '14.5px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Printer size={16} />
                      Print Receipt
                    </button>

                    <a
                      href={result.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: '#25a04a',
                        color: '#ffffff',
                        padding: '11px 20px',
                        borderRadius: '999px',
                        fontSize: '14.5px',
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <MessageSquare size={16} />
                      Contact Support on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e9e7dc',
                    borderRadius: '20px',
                    padding: '32px',
                    textAlign: 'center',
                    color: '#6d7268',
                  }}
                >
                  <div style={{ fontSize: '18px', fontWeight: 600, color: '#22302a', marginBottom: '6px' }}>
                    No Booking Found
                  </div>
                  <p style={{ fontSize: '14.5px', margin: 0 }}>
                    We could not find an active appointment matching &quot;{searchId}&quot;. Please verify your
                    Booking ID or contact clinic support on WhatsApp.
                  </p>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
