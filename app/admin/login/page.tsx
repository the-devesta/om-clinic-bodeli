'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Lock, Mail, Eye, EyeOff, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('admin@omclinicbodeli.com');
  const [password, setPassword] = useState('OMClinic@Bodeli2026');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        router.push('/admin');
        router.refresh();
      } else {
        setError(data.message || 'Invalid admin credentials');
      }
    } catch (err) {
      setError('An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #12301c 0%, #175427 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: 'var(--font-jakarta), sans-serif',
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          padding: '40px',
          width: '100%',
          maxWidth: '460px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '16px',
              background: '#f6f5ef',
              border: '1px solid #e4e2d6',
              margin: '0 auto 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image
              src="/assets/logo.png"
              alt="OM Clinic Logo"
              width={52}
              height={52}
              style={{ borderRadius: '10px' }}
            />
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-cinzel), serif',
              fontWeight: 700,
              fontSize: '24px',
              color: '#175427',
              margin: '0 0 6px',
            }}
          >
            OM CLINIC ADMIN
          </h1>
          <p style={{ fontSize: '14px', color: '#6d7268', margin: 0 }}>
            Sign in to access the clinic appointment control portal.
          </p>
        </div>

        {/* Demo Credentials Pill */}
        <div
          style={{
            background: '#eef4ea',
            border: '1px solid #cfe0c8',
            borderRadius: '12px',
            padding: '12px 14px',
            fontSize: '13px',
            color: '#1e5c30',
            marginBottom: '20px',
            lineHeight: 1.5,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: '2px' }}>Default Credentials:</div>
          <div>Email: <b>admin@omclinicbodeli.com</b></div>
          <div>Password: <b>OMClinic@Bodeli2026</b></div>
        </div>

        {error && (
          <div
            style={{
              background: '#fdf2f2',
              border: '1px solid #f8b4b4',
              color: '#9b1c1c',
              borderRadius: '12px',
              padding: '12px 14px',
              fontSize: '14px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <ShieldAlert size={18} />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <label style={{ fontSize: '13.5px', fontWeight: 500, color: '#22302a', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            Admin Email / Username
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  border: '1.5px solid #d9d6c8',
                  borderRadius: '12px',
                  padding: '13px 14px 13px 42px',
                  fontFamily: 'var(--font-jakarta), sans-serif',
                  fontSize: '15px',
                  background: '#fbfaf6',
                }}
              />
              <Mail
                size={18}
                color="#6d7268"
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
              />
            </div>
          </label>

          <label style={{ fontSize: '13.5px', fontWeight: 500, color: '#22302a', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            Password
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  border: '1.5px solid #d9d6c8',
                  borderRadius: '12px',
                  padding: '13px 42px 13px 42px',
                  fontFamily: 'var(--font-jakarta), sans-serif',
                  fontSize: '15px',
                  background: '#fbfaf6',
                }}
              />
              <Lock
                size={18}
                color="#6d7268"
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  color: '#6d7268',
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: '#1e5c30',
              color: '#f6f5ef',
              border: 'none',
              borderRadius: '12px',
              padding: '15px',
              fontFamily: 'var(--font-jakarta), sans-serif',
              fontWeight: 600,
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '6px',
              boxShadow: '0 6px 16px rgba(23,84,39,0.25)',
              transition: 'background 0.2s ease',
            }}
          >
            {loading ? 'Authenticating...' : 'Sign In to Admin Panel'}
          </button>
        </form>
      </div>
    </div>
  );
}
