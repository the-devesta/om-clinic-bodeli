import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Link from 'next/link';
import { Metadata } from 'next';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Stethoscope } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Treatments & Conditions — OM Clinic Homeopathy Bodeli',
  description:
    'Explore homeopathic treatments for skin allergies, asthma, PCOS, arthritis, child immunity, migraines, and chronic diseases at OM Clinic Bodeli.',
  alternates: {
    canonical: 'https://omclinicbodeli.com/treatments',
  },
};

export default function TreatmentsPage() {
  const categories = [
    {
      id: 'skin',
      categoryName: 'Skin & Allergy Care',
      badge: 'HIGH SUCCESS RATE',
      items: [
        {
          name: 'Eczema & Dermatitis',
          symptoms: 'Intense itching, dry scaly patches, skin redness, inflammation.',
          solution:
            'Deep constitutional remedies soothe skin inflammation and target root immune triggers.',
        },
        {
          name: 'Psoriasis',
          symptoms: 'Silver scaly plaques, skin flaking, scalp irritation.',
          solution:
            'Natural immunomodulatory medicines stop rapid skin cell turnover without steroid creams.',
        },
        {
          name: 'Urticaria & Hives',
          symptoms: 'Sudden red itchy welts triggered by food, dust, or weather changes.',
          solution:
            'Reduces histamine sensitivity and builds long-term skin resilience against allergens.',
        },
        {
          name: 'Chronic Acne & Pimples',
          symptoms: 'Painful cystic breakouts, facial scarring, hormonal skin oiliness.',
          solution:
            'Balances internal hormones and purifies metabolic blood toxics naturally.',
        },
      ],
    },
    {
      id: 'chronic',
      categoryName: 'Chronic & Respiratory Diseases',
      badge: 'LONG-TERM RELIEF',
      items: [
        {
          name: 'Asthma & Allergic Bronchitis',
          symptoms: 'Wheezing, shortness of breath, chest tightness, night coughing.',
          solution:
            'Strengthens airway reactivity, reduces dependence on inhalers over time.',
        },
        {
          name: 'Chronic Sinusitis & Rhinitis',
          symptoms: 'Nasal congestion, facial pressure, frequent sneezing, post-nasal drip.',
          solution:
            'Clears sinus passage blockages and desensitizes nasal mucosa to weather changes.',
        },
        {
          name: 'Migraine & Chronic Headaches',
          symptoms: 'Throbbing head pain, nausea, light sensitivity, stress headaches.',
          solution:
            'Addresses vascular and neurological headache triggers for sustainable prevention.',
        },
        {
          name: 'Arthritis & Joint Pain',
          symptoms: 'Joint stiffness, swelling, difficulty walking, knee pain.',
          solution:
            'Reduces joint inflammation, stops cartilage degeneration, and restores mobility.',
        },
      ],
    },
    {
      id: 'women',
      categoryName: "Women's Health",
      badge: 'GENTLE & HARMONIC',
      items: [
        {
          name: 'PCOS / PCOD',
          symptoms: 'Irregular periods, weight gain, facial hair, ovarian cysts.',
          solution:
            'Restores natural hormonal harmony and regularizes ovulatory cycles safely.',
        },
        {
          name: 'Menstrual Irregularities',
          symptoms: 'Painful cramps (dysmenorrhea), heavy flow, delayed cycles.',
          solution:
            'Relieves uterine cramping and regulates menstrual flow rhythm without synthetic hormones.',
        },
        {
          name: 'Thyroid Imbalance',
          symptoms: 'Hypothyroidism, fatigue, unexplained weight changes, hair thinning.',
          solution:
            'Stimulates thyroid gland reactivity and boosts cellular metabolic vigor.',
        },
      ],
    },
    {
      id: 'child',
      categoryName: "Pediatric & Child Health",
      badge: '100% SAFE & GENTLE',
      items: [
        {
          name: 'Recurrent Cold & Cough',
          symptoms: 'Child catches cold with every season change, throat infection.',
          solution:
            'Sweet, easy-to-take pills that naturally build strong childhood immunity.',
        },
        {
          name: 'Tonsillitis & Adenoids',
          symptoms: 'Difficulty swallowing, enlarged throat tonsils, mouth breathing.',
          solution:
            'Avoids painful tonsil surgery through effective homeopathic anti-inflammatory care.',
        },
      ],
    },
  ];

  return (
    <div style={{ fontFamily: 'var(--font-jost), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Treatments Hero Header */}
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
              Specialised Homeopathic Care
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
              Conditions &amp; Treatments
            </h1>
            <p style={{ fontSize: '17px', color: '#4b5850', lineHeight: 1.65, margin: 0 }}>
              Discover how individualized classical homeopathy treats the root causes of chronic skin,
              respiratory, hormonal, and digestive ailments naturally without side effects.
            </p>
          </div>
        </section>

        {/* Categories Section */}
        <section style={{ maxWidth: '1280px', margin: '50px auto 70px', padding: '0 20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
            {categories.map((cat) => (
              <div key={cat.id} id={cat.id}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '20px',
                    borderBottom: '2px solid #e4e2d6',
                    paddingBottom: '12px',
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
                    {cat.categoryName}
                  </h2>
                  <span
                    style={{
                      background: '#eef4ea',
                      color: '#1e5c30',
                      fontSize: '12px',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      padding: '6px 14px',
                      borderRadius: '999px',
                    }}
                  >
                    {cat.badge}
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px',
                  }}
                >
                  {cat.items.map((item, idx) => (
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
                        <h3
                          style={{
                            fontFamily: 'var(--font-cinzel), serif',
                            fontWeight: 700,
                            fontSize: '18px',
                            color: '#22302a',
                            margin: '0 0 10px',
                          }}
                        >
                          {item.name}
                        </h3>
                        <div style={{ fontSize: '13.5px', color: '#6d7268', marginBottom: '12px' }}>
                          <b style={{ color: '#4b5850' }}>Symptoms:</b> {item.symptoms}
                        </div>
                        <div
                          style={{
                            fontSize: '14px',
                            color: '#1e5c30',
                            lineHeight: 1.6,
                            background: '#fbfaf6',
                            padding: '12px',
                            borderRadius: '10px',
                            border: '1px solid #e9e7dc',
                            marginBottom: '18px',
                          }}
                        >
                          <b>Homeopathic Approach:</b> {item.solution}
                        </div>
                      </div>

                      <Link
                        href={`/book?treatment=${encodeURIComponent(item.name)}`}
                        style={{
                          background: '#1e5c30',
                          color: '#f6f5ef',
                          padding: '10px 18px',
                          borderRadius: '999px',
                          fontSize: '14px',
                          fontWeight: 500,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          transition: 'background 0.2s ease',
                          marginTop: 'auto',
                        }}
                      >
                        Consult for {item.name}
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
