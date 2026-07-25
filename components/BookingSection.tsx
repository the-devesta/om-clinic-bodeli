'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';

interface TypeDef {
  id: 'meet' | 'call' | 'visit' | 'message';
  title: string;
  desc: string;
  tag: string;
  fee: number;
}

export default function BookingSection() {
  const [step, setStep] = useState<number>(1);
  const [type, setType] = useState<'meet' | 'call' | 'visit' | 'message' | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [payMode, setPayMode] = useState<'online' | 'clinic' | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [passFee] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fees = useMemo(
    () => ({ meet: 400, call: 250, visit: 200, message: 150 }),
    []
  );

  const typeDefs: TypeDef[] = useMemo(
    () => [
      {
        id: 'meet',
        title: 'Google Meet Video',
        desc: 'Face-to-face video consultation from home.',
        tag: 'LINK SENT ON WHATSAPP',
        fee: fees.meet,
      },
      {
        id: 'call',
        title: 'Voice Call',
        desc: 'The doctor calls you at your chosen time.',
        tag: 'NO INTERNET NEEDED',
        fee: fees.call,
      },
      {
        id: 'visit',
        title: 'Clinic Visit',
        desc: 'Meet the doctor in person at OM Clinic, Bodeli.',
        tag: 'PAY ONLINE OR AT CLINIC',
        fee: fees.visit,
      },
      {
        id: 'message',
        title: 'Message Assistance',
        desc: 'Describe your problem; get the doctor’s reply on WhatsApp.',
        tag: 'REPLY WITHIN 4 WORKING HOURS',
        fee: fees.message,
      },
    ],
    [fees]
  );

  const dayList = useMemo(() => {
    const out = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const isSunday = d.getDay() === 0;
      out.push({
        i,
        closed: isSunday,
        label:
          i === 0 ? 'Today' : i === 1 ? 'Tmrw' : d.toLocaleDateString('en-IN', { weekday: 'short' }),
        sub: isSunday
          ? 'Closed'
          : d.getDate() + ' ' + d.toLocaleDateString('en-IN', { month: 'short' }),
        full: d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }),
      });
    }
    return out;
  }, []);

  const morningSlots = ['09:30', '10:00', '10:30', '11:00', '11:30', '12:00'];
  const eveningSlots = ['17:30', '18:00', '18:30', '19:00', '19:30'];

  const curType = typeDefs.find((t) => t.id === type);
  const fee = curType ? curType.fee : 0;
  const procFee = passFee ? Math.ceil(fee * 0.025) : 0;
  const total = fee + procFee;

  const dayObj = day !== null ? dayList[day] : null;
  const whenTxt =
    type === 'message'
      ? 'Reply within 4 working hours'
      : dayObj && slot
      ? `${dayObj.full} · ${slot}`
      : '—';

  const skipSched = type === 'message';
  const noSlot = day == null || !slot;
  const noDetails = !name.trim() || phone.replace(/\D/g, '').length < 10;

  const stepNames = ['Consultation', 'Schedule', 'Details', 'Payment'];
  const progress = stepNames.map((label, i) => {
    const n = i + 1;
    const cur = step === n && !bookingId;
    const done =
      bookingId || step > n || (skipSched && n === 2 && step > 1);
    return {
      n: done ? '✓' : n,
      label,
      bg: cur ? '#1e5c30' : done ? '#eef4ea' : '#ffffff',
      fg: cur ? '#f6f5ef' : done ? '#1e5c30' : '#9a9d92',
      bd: cur ? '#1e5c30' : done ? '#cfe0c8' : '#e4e2d6',
    };
  });

  const confNotes: Record<string, string> = {
    meet: 'Your Google Meet link will arrive on WhatsApp 15 minutes before the slot. Please keep your recent reports handy.',
    call: `The doctor will call ${phone || 'your number'} at the slot time. Keep your phone reachable.`,
    visit: 'Show your booking ID at the reception. Please arrive 10 minutes early.',
    message:
      'Send your problem details on WhatsApp now — the doctor replies within 4 working hours.',
  };

  const handleConfirm = async (mode: 'online' | 'clinic') => {
    setIsSubmitting(true);
    const d = new Date();
    const id =
      'OM-' +
      String(d.getFullYear()).slice(2) +
      String(d.getMonth() + 1).padStart(2, '0') +
      String(d.getDate()).padStart(2, '0') +
      '-' +
      Math.floor(100 + Math.random() * 900);

    setPayMode(mode);
    setBookingId(id);

    try {
      await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: id,
          patientName: name,
          age,
          phone,
          type: type || 'visit',
          typeTitle: curType ? curType.title : 'Clinic Visit',
          when: whenTxt,
          fee: total,
          payMode: mode,
          status: 'Confirmed',
          note,
        }),
      });
    } catch (e) {
      console.error('Failed to sync booking to API:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRestart = () => {
    setStep(1);
    setType(null);
    setDay(null);
    setSlot(null);
    setName('');
    setAge('');
    setPhone('');
    setNote('');
    setPayMode(null);
    setBookingId(null);
  };

  return (
    <section id="book" style={{ maxWidth: '1280px', margin: '0 auto', padding: '34px 20px 60px' }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-cinzel), serif',
            fontWeight: 700,
            fontSize: 'clamp(26px, 3vw, 34px)',
            color: '#175427',
            margin: 0,
          }}
        >
          Book your appointment
        </h2>
        <p style={{ color: '#6d7268', fontSize: '15.5px', margin: '10px 0 0' }}>
          Takes less than a minute. No account needed.
        </p>
      </div>

      {/* Step Progress Indicators */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '26px',
        }}
      >
        {progress.map((p, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '999px',
              fontSize: '13.5px',
              fontWeight: 500,
              background: p.bg,
              color: p.fg,
              border: `1px solid ${p.bd}`,
              transition: 'all 0.2s ease',
            }}
          >
            <span>{p.n}</span>
            <span>{p.label}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '22px',
          alignItems: 'start',
        }}
      >
        {/* STEP CARD */}
        <div
          style={{
            gridColumn: 'span 1',
            background: '#ffffff',
            border: '1px solid #e9e7dc',
            borderRadius: '18px',
            padding: '28px',
            minHeight: '420px',
          }}
        >
          {/* STEP 1: TYPE */}
          {step === 1 && !bookingId && (
            <div>
              <div style={{ fontWeight: 600, fontSize: '18px', marginBottom: '18px' }}>
                How would you like to consult?
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: '14px',
                }}
              >
                {typeDefs.map((t) => {
                  const isSelected = type === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setType(t.id);
                        setStep(t.id === 'message' ? 3 : 2);
                      }}
                      style={{
                        textAlign: 'left',
                        cursor: 'pointer',
                        background: isSelected ? '#eef4ea' : '#fbfaf6',
                        border: `2px solid ${isSelected ? '#2e7d3a' : '#e4e2d6'}`,
                        borderRadius: '14px',
                        padding: '18px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        minHeight: '44px',
                        fontFamily: 'var(--font-jost), sans-serif',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '10px',
                        }}
                      >
                        <span style={{ fontWeight: 600, fontSize: '16px', color: '#22302a' }}>
                          {t.title}
                        </span>
                        <span
                          style={{
                            fontWeight: 600,
                            fontSize: '15px',
                            color: '#1e5c30',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          ₹{t.fee}
                        </span>
                      </div>
                      <span style={{ fontSize: '13.5px', color: '#6d7268', lineHeight: 1.5 }}>
                        {t.desc}
                      </span>
                      <span
                        style={{
                          fontSize: '12px',
                          color: '#7a5b28',
                          letterSpacing: '0.08em',
                          fontWeight: 500,
                        }}
                      >
                        {t.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: SCHEDULE */}
          {step === 2 && !bookingId && (
            <div>
              <div style={{ fontWeight: 600, fontSize: '18px', marginBottom: '18px' }}>
                Pick a day &amp; time
              </div>

              {/* Day Selector */}
              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '20px',
                }}
              >
                {dayList.map((d) => {
                  const isSelected = day === d.i;
                  return (
                    <button
                      key={d.i}
                      onClick={() => {
                        if (!d.closed) {
                          setDay(d.i);
                          setSlot(null);
                        }
                      }}
                      disabled={d.closed}
                      style={{
                        cursor: d.closed ? 'not-allowed' : 'pointer',
                        minWidth: '74px',
                        minHeight: '44px',
                        padding: '10px 12px',
                        borderRadius: '12px',
                        border: `2px solid ${isSelected ? '#2e7d3a' : '#e4e2d6'}`,
                        background: isSelected ? '#eef4ea' : '#fbfaf6',
                        opacity: d.closed ? 0.45 : 1,
                        fontFamily: 'var(--font-jost), sans-serif',
                        textAlign: 'center',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div style={{ fontWeight: 600, fontSize: '14px', color: '#22302a' }}>
                        {d.label}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6d7268', marginTop: '2px' }}>
                        {d.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Morning Slots */}
              <div
                style={{
                  fontSize: '13px',
                  letterSpacing: '0.14em',
                  color: '#7a5b28',
                  marginBottom: '10px',
                  fontWeight: 600,
                }}
              >
                MORNING · 9:30 – 12:30
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '9px',
                  flexWrap: 'wrap',
                  marginBottom: '18px',
                }}
              >
                {morningSlots.map((s) => {
                  const isSelected = slot === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setSlot(s)}
                      style={{
                        cursor: 'pointer',
                        minHeight: '44px',
                        padding: '10px 16px',
                        borderRadius: '999px',
                        border: `2px solid ${isSelected ? '#2e7d3a' : '#e4e2d6'}`,
                        background: isSelected ? '#eef4ea' : '#fbfaf6',
                        color: '#22302a',
                        fontFamily: 'var(--font-jost), sans-serif',
                        fontSize: '14.5px',
                        fontWeight: 500,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              {/* Evening Slots */}
              <div
                style={{
                  fontSize: '13px',
                  letterSpacing: '0.14em',
                  color: '#7a5b28',
                  marginBottom: '10px',
                  fontWeight: 600,
                }}
              >
                EVENING · 5:30 – 8:00
              </div>
              <div style={{ display: 'flex', gap: '9px', flexWrap: 'wrap' }}>
                {eveningSlots.map((s) => {
                  const isSelected = slot === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setSlot(s)}
                      style={{
                        cursor: 'pointer',
                        minHeight: '44px',
                        padding: '10px 16px',
                        borderRadius: '999px',
                        border: `2px solid ${isSelected ? '#2e7d3a' : '#e4e2d6'}`,
                        background: isSelected ? '#eef4ea' : '#fbfaf6',
                        color: '#22302a',
                        fontFamily: 'var(--font-jost), sans-serif',
                        fontSize: '14.5px',
                        fontWeight: 500,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '26px' }}>
                <button
                  onClick={() => setStep(1)}
                  style={{
                    cursor: 'pointer',
                    background: 'none',
                    border: 'none',
                    color: '#6d7268',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontSize: '15px',
                    minHeight: '44px',
                  }}
                >
                  ← Back
                </button>
                <button
                  onClick={() => {
                    if (!noSlot) setStep(3);
                  }}
                  disabled={noSlot}
                  style={{
                    cursor: noSlot ? 'not-allowed' : 'pointer',
                    marginLeft: 'auto',
                    background: noSlot ? '#b9c4b6' : '#1e5c30',
                    color: '#f6f5ef',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '13px 30px',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontWeight: 500,
                    fontSize: '16px',
                    minHeight: '44px',
                    transition: 'background 0.2s ease',
                  }}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: DETAILS */}
          {step === 3 && !bookingId && (
            <div>
              <div style={{ fontWeight: 600, fontSize: '18px', marginBottom: '18px' }}>
                Patient details
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '14px',
                }}
              >
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '13.5px',
                    color: '#6d7268',
                  }}
                >
                  Full name *
                  <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    placeholder="e.g. Ramesh Patel"
                    style={{
                      border: '1.5px solid #d9d6c8',
                      borderRadius: '10px',
                      padding: '13px 14px',
                      fontFamily: 'var(--font-jost), sans-serif',
                      fontSize: '15.5px',
                      background: '#fbfaf6',
                    }}
                  />
                </label>
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '13.5px',
                    color: '#6d7268',
                  }}
                >
                  Age
                  <input
                    onChange={(e) => setAge(e.target.value)}
                    value={age}
                    placeholder="e.g. 34"
                    inputMode="numeric"
                    style={{
                      border: '1.5px solid #d9d6c8',
                      borderRadius: '10px',
                      padding: '13px 14px',
                      fontFamily: 'var(--font-jost), sans-serif',
                      fontSize: '15.5px',
                      background: '#fbfaf6',
                    }}
                  />
                </label>
              </div>

              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '13.5px',
                  color: '#6d7268',
                  marginTop: '14px',
                }}
              >
                WhatsApp number *{' '}
                <span style={{ fontSize: '12px', color: '#9a9d92' }}>
                  (all updates &amp; links arrive here)
                </span>
                <input
                  onChange={(e) => setPhone(e.target.value)}
                  value={phone}
                  placeholder="10-digit mobile number"
                  inputMode="tel"
                  style={{
                    border: '1.5px solid #d9d6c8',
                    borderRadius: '10px',
                    padding: '13px 14px',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontSize: '15.5px',
                    background: '#fbfaf6',
                  }}
                />
              </label>

              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '13.5px',
                  color: '#6d7268',
                  marginTop: '14px',
                }}
              >
                Describe the problem (optional)
                <textarea
                  onChange={(e) => setNote(e.target.value)}
                  value={note}
                  rows={3}
                  placeholder="Symptoms, since when, any ongoing medicines…"
                  style={{
                    border: '1.5px solid #d9d6c8',
                    borderRadius: '10px',
                    padding: '13px 14px',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontSize: '15.5px',
                    background: '#fbfaf6',
                    resize: 'vertical',
                  }}
                />
              </label>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button
                  onClick={() => setStep(skipSched ? 1 : 2)}
                  style={{
                    cursor: 'pointer',
                    background: 'none',
                    border: 'none',
                    color: '#6d7268',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontSize: '15px',
                    minHeight: '44px',
                  }}
                >
                  ← Back
                </button>
                <button
                  onClick={() => {
                    if (!noDetails) setStep(4);
                  }}
                  disabled={noDetails}
                  style={{
                    cursor: noDetails ? 'not-allowed' : 'pointer',
                    marginLeft: 'auto',
                    background: noDetails ? '#b9c4b6' : '#1e5c30',
                    color: '#f6f5ef',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '13px 30px',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontWeight: 500,
                    fontSize: '16px',
                    minHeight: '44px',
                    transition: 'background 0.2s ease',
                  }}
                >
                  Continue to payment
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: PAYMENT */}
          {step === 4 && !bookingId && (
            <div>
              <div style={{ fontWeight: 600, fontSize: '18px', marginBottom: '18px' }}>
                Payment
              </div>
              <div
                style={{
                  background: '#fbfaf6',
                  border: '1px solid #e9e7dc',
                  borderRadius: '14px',
                  padding: '20px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '15px',
                    color: '#4b5850',
                    padding: '6px 0',
                  }}
                >
                  <span>{curType ? curType.title : '—'} consultation</span>
                  <span>₹{fee}</span>
                </div>
                {procFee > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '15px',
                      color: '#4b5850',
                      padding: '6px 0',
                    }}
                  >
                    <span>Payment processing (2.5%)</span>
                    <span>₹{procFee}</span>
                  </div>
                )}
                <div style={{ height: '1px', background: '#e4e2d6', margin: '10px 0' }} />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 600,
                    fontSize: '17px',
                    color: '#22302a',
                    padding: '4px 0',
                  }}
                >
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                onClick={() => handleConfirm('online')}
                disabled={isSubmitting}
                style={{
                  cursor: 'pointer',
                  width: '100%',
                  marginTop: '18px',
                  background: '#1e5c30',
                  color: '#f6f5ef',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '16px',
                  fontFamily: 'var(--font-jost), sans-serif',
                  fontWeight: 500,
                  fontSize: '16.5px',
                  minHeight: '48px',
                  boxShadow: '0 6px 16px rgba(23,84,39,0.25)',
                  transition: 'background 0.2s ease',
                }}
              >
                {isSubmitting ? 'Processing...' : `Pay ₹${total} securely`}
              </button>

              <div
                style={{
                  textAlign: 'center',
                  fontSize: '12.5px',
                  color: '#9a9d92',
                  marginTop: '10px',
                }}
              >
                UPI · Cards · NetBanking · Wallets — powered by Razorpay
              </div>

              {type === 'visit' && (
                <button
                  onClick={() => handleConfirm('clinic')}
                  disabled={isSubmitting}
                  style={{
                    cursor: 'pointer',
                    width: '100%',
                    marginTop: '14px',
                    background: 'none',
                    border: '1.5px solid #2e7d3a',
                    color: '#1e5c30',
                    borderRadius: '12px',
                    padding: '14px',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontWeight: 500,
                    fontSize: '15.5px',
                    minHeight: '48px',
                    transition: 'background 0.2s ease',
                  }}
                >
                  Reserve now, pay at the clinic
                </button>
              )}

              <div style={{ display: 'flex', gap: '12px', marginTop: '18px' }}>
                <button
                  onClick={() => setStep(3)}
                  style={{
                    cursor: 'pointer',
                    background: 'none',
                    border: 'none',
                    color: '#6d7268',
                    fontFamily: 'var(--font-jost), sans-serif',
                    fontSize: '15px',
                    minHeight: '44px',
                  }}
                >
                  ← Back
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: CONFIRMED */}
          {bookingId && (
            <div>
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <div
                  style={{
                    width: '66px',
                    height: '66px',
                    borderRadius: '50%',
                    background: '#eef4ea',
                    border: '2px solid #2e7d3a',
                    margin: '0 auto 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '14px',
                      borderLeft: '3.5px solid #1e5c30',
                      borderBottom: '3.5px solid #1e5c30',
                      transform: 'rotate(-45deg) translate(2px, -4px)',
                      display: 'block',
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-cinzel), serif',
                    fontWeight: 700,
                    fontSize: '24px',
                    color: '#175427',
                  }}
                >
                  Appointment confirmed
                </div>
                <div style={{ fontSize: '14px', color: '#6d7268', marginTop: '6px' }}>
                  Booking ID
                </div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '19px',
                    letterSpacing: '0.06em',
                    color: '#22302a',
                    marginTop: '2px',
                  }}
                >
                  {bookingId}
                </div>
              </div>

              <div
                style={{
                  background: '#fbfaf6',
                  border: '1px solid #e9e7dc',
                  borderRadius: '14px',
                  padding: '18px 20px',
                  fontSize: '15px',
                  color: '#4b5850',
                  lineHeight: 1.7,
                }}
              >
                <div>
                  <b style={{ color: '#22302a' }}>{name || 'Patient'}</b> ·{' '}
                  {curType ? curType.title : '—'}
                </div>
                <div>{whenTxt}</div>
                <div>
                  {payMode === 'clinic'
                    ? `Pay ₹${total} at the clinic`
                    : `Paid ₹${total} · Razorpay`}
                </div>
              </div>

              <div
                style={{
                  background: '#eef4ea',
                  borderRadius: '14px',
                  padding: '16px 20px',
                  fontSize: '14.5px',
                  color: '#2e5236',
                  lineHeight: 1.65,
                  marginTop: '14px',
                }}
              >
                {type ? confNotes[type] : ''}
              </div>

              <button
                onClick={handleRestart}
                style={{
                  cursor: 'pointer',
                  width: '100%',
                  marginTop: '18px',
                  background: 'none',
                  border: '1.5px solid #d9d6c8',
                  color: '#6d7268',
                  borderRadius: '12px',
                  padding: '13px',
                  fontFamily: 'var(--font-jost), sans-serif',
                  fontSize: '15px',
                  minHeight: '44px',
                  transition: 'all 0.2s ease',
                }}
              >
                Book another appointment
              </button>
            </div>
          )}
        </div>

        {/* SUMMARY SIDEBAR */}
        <div
          style={{
            background: '#12301c',
            color: '#e9efe6',
            borderRadius: '18px',
            padding: '28px',
            position: 'sticky',
            top: '96px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px',
            }}
          >
            <Image
              src="/assets/logo.png"
              alt="OM Clinic"
              width={46}
              height={46}
              style={{
                width: '46px',
                height: '46px',
                objectFit: 'cover',
                objectPosition: 'top',
                borderRadius: '10px',
                background: '#fff',
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: '16px',
                  letterSpacing: '0.05em',
                }}
              >
                OM CLINIC
              </div>
              <div style={{ fontSize: '11px', letterSpacing: '0.24em', color: '#9db3a4' }}>
                HOMEOPATHY · BODELI
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: '12.5px',
              letterSpacing: '0.2em',
              color: '#9db3a4',
              marginBottom: '12px',
              fontWeight: 600,
            }}
          >
            YOUR BOOKING
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <span style={{ color: '#9db3a4' }}>Consultation</span>
              <span style={{ textAlign: 'right' }}>{curType ? curType.title : '—'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <span style={{ color: '#9db3a4' }}>Schedule</span>
              <span style={{ textAlign: 'right' }}>{whenTxt}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <span style={{ color: '#9db3a4' }}>Patient</span>
              <span style={{ textAlign: 'right' }}>
                {name.trim() ? `${name}${age ? ', ' + age : ''}` : '—'}
              </span>
            </div>
            <div style={{ height: '1px', background: '#2b4a35' }} />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 600,
                fontSize: '17px',
              }}
            >
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <div
            style={{
              marginTop: '22px',
              paddingTop: '18px',
              borderTop: '1px solid #2b4a35',
              fontSize: '13px',
              color: '#9db3a4',
              lineHeight: 1.7,
            }}
          >
            Confirmation, reminders and your consultation link arrive on WhatsApp. Cancel or
            reschedule free up to 2 hours before.
          </div>
        </div>
      </div>
    </section>
  );
}
