'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { MapPin, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function VisitPage() {
  const [formState, setFormState] = useState({ name: '', phone: '', query: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name.trim() && formState.phone.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div style={{ fontFamily: 'var(--font-jost), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Visit Hero Header */}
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
              Clinic Location &amp; Contact
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(30px, 4vw, 46px)',
                color: '#175427',
                margin: '0 0 14px',
              }}
            >
              Visit OM Clinic Bodeli
            </h1>
            <p style={{ fontSize: '17px', color: '#4b5850', lineHeight: 1.65, margin: 0 }}>
              Conveniently located in Bodeli for in-person consultation, prescription pick-up, and family
              health assistance.
            </p>
          </div>
        </section>

        <section style={{ maxWidth: '1280px', margin: '50px auto 70px', padding: '0 20px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '30px',
            }}
          >
            {/* Location & Timings Card */}
            <div
              style={{
                background: '#ffffff',
                border: '1px solid #e9e7dc',
                borderRadius: '20px',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: '24px',
                  color: '#175427',
                  margin: 0,
                }}
              >
                Clinic Address &amp; Hours
              </h2>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: '#eef4ea',
                    color: '#1e5c30',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#22302a' }}>
                    Address
                  </div>
                  <div style={{ fontSize: '15px', color: '#4b5850', marginTop: '4px', lineHeight: 1.6 }}>
                    OM Clinic, Bodeli Main Road
                    <br />
                    Bodeli, Chhota Udaipur, Gujarat, India
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: '#eef4ea',
                    color: '#1e5c30',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Clock size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#22302a' }}>
                    Operating Hours
                  </div>
                  <div style={{ fontSize: '15px', color: '#4b5850', marginTop: '4px', lineHeight: 1.6 }}>
                    <b>Mon – Sat:</b> 9:30 AM – 12:30 PM &amp; 5:30 PM – 8:00 PM
                    <br />
                    <span style={{ color: '#7a5b28' }}>
                      <b>Sunday:</b> Closed
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: '#eef4ea',
                    color: '#1e5c30',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#22302a' }}>
                    Phone &amp; WhatsApp
                  </div>
                  <div style={{ fontSize: '15px', color: '#4b5850', marginTop: '4px' }}>
                    <a
                      href="tel:+910000000000"
                      style={{ color: '#1e5c30', fontWeight: 600, fontSize: '16px' }}
                    >
                      +91 00000 00000
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Inquiry Form Card */}
            <div
              style={{
                background: '#ffffff',
                border: '1px solid #e9e7dc',
                borderRadius: '20px',
                padding: '32px',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: '24px',
                  color: '#175427',
                  margin: '0 0 10px',
                }}
              >
                Send Us a Question
              </h2>
              <p style={{ color: '#6d7268', fontSize: '14.5px', margin: '0 0 20px' }}>
                Have a question about homeopathic remedies or clinic timings? Send us a quick message.
              </p>

              {submitted ? (
                <div
                  style={{
                    background: '#eef4ea',
                    border: '1px solid #2e7d3a',
                    borderRadius: '14px',
                    padding: '24px',
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle2 size={42} color="#1e5c30" style={{ margin: '0 auto 12px' }} />
                  <div
                    style={{
                      fontFamily: 'var(--font-cinzel), serif',
                      fontWeight: 700,
                      fontSize: '20px',
                      color: '#175427',
                    }}
                  >
                    Question Received
                  </div>
                  <p style={{ fontSize: '14.5px', color: '#4b5850', marginTop: '6px' }}>
                    Thank you {formState.name}! Our clinic team will respond to your phone number via
                    WhatsApp shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: '', phone: '', query: '' });
                    }}
                    style={{
                      background: '#1e5c30',
                      color: '#f6f5ef',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '999px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      marginTop: '14px',
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Your Name *
                    <input
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      style={{
                        border: '1.5px solid #d9d6c8',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        fontFamily: 'var(--font-jost), sans-serif',
                        fontSize: '15px',
                        background: '#fbfaf6',
                      }}
                    />
                  </label>

                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Phone / WhatsApp Number *
                    <input
                      required
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="10-digit phone number"
                      style={{
                        border: '1.5px solid #d9d6c8',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        fontFamily: 'var(--font-jost), sans-serif',
                        fontSize: '15px',
                        background: '#fbfaf6',
                      }}
                    />
                  </label>

                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Question / Message *
                    <textarea
                      required
                      rows={4}
                      value={formState.query}
                      onChange={(e) => setFormState({ ...formState, query: e.target.value })}
                      placeholder="Type your question here…"
                      style={{
                        border: '1.5px solid #d9d6c8',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        fontFamily: 'var(--font-jost), sans-serif',
                        fontSize: '15px',
                        background: '#fbfaf6',
                        resize: 'vertical',
                      }}
                    />
                  </label>

                  <button
                    type="submit"
                    style={{
                      background: '#1e5c30',
                      color: '#f6f5ef',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '14px',
                      fontFamily: 'var(--font-jost), sans-serif',
                      fontWeight: 500,
                      fontSize: '16px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      marginTop: '6px',
                      boxShadow: '0 4px 12px rgba(23,84,39,0.2)',
                    }}
                  >
                    <Send size={18} />
                    Submit Question
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
