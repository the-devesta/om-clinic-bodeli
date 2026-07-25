'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Users,
  Calendar,
  Clock,
  DollarSign,
  Search,
  LogOut,
  Plus,
  MessageSquare,
  Trash2,
  X,
  RefreshCw,
  FileText,
  Layout,
  Upload,
  Save,
  CheckCircle2,
  ExternalLink,
  Edit,
  UserCheck,
  Stethoscope,
} from 'lucide-react';
import { Appointment } from '@/lib/db';
import { SiteContent, CustomPage, DoctorItem } from '@/lib/types';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'appointments' | 'cms' | 'doctors' | 'pages' | 'media'>('appointments');

  // Appointments state
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loadingAppts, setLoadingAppts] = useState(true);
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

  // Site Content CMS state
  const [siteContent, setSiteContent] = useState<Partial<SiteContent>>({});
  const [savingCms, setSavingCms] = useState(false);
  const [cmsSaveSuccess, setCmsSaveSuccess] = useState(false);

  // Multiple Doctors state
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [doctorForm, setDoctorForm] = useState<DoctorItem>({
    id: '',
    name: '',
    degree: '',
    title: '',
    bio: '',
    photoUrl: '/assets/logo.png',
    specialties: [],
    experienceYears: '',
  });
  const [specialtiesInput, setSpecialtiesInput] = useState('');

  // Custom Pages state
  const [customPages, setCustomPages] = useState<CustomPage[]>([]);
  const [showPageModal, setShowPageModal] = useState(false);
  const [pageForm, setPageForm] = useState({
    slug: '',
    title: '',
    metaDescription: '',
    content: '',
    published: true,
  });

  // Media / File Upload state
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Fetch Appointments
  const fetchAppointments = async () => {
    setLoadingAppts(true);
    try {
      const res = await fetch(`/api/appointments?status=${filterStatus}&query=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (e) {
      console.error('Error fetching appointments:', e);
    } finally {
      setLoadingAppts(false);
    }
  };

  // Fetch Site Content
  const fetchSiteContent = async () => {
    try {
      const res = await fetch('/api/cms/content');
      const data = await res.json();
      if (data.success) {
        setSiteContent(data.content);
      }
    } catch (e) {
      console.error('Error fetching site content:', e);
    }
  };

  // Fetch Custom Pages
  const fetchCustomPages = async () => {
    try {
      const res = await fetch('/api/cms/pages');
      const data = await res.json();
      if (data.success) {
        setCustomPages(data.pages);
      }
    } catch (e) {
      console.error('Error fetching custom pages:', e);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchSiteContent();
    fetchCustomPages();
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

  const handleDeleteAppt = async (bookingId: string) => {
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

  // Save Site Content CMS
  const handleSaveCmsContent = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCms(true);
    setCmsSaveSuccess(false);

    try {
      const res = await fetch('/api/cms/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(siteContent),
      });
      const data = await res.json();
      if (data.success) {
        setSiteContent(data.content);
        setCmsSaveSuccess(true);
        setTimeout(() => setCmsSaveSuccess(false), 3000);
      }
    } catch (e) {
      console.error('Error saving CMS content:', e);
    } finally {
      setSavingCms(false);
    }
  };

  // Save Doctor Profile to Roster
  const handleSaveDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorForm.name) return;

    const updatedDoctor: DoctorItem = {
      ...doctorForm,
      id: doctorForm.id || `doc-${Date.now()}`,
      specialties: specialtiesInput.split(',').map((s) => s.trim()).filter(Boolean),
    };

    const currentDoctors = siteContent.doctors || [];
    const idx = currentDoctors.findIndex((d) => d.id === updatedDoctor.id);

    let newDoctors: DoctorItem[] = [];
    if (idx !== -1) {
      newDoctors = [...currentDoctors];
      newDoctors[idx] = updatedDoctor;
    } else {
      newDoctors = [...currentDoctors, updatedDoctor];
    }

    const updatedContent = { ...siteContent, doctors: newDoctors };

    try {
      const res = await fetch('/api/cms/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedContent),
      });
      const data = await res.json();
      if (data.success) {
        setSiteContent(data.content);
        setShowDoctorModal(false);
      }
    } catch (e) {
      console.error('Error saving doctor profile:', e);
    }
  };

  const handleDeleteDoctor = async (id: string) => {
    if (!confirm('Are you sure you want to delete this doctor from the roster?')) return;
    const currentDoctors = siteContent.doctors || [];
    const filtered = currentDoctors.filter((d) => d.id !== id);
    const updatedContent = { ...siteContent, doctors: filtered };

    try {
      const res = await fetch('/api/cms/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedContent),
      });
      const data = await res.json();
      if (data.success) {
        setSiteContent(data.content);
      }
    } catch (e) {
      console.error('Error deleting doctor:', e);
    }
  };

  // Save Custom Page
  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pageForm.title || !pageForm.slug) return;

    try {
      const res = await fetch('/api/cms/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pageForm),
      });
      const data = await res.json();
      if (data.success) {
        setShowPageModal(false);
        setPageForm({ slug: '', title: '', metaDescription: '', content: '', published: true });
        fetchCustomPages();
      }
    } catch (e) {
      console.error('Error saving custom page:', e);
    }
  };

  const handleDeletePage = async (slug: string) => {
    if (!confirm(`Delete dynamic page /p/${slug}?`)) return;
    try {
      await fetch(`/api/cms/pages?slug=${encodeURIComponent(slug)}`, { method: 'DELETE' });
      fetchCustomPages();
    } catch (e) {
      console.error('Error deleting page:', e);
    }
  };

  // Handle File Upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetField?: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        if (targetField === 'doctorPhoto') {
          setDoctorForm((prev) => ({ ...prev, photoUrl: data.url }));
        } else {
          setUploadedUrl(data.url);
        }
      }
    } catch (err) {
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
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
      {/* Admin Top Header */}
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
                OM CLINIC ADMIN PORTAL
              </div>
              <div style={{ fontSize: '11px', color: '#9db3a4', letterSpacing: '0.15em' }}>
                FULL DYNAMIC CMS &amp; MULTI-DOCTOR APPOINTMENTS MANAGER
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

      <main style={{ maxWidth: '1280px', margin: '24px auto', padding: '0 20px' }}>
        {/* Navigation Tabs Bar */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '24px',
            background: '#ffffff',
            padding: '8px',
            borderRadius: '16px',
            border: '1px solid #e9e7dc',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={() => setActiveTab('appointments')}
            style={{
              background: activeTab === 'appointments' ? '#1e5c30' : 'transparent',
              color: activeTab === 'appointments' ? '#ffffff' : '#4b5850',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '14.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <Calendar size={18} />
            Appointments Manager
          </button>

          <button
            onClick={() => setActiveTab('doctors')}
            style={{
              background: activeTab === 'doctors' ? '#1e5c30' : 'transparent',
              color: activeTab === 'doctors' ? '#ffffff' : '#4b5850',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '14.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <Stethoscope size={18} />
            Doctors Roster CMS
          </button>

          <button
            onClick={() => setActiveTab('cms')}
            style={{
              background: activeTab === 'cms' ? '#1e5c30' : 'transparent',
              color: activeTab === 'cms' ? '#ffffff' : '#4b5850',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '14.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <Layout size={18} />
            Website Content CMS
          </button>

          <button
            onClick={() => setActiveTab('pages')}
            style={{
              background: activeTab === 'pages' ? '#1e5c30' : 'transparent',
              color: activeTab === 'pages' ? '#ffffff' : '#4b5850',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '14.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <FileText size={18} />
            Dynamic Custom Pages
          </button>

          <button
            onClick={() => setActiveTab('media')}
            style={{
              background: activeTab === 'media' ? '#1e5c30' : 'transparent',
              color: activeTab === 'media' ? '#ffffff' : '#4b5850',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '14.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <Upload size={18} />
            Media &amp; Firebase Storage
          </button>
        </div>

        {/* TAB 1: APPOINTMENTS MANAGER */}
        {activeTab === 'appointments' && (
          <div>
            {/* Metric Cards Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '18px',
                marginBottom: '24px',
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

            {/* Controls Bar */}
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
                    {loadingAppts ? (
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
                                  onClick={() => handleDeleteAppt(app.bookingId)}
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
          </div>
        )}

        {/* TAB 2: DOCTORS ROSTER CMS */}
        {activeTab === 'doctors' && (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e9e7dc',
              borderRadius: '20px',
              padding: '32px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '22px', color: '#175427', margin: 0 }}>
                  Doctors Roster CMS
                </h2>
                <p style={{ fontSize: '14px', color: '#6d7268', margin: '4px 0 0' }}>
                  Manage multiple doctors, qualifications, photos, and clinical specialties shown on the clinic portal.
                </p>
              </div>

              <button
                onClick={() => {
                  setDoctorForm({
                    id: '',
                    name: '',
                    degree: 'BHMS',
                    title: 'Senior Homeopathy Physician',
                    bio: '',
                    photoUrl: '/assets/logo.png',
                    specialties: [],
                    experienceYears: '10+ Years Experience',
                  });
                  setSpecialtiesInput('');
                  setShowDoctorModal(true);
                }}
                style={{
                  background: '#1e5c30',
                  color: '#ffffff',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Plus size={16} />
                Add New Doctor
              </button>
            </div>

            {/* Doctors Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
              {siteContent.doctors?.map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    background: '#fbfaf6',
                    border: '1px solid #e9e7dc',
                    borderRadius: '16px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                      <Image
                        src={doc.photoUrl || '/assets/logo.png'}
                        alt={doc.name}
                        width={64}
                        height={64}
                        style={{ borderRadius: '50%', objectFit: 'cover', border: '2px solid #2e7d3a' }}
                      />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '18px', color: '#175427' }}>
                          {doc.name}
                        </div>
                        <div style={{ fontSize: '13px', color: '#7a5b28', fontWeight: 600 }}>
                          {doc.degree}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6d7268' }}>{doc.title}</div>
                      </div>
                    </div>

                    <p style={{ fontSize: '14px', color: '#4b5850', lineHeight: 1.6, margin: '0 0 14px' }}>
                      {doc.bio}
                    </p>

                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                      {doc.specialties?.map((spec, i) => (
                        <span key={i} style={{ background: '#eef4ea', color: '#1e5c30', padding: '4px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', borderTop: '1px solid #e9e7dc', paddingTop: '14px' }}>
                    <button
                      onClick={() => {
                        setDoctorForm(doc);
                        setSpecialtiesInput(doc.specialties?.join(', ') || '');
                        setShowDoctorModal(true);
                      }}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #d9d6c8',
                        color: '#4b5850',
                        padding: '7px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '13px',
                      }}
                    >
                      <Edit size={14} /> Edit Profile
                    </button>

                    <button
                      onClick={() => handleDeleteDoctor(doc.id)}
                      style={{
                        background: '#fdf2f2',
                        color: '#9b1c1c',
                        border: '1px solid #f8b4b4',
                        padding: '7px 10px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: WEBSITE CONTENT CMS */}
        {activeTab === 'cms' && (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e9e7dc',
              borderRadius: '20px',
              padding: '32px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '22px', color: '#175427', margin: 0 }}>
                  Website Content CMS Editor
                </h2>
                <p style={{ fontSize: '14px', color: '#6d7268', margin: '4px 0 0' }}>
                  Edit landing page sections, hero text, FAQs, and clinic details dynamically.
                </p>
              </div>

              {cmsSaveSuccess && (
                <div style={{ background: '#eef4ea', color: '#1e5c30', padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} /> Saved Successfully!
                </div>
              )}
            </div>

            <form onSubmit={handleSaveCmsContent} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {/* HERO SECTION */}
              <div style={{ border: '1px solid #e9e7dc', borderRadius: '16px', padding: '24px', background: '#fbfaf6' }}>
                <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '18px', color: '#175427', margin: '0 0 16px' }}>
                  Hero Section
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Hero Subtitle
                    <input
                      value={siteContent.heroSubtitle || ''}
                      onChange={(e) => setSiteContent({ ...siteContent, heroSubtitle: e.target.value })}
                      style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                    />
                  </label>

                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Main Headline
                    <input
                      value={siteContent.heroHeadline || ''}
                      onChange={(e) => setSiteContent({ ...siteContent, heroHeadline: e.target.value })}
                      style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                    />
                  </label>

                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Headline Highlight (Italic)
                    <input
                      value={siteContent.heroHeadlineHighlight || ''}
                      onChange={(e) => setSiteContent({ ...siteContent, heroHeadlineHighlight: e.target.value })}
                      style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                    />
                  </label>
                </div>

                <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '16px' }}>
                  Hero Description Paragraph
                  <textarea
                    rows={3}
                    value={siteContent.heroDescription || ''}
                    onChange={(e) => setSiteContent({ ...siteContent, heroDescription: e.target.value })}
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                  />
                </label>
              </div>

              {/* CLINIC VISIT INFO */}
              <div style={{ border: '1px solid #e9e7dc', borderRadius: '16px', padding: '24px', background: '#fbfaf6' }}>
                <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '18px', color: '#175427', margin: '0 0 16px' }}>
                  Clinic Location &amp; Contact Info
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Clinic Address
                    <input
                      value={siteContent.clinicAddress || ''}
                      onChange={(e) => setSiteContent({ ...siteContent, clinicAddress: e.target.value })}
                      style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                    />
                  </label>

                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Operating Hours
                    <input
                      value={siteContent.clinicTimings || ''}
                      onChange={(e) => setSiteContent({ ...siteContent, clinicTimings: e.target.value })}
                      style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                    />
                  </label>

                  <label style={{ fontSize: '13.5px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Google Maps URL
                    <input
                      value={siteContent.googleMapsUrl || ''}
                      onChange={(e) => setSiteContent({ ...siteContent, googleMapsUrl: e.target.value })}
                      style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingCms}
                style={{
                  background: '#1e5c30',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '16px',
                  fontWeight: 600,
                  fontSize: '16px',
                  cursor: savingCms ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 6px 16px rgba(23,84,39,0.25)',
                }}
              >
                <Save size={18} />
                {savingCms ? 'Saving Changes...' : 'Save All Dynamic CMS Content'}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: DYNAMIC CUSTOM PAGES */}
        {activeTab === 'pages' && (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e9e7dc',
              borderRadius: '20px',
              padding: '32px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '22px', color: '#175427', margin: 0 }}>
                  Dynamic Custom Pages Manager
                </h2>
                <p style={{ fontSize: '14px', color: '#6d7268', margin: '4px 0 0' }}>
                  Create and publish custom pages dynamically (e.g. <code>/p/patient-instructions</code>).
                </p>
              </div>

              <button
                onClick={() => {
                  setPageForm({ slug: '', title: '', metaDescription: '', content: '', published: true });
                  setShowPageModal(true);
                }}
                style={{
                  background: '#1e5c30',
                  color: '#ffffff',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Plus size={16} />
                Create New Page
              </button>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              {customPages.map((page) => (
                <div
                  key={page.slug}
                  style={{
                    background: '#fbfaf6',
                    border: '1px solid #e9e7dc',
                    borderRadius: '14px',
                    padding: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '14px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '17px', color: '#175427' }}>
                      {page.title}
                    </div>
                    <div style={{ fontSize: '13.5px', color: '#6d7268', marginTop: '2px' }}>
                      URL: <code>/p/{page.slug}</code> · Updated {new Date(page.updatedAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <a
                      href={`/p/${page.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: '#eef4ea',
                        color: '#1e5c30',
                        padding: '8px 14px',
                        borderRadius: '8px',
                        fontSize: '13.5px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <ExternalLink size={15} /> View Page
                    </a>
                    <button
                      onClick={() => {
                        setPageForm({
                          slug: page.slug,
                          title: page.title,
                          metaDescription: page.metaDescription,
                          content: page.content,
                          published: page.published,
                        });
                        setShowPageModal(true);
                      }}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #d9d6c8',
                        color: '#4b5850',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '13.5px',
                      }}
                    >
                      <Edit size={15} /> Edit
                    </button>
                    <button
                      onClick={() => handleDeletePage(page.slug)}
                      style={{
                        background: '#fdf2f2',
                        color: '#9b1c1c',
                        border: '1px solid #f8b4b4',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: MEDIA & FIREBASE UPLOADS */}
        {activeTab === 'media' && (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e9e7dc',
              borderRadius: '20px',
              padding: '32px',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '22px', color: '#175427', margin: '0 0 8px' }}>
              Media &amp; Firebase Storage Uploader
            </h2>
            <p style={{ fontSize: '14px', color: '#6d7268', margin: '0 0 24px' }}>
              Upload clinic images, doctor photos, or banners to Firebase Storage / server storage and copy public image URLs into your content.
            </p>

            <div
              style={{
                border: '2px dashed #2e7d3a',
                borderRadius: '16px',
                padding: '40px',
                textAlign: 'center',
                background: '#fbfaf6',
              }}
            >
              <Upload size={40} color="#1e5c30" style={{ margin: '0 auto 12px' }} />
              <div style={{ fontWeight: 600, fontSize: '16px', color: '#22302a', marginBottom: '8px' }}>
                Select Image File to Upload
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                style={{ fontSize: '14px' }}
              />
              {uploading && <div style={{ marginTop: '12px', color: '#1e5c30', fontWeight: 500 }}>Uploading image...</div>}
            </div>

            {uploadedUrl && (
              <div
                style={{
                  marginTop: '24px',
                  background: '#eef4ea',
                  border: '1px solid #cfe0c8',
                  borderRadius: '14px',
                  padding: '20px',
                }}
              >
                <div style={{ fontWeight: 600, color: '#1e5c30', marginBottom: '8px' }}>Image Uploaded Successfully!</div>
                <div style={{ fontSize: '14px', wordBreak: 'break-all', background: '#fff', padding: '10px 14px', borderRadius: '8px', border: '1px solid #d9d6c8' }}>
                  {uploadedUrl}
                </div>
                <div style={{ marginTop: '12px' }}>
                  <img src={uploadedUrl} alt="Uploaded" style={{ maxHeight: '160px', borderRadius: '8px' }} />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Add / Edit Doctor Modal */}
      {showDoctorModal && (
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
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '20px', color: '#175427', margin: 0 }}>
                {doctorForm.id ? 'Edit Doctor Profile' : 'Add New Doctor Profile'}
              </h3>
              <button onClick={() => setShowDoctorModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDoctor} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Doctor Full Name *
                  <input
                    required
                    value={doctorForm.name}
                    onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })}
                    placeholder="e.g. Dr. Rajesh Patel"
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                  />
                </label>

                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Degree / Qualifications *
                  <input
                    required
                    value={doctorForm.degree}
                    onChange={(e) => setDoctorForm({ ...doctorForm, degree: e.target.value })}
                    placeholder="e.g. BHMS, MD (Homeopathy)"
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Title / Designation
                  <input
                    value={doctorForm.title}
                    onChange={(e) => setDoctorForm({ ...doctorForm, title: e.target.value })}
                    placeholder="e.g. Senior Homeopath & Specialist"
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                  />
                </label>

                <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  Years of Experience
                  <input
                    value={doctorForm.experienceYears}
                    onChange={(e) => setDoctorForm({ ...doctorForm, experienceYears: e.target.value })}
                    placeholder="e.g. 12+ Years Experience"
                    style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                  />
                </label>
              </div>

              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Doctor Photo (URL or Upload Image)
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    value={doctorForm.photoUrl}
                    onChange={(e) => setDoctorForm({ ...doctorForm, photoUrl: e.target.value })}
                    placeholder="/assets/logo.png"
                    style={{ flex: 1, border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14px' }}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'doctorPhoto')}
                    style={{ fontSize: '12px', width: '180px' }}
                  />
                </div>
              </label>

              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Specialties &amp; Clinical Focus (Comma Separated)
                <input
                  value={specialtiesInput}
                  onChange={(e) => setSpecialtiesInput(e.target.value)}
                  placeholder="Skin & Allergy, PCOS, Pediatric Care"
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                />
              </label>

              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Doctor Biography
                <textarea
                  rows={4}
                  required
                  value={doctorForm.bio}
                  onChange={(e) => setDoctorForm({ ...doctorForm, bio: e.target.value })}
                  placeholder="Doctor biography, experience details..."
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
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
                  marginTop: '6px',
                }}
              >
                Save Doctor Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Custom Page Modal */}
      {showPageModal && (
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
              maxWidth: '640px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700, fontSize: '20px', color: '#175427', margin: 0 }}>
                {pageForm.slug ? 'Edit Dynamic Page' : 'Create New Dynamic Page'}
              </h3>
              <button onClick={() => setShowPageModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSavePage} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Page Title *
                <input
                  required
                  value={pageForm.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    const generatedSlug = title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
                    setPageForm({ ...pageForm, title, slug: pageForm.slug || generatedSlug });
                  }}
                  placeholder="e.g. Patient Instructions"
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                />
              </label>

              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                URL Slug * (accessible at /p/slug)
                <input
                  required
                  value={pageForm.slug}
                  onChange={(e) => setPageForm({ ...pageForm, slug: e.target.value })}
                  placeholder="e.g. patient-instructions"
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                />
              </label>

              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Meta Description
                <input
                  value={pageForm.metaDescription}
                  onChange={(e) => setPageForm({ ...pageForm, metaDescription: e.target.value })}
                  placeholder="Brief description for search engines..."
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px' }}
                />
              </label>

              <label style={{ fontSize: '13px', color: '#6d7268', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                Page Content (Markdown Enabled: # Header, **Bold**, - Bullets)
                <textarea
                  rows={10}
                  required
                  value={pageForm.content}
                  onChange={(e) => setPageForm({ ...pageForm, content: e.target.value })}
                  placeholder="Type markdown content here..."
                  style={{ border: '1.5px solid #d9d6c8', borderRadius: '8px', padding: '10px 12px', fontSize: '14.5px', fontFamily: 'monospace' }}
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
                  marginTop: '6px',
                }}
              >
                Publish Dynamic Page
              </button>
            </form>
          </div>
        </div>
      )}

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
