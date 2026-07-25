'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Search,
  LogOut,
  Plus,
  MessageSquare,
  Trash2,
  X,
  RefreshCw,
} from 'lucide-react';
import { Appointment } from '@/lib/db';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New appointment form state
  const [newPatient, setNewPatient] = useState({
    patientName: '',
    phone: '',
    age: '',
    type: 'visit' as 'meet' | 'call' | 'visit' | 'message',
    when: 'Today · 10:30 AM',
    fee: '200',
    payMode: 'clinic' as 'online' | 'clinic',
    note: '',
  });

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/appointments?status=${filterStatus}&query=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (e) {
      console.error('Error fetching appointments:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [filterStatus, searchQuery]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const handleStatusChange = async (
    bookingId: string,
    newStatus: 'Confirmed' | 'Completed' | 'Cancelled'
  ) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, status: newStatus }),
      });
      if (res.ok) {
        fetchAppointments();
      }
    } catch (e) {
      console.error('Failed to update status:', e);
    }
  };

  const handleDelete = async (bookingId: string) => {
    if (!confirm(`Are you sure you want to delete booking ${bookingId}?`)) return;
    try {
      await fetch(`/api/appointments?bookingId=${bookingId}`, { method: 'DELETE' });
      fetchAppointments();
    } catch (e) {
      console.error('Failed to delete appointment:', e);
    }
  };

  const handleAddAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.patientName || !newPatient.phone) return;

    try {
      const modeTitles: Record<string, string> = {
        meet: 'Google Meet Video',
        call: 'Voice Call',
        visit: 'Clinic Visit',
        message: 'Message Assistance',
      };

      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: newPatient.patientName,
          age: newPatient.age,
          phone: newPatient.phone,
          type: newPatient.type,
          typeTitle: modeTitles[newPatient.type] || 'Clinic Visit',
          when: newPatient.when,
          fee: Number(newPatient.fee),
          payMode: newPatient.payMode,
          status: 'Confirmed',
          note: newPatient.note,
        }),
      });

      if (res.ok) {
        setShowAddModal(false);
        setNewPatient({
          patientName: '',
          phone: '',
          age: '',
          type: 'visit',
          when: 'Today · 10:30 AM',
          fee: '200',
          payMode: 'clinic',
          note: '',
        });
        fetchAppointments();
      }
    } catch (e) {
      console.error('Error adding appointment:', e);
    }
  };

  // Metric Stats Calculation
  const totalCount = appointments.length;
  const todayCount = appointments.filter((a) => a.when.includes('Today')).length;
  const totalRevenue = appointments.reduce((acc, curr) => acc + (curr.fee || 0), 0);
  const pendingCount = appointments.filter((a) => a.status === 'Confirmed').length;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f6f5ef',
        fontFamily: 'var(--font-jakarta), sans-serif',
        color: '#22302a',
      }}
    >
      {/* Admin Top Navigation Bar */}
      <header
        style={{
          background: '#12301c',
          color: '#ffffff',
          padding: '14px 24px',
          borderBottom: '1px solid #2b4a35',
          position: 'sticky',
          top: 0,
          zIndex: 40,
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Image
              src="/assets/logo.png"
              alt="OM Clinic"
              width={42}
              height={42}
              style={{ borderRadius: '8px', background: '#fff' }}
            />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  fontWeight: 700,
                  fontSize: '18px',
                  letterSpacing: '0.04em',
                }}
              >
                OM CLINIC ADMIN
              </div>
              <div style={{ fontSize: '11px', color: '#9db3a4', letterSpacing: '0.15em' }}>
                APPOINTMENT CONTROL PANEL
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '13.5px', color: '#9db3a4' }}>admin@omclinicbodeli.com</span>
            <button
              onClick={handleLogout}
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                padding: '8px 14px',
                fontSize: '13.5px',
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '30px auto', padding: '0 20px' }}>
        {/* Metric Cards Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '18px',
            marginBottom: '30px',
          }}
        >
          <div style={{ background: '#ffffff', border: '1px solid #e9e7dc', borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6d7268' }}>
              <span style={{ fontSize: '13.5px', fontWeight: 500 }}>Total Bookings</span>
              <Users size={20} color="#1e5c30" />
            </div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: '#175427', marginTop: '8px' }}>
              {totalCount}
            </div>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid #e9e7dc', borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6d7268' }}>
              <span style={{ fontSize: '13.5px', fontWeight: 500 }}>Today&apos;s Appointments</span>
              <Calendar size={20} color="#1e5c30" />
            </div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: '#175427', marginTop: '8px' }}>
              {todayCount}
            </div>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid #e9e7dc', borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6d7268' }}>
              <span style={{ fontSize: '13.5px', fontWeight: 500 }}>Pending Consultations</span>
              <Clock size={20} color="#7a5b28" />
            </div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: '#7a5b28', marginTop: '8px' }}>
              {pendingCount}
            </div>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid #e9e7dc', borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6d7268' }}>
              <span style={{ fontSize: '13.5px', fontWeight: 500 }}>Estimated Revenue</span>
              <DollarSign size={20} color="#1e5c30" />
            </div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: '#175427', marginTop: '8px' }}>
              ₹{totalRevenue}
            </div>
          </div>
        </div>

        {/* Controls Bar (Filter + Search + Add) */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e9e7dc',
            borderRadius: '16px',
            padding: '18px 20px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          {/* Status Tabs */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {['All', 'Confirmed', 'Completed', 'Cancelled'].map((tab) => {
              const active = filterStatus === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilterStatus(tab)}
                  style={{
                    background: active ? '#1e5c30' : '#f6f5ef',
                    color: active ? '#f6f5ef' : '#4b5850',
                    border: `1px solid ${active ? '#1e5c30' : '#e4e2d6'}`,
                    padding: '8px 16px',
                    borderRadius: '999px',
                    fontSize: '13.5px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search & Actions */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '240px' }}>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient, phone..."
                style={{
                  width: '100%',
                  border: '1.5px solid #d9d6c8',
                  borderRadius: '10px',
                  padding: '9px 12px 9px 34px',
                  fontSize: '14px',
                  background: '#fbfaf6',
                }}
              />
              <Search
                size={16}
                color="#6d7268"
                style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
              />
            </div>

            <button
              onClick={fetchAppointments}
              style={{
                background: '#fbfaf6',
                border: '1px solid #d9d6c8',
                color: '#4b5850',
                padding: '9px 14px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
              }}
            >
              <RefreshCw size={15} />
              Refresh
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              style={{
                background: '#1e5c30',
                color: '#ffffff',
                border: 'none',
                padding: '9px 18px',
                borderRadius: '10px',
                fontWeight: 500,
                fontSize: '14px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Plus size={16} />
              Add Walk-in Booking
            </button>
          </div>
        </div>

        {/* Appointments Table */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e9e7dc',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 4px 14px rgba(23,84,39,0.04)',
          }}
        >
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#fbfaf6', borderBottom: '1px solid #e4e2d6', color: '#6d7268', fontSize: '13px' }}>
                  <th style={{ padding: '14px 18px' }}>Booking ID</th>
                  <th style={{ padding: '14px 18px' }}>Patient</th>
                  <th style={{ padding: '14px 18px' }}>Phone / WhatsApp</th>
                  <th style={{ padding: '14px 18px' }}>Mode</th>
                  <th style={{ padding: '14px 18px' }}>Scheduled Time</th>
                  <th style={{ padding: '14px 18px' }}>Fee / Payment</th>
                  <th style={{ padding: '14px 18px' }}>Status</th>
                  <th style={{ padding: '14px 18px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} style={{ padding: '30px', textAlign: 'center', color: '#6d7268' }}>
                      Loading appointments...
                    </td>
                  </tr>
                ) : appointments.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ padding: '30px', textAlign: 'center', color: '#6d7268' }}>
                      No appointments found matching your search.
                    </td>
                  </tr>
                ) : (
                  appointments.map((app) => {
                    const statusColors: Record<string, { bg: string; fg: string }> = {
                      Confirmed: { bg: '#eef4ea', fg: '#1e5c30' },
                      Completed: { bg: '#eef2ff', fg: '#3730a3' },
                      Cancelled: { bg: '#fdf2f2', fg: '#9b1c1c' },
                    };
                    const badge = statusColors[app.status] || statusColors.Confirmed;

                    return (
                      <tr key={app.bookingId} style={{ borderBottom: '1px solid #e9e7dc' }}>
                        <td style={{ padding: '14px 18px', fontWeight: 600, color: '#175427' }}>
                          {app.bookingId}
                        </td>
                        <td style={{ padding: '14px 18px' }}>
                          <div style={{ fontWeight: 600, color: '#22302a' }}>{app.patientName}</div>
                          {app.age && <div style={{ fontSize: '12.5px', color: '#6d7268' }}>Age: {app.age}</div>}
                        </td>
                        <td style={{ padding: '14px 18px', fontWeight: 500, color: '#4b5850' }}>
                          {app.phone}
                        </td>
                        <td style={{ padding: '14px 18px', color: '#4b5850' }}>
                          {app.typeTitle || app.type}
                        </td>
                        <td style={{ padding: '14px 18px', color: '#4b5850' }}>{app.when}</td>
                        <td style={{ padding: '14px 18px' }}>
                          <div style={{ fontWeight: 600, color: '#22302a' }}>₹{app.fee}</div>
                          <div style={{ fontSize: '12px', color: '#6d7268', textTransform: 'capitalize' }}>
                            {app.payMode === 'online' ? 'Razorpay Online' : 'Pay at Clinic'}
                          </div>
                        </td>
                        <td style={{ padding: '14px 18px' }}>
                          <select
                            value={app.status}
                            onChange={(e) =>
                              handleStatusChange(
                                app.bookingId,
                                e.target.value as 'Confirmed' | 'Completed' | 'Cancelled'
                              )
                            }
                            style={{
                              background: badge.bg,
                              color: badge.fg,
                              border: `1px solid ${badge.fg}40`,
                              padding: '5px 10px',
                              borderRadius: '8px',
                              fontWeight: 600,
                              fontSize: '12.5px',
                              cursor: 'pointer',
                            }}
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                            <a
                              href={`https://wa.me/91${app.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                                `Hello ${app.patientName}, your appointment ${app.bookingId} at OM Clinic Bodeli is scheduled for ${app.when}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Send WhatsApp Reminder"
                              style={{
                                background: '#25a04a',
                                color: '#ffffff',
                                border: 'none',
                                padding: '6px 10px',
                                borderRadius: '6px',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '12.5px',
                              }}
                            >
                              <MessageSquare size={14} />
                            </a>
                            <button
                              onClick={() => handleDelete(app.bookingId)}
                              title="Delete Booking"
                              style={{
                                background: '#fdf2f2',
                                color: '#9b1c1c',
                                border: '1px solid #f8b4b4',
                                padding: '6px 8px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                              }}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Walk-in Appointment Modal */}
      {showAddModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '28px',
              maxWidth: '500px',
              width: '100%',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '20px', color: '#175427', margin: 0 }}>
                Add Walk-in Appointment
              </h3>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6d7268' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddAppointment} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Patient Full Name *
                <input
                  required
                  value={newPatient.patientName}
                  onChange={(e) => setNewPatient({ ...newPatient, patientName: e.target.value })}
                  placeholder="e.g. Ramesh Patel"
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                />
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Phone Number *
                  <input
                    required
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                    placeholder="10-digit number"
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                  />
                </label>
                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Age
                  <input
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
                    placeholder="e.g. 38"
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Consultation Mode
                  <select
                    value={newPatient.type}
                    onChange={(e) => setNewPatient({ ...newPatient, type: e.target.value as any })}
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                  >
                    <option value="visit">Clinic Visit (₹200)</option>
                    <option value="meet">Google Meet Video (₹400)</option>
                    <option value="call">Voice Call (₹250)</option>
                    <option value="message">Message Assistance (₹150)</option>
                  </select>
                </label>

                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Scheduled Time
                  <input
                    value={newPatient.when}
                    onChange={(e) => setNewPatient({ ...newPatient, when: e.target.value })}
                    placeholder="e.g. Today · 11:30 AM"
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Fee Amount (₹)
                  <input
                    value={newPatient.fee}
                    onChange={(e) => setNewPatient({ ...newPatient, fee: e.target.value })}
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                  />
                </label>

                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Payment Mode
                  <select
                    value={newPatient.payMode}
                    onChange={(e) => setNewPatient({ ...newPatient, payMode: e.target.value as any })}
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                  >
                    <option value="clinic">Pay at Clinic</option>
                    <option value="online">Online Razorpay</option>
                  </select>
                </label>
              </div>

              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Notes / Symptoms
                <textarea
                  rows={2}
                  value={newPatient.note}
                  onChange={(e) => setNewPatient({ ...newPatient, note: e.target.value })}
                  placeholder="Optional patient notes..."
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                />
              </label>

              <button
                type="submit"
                style={{
                  background: '#1e5c30',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '13px',
                  fontWeight: 600,
                  fontSize: '15px',
                  cursor: 'pointer',
                  marginTop: '8px',
                }}
              >
                Create Walk-in Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
