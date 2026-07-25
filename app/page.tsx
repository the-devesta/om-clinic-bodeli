import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import HowItWorks from '@/components/HowItWorks';
import DoctorSection from '@/components/DoctorSection';
import VisitSection from '@/components/VisitSection';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Star,
} from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'Years of Clinical Practice', val: '15+' },
    { label: 'Recovered Patients', val: '10,000+' },
    { label: 'Patient Satisfaction', val: '98%' },
    { label: 'Natural Homeopathic Care', val: '100%' },
  ];

  const topConditions = [
    {
      title: 'Skin & Allergy Care',
      desc: 'Eczema, Psoriasis, Urticaria, Hives & Chronic Acne.',
      link: '/treatments#skin',
    },
    {
      title: 'Asthma & Sinusitis',
      desc: 'Allergic Rhinitis, Wheezing, Bronchitis & Recurrent Sneezing.',
      link: '/treatments#chronic',
    },
    {
      title: "Women's Health & PCOS",
      desc: 'Hormonal Imbalance, Irregular Periods & Thyroid Support.',
      link: '/treatments#women',
    },
    {
      title: 'Child Care & Immunity',
      desc: 'Recurrent Cold/Cough, Tonsillitis & Appetite Boost.',
      link: '/treatments#child',
    },
  ];

  const testimonials = [
    {
      name: 'Patel Family (Bodeli)',
      text: 'Dr. [Name] treated my son’s chronic eczema within 3 months. Highly recommended homeopathy clinic in Bodeli!',
      rating: 5,
    },
    {
      name: 'Sunita M. (Chhota Udaipur)',
      text: 'Very smooth video consultation experience. Got medicines prescribed and instructions delivered directly on WhatsApp.',
      rating: 5,
    },
    {
      name: 'Jayeshbhai K. (Vadodara)',
      text: 'My migraine headaches reduced significantly. Great personal care and clear guidance for long-term health.',
      rating: 5,
    },
  ];

  const faqs = [
    {
      q: 'How does online video/voice consultation work?',
      a: 'After selecting your consultation mode and slot on our website, you get instant confirmation on WhatsApp. For video calls, a Google Meet link arrives 15 minutes before your time.',
    },
    {
      q: 'Are homeopathic medicines safe for young children and elderly?',
      a: 'Yes, homeopathic remedies are 100% natural, gentle, and ultra-diluted with zero toxic side effects, making them ideal for infants, children, and elderly patients.',
    },
    {
      q: 'How can I pay for my appointment?',
      a: 'We support all secure online payment methods including UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, and NetBanking via Razorpay. For clinic visits, you can also pay in person.',
    },
    {
      q: 'Can I reschedule or cancel my booking?',
      a: 'Yes! You can reschedule or modify your consultation free of cost up to 2 hours before the appointment by contacting clinic support on WhatsApp.',
    },
  ];

  return (
    <div style={{ fontFamily: 'var(--font-jakarta), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Main Hero Section */}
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
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#7a5b28',
                fontWeight: 600,
                letterSpacing: '0.04em',
              }}
            >
              Homeopathy Clinic · Bodeli, Gujarat
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(34px, 4.5vw, 54px)',
                lineHeight: 1.12,
                color: '#175427',
                margin: '14px 0 18px',
              }}
            >
              Care · Cure · Compassion, <br />
              <span
                style={{
                  fontFamily: 'var(--font-cormorant), serif',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  color: '#2e7d3a',
                }}
              >
                now a tap away
              </span>
            </h1>
            <p
              style={{
                fontSize: '17px',
                lineHeight: 1.68,
                color: '#4b5850',
                margin: '0 0 28px',
                maxWidth: '540px',
              }}
            >
              Consult our expert homeopathy doctor via video call, voice call, clinic visit, or simple
              WhatsApp message assistance. Pay securely online and receive every update on WhatsApp.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link
                href="/book"
                style={{
                  background: '#1e5c30',
                  color: '#f6f5ef',
                  padding: '15px 32px',
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontSize: '16px',
                  boxShadow: '0 6px 16px rgba(23,84,39,0.3)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Calendar size={18} />
                Book an Appointment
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
                  fontSize: '16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '9px',
                }}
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
                WhatsApp Us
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
                <ShieldCheck size={16} color="#2e7d3a" />
                Razorpay Secure Payments
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageCircle size={16} color="#2e7d3a" />
                WhatsApp Reminders
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                background: '#ffffff',
                borderRadius: '24px',
                padding: '36px 40px',
                boxShadow: '0 16px 40px rgba(23,84,39,0.12)',
                border: '1px solid #e9e7dc',
                textAlign: 'center',
              }}
            >
              <Image
                src="/assets/logo.png"
                alt="OM Clinic — Care Cure Compassion"
                width={300}
                height={300}
                priority
                style={{
                  width: 'min(300px, 60vw)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto 16px',
                }}
              />
              <div
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: '22px',
                  color: '#175427',
                  letterSpacing: '0.04em',
                }}
              >
                OM CLINIC
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-cormorant), serif',
                  fontStyle: 'italic',
                  fontSize: '15px',
                  color: '#7a5b28',
                  marginTop: '4px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                }}
              >
                CARE · CURE · COMPASSION
              </div>
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <section
          style={{
            background: '#ffffff',
            borderTop: '1px solid #e9e7dc',
            borderBottom: '1px solid #e9e7dc',
            padding: '32px 20px',
          }}
        >
          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px',
              textAlign: 'center',
            }}
          >
            {stats.map((s, i) => (
              <div key={i}>
                <div
                  style={{
                    fontFamily: 'var(--font-cinzel), serif',
                    fontWeight: 700,
                    fontSize: '34px',
                    color: '#175427',
                  }}
                >
                  {s.val}
                </div>
                <div style={{ fontSize: '13.5px', color: '#6d7268', marginTop: '4px', fontWeight: 500 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works Steps */}
        <HowItWorks />

        {/* Conditions Preview Section */}
        <section style={{ maxWidth: '1280px', margin: '50px auto 60px', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#7a5b28',
                fontWeight: 600,
                marginBottom: '4px',
              }}
            >
              Specialised Natural Healing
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
              Conditions We Treat With Care
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
            }}
          >
            {topConditions.map((c, i) => (
              <div
                key={i}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-cinzel), serif',
                      fontWeight: 700,
                      fontSize: '18px',
                      color: '#22302a',
                      margin: '0 0 10px',
                    }}
                  >
                    {c.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#6d7268', lineHeight: 1.6, margin: '0 0 16px' }}>
                    {c.desc}
                  </p>
                </div>
                <Link
                  href={c.link}
                  style={{
                    color: '#1e5c30',
                    fontWeight: 600,
                    fontSize: '14.5px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  Learn More &amp; Book
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Doctor Section */}
        <DoctorSection />

        {/* Testimonials Section */}
        <section
          style={{
            background: '#fbfaf6',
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
                  marginBottom: '4px',
                }}
              >
                Real Experiences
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
                What Our Patients Say
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
              }}
            >
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e9e7dc',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                      {[...Array(t.rating)].map((_, r) => (
                        <Star key={r} size={16} fill="#7a5b28" color="#7a5b28" />
                      ))}
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-cormorant), serif',
                        fontStyle: 'italic',
                        fontSize: '17px',
                        color: '#4b5850',
                        lineHeight: 1.6,
                        margin: '0 0 16px',
                      }}
                    >
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '14.5px', color: '#175427' }}>
                    {t.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section style={{ maxWidth: '900px', margin: '60px auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#7a5b28',
                fontWeight: 600,
                marginBottom: '4px',
              }}
            >
              Have Questions?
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
              Frequently Asked Questions
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e7dc',
                  borderRadius: '14px',
                  padding: '20px 24px',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '16.5px', color: '#22302a', marginBottom: '8px' }}>
                  {faq.q}
                </div>
                <div style={{ fontSize: '14.5px', color: '#6d7268', lineHeight: 1.65 }}>
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Visit Section */}
        <VisitSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
