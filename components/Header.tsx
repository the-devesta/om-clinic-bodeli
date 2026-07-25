'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Calendar } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Book Appointment', href: '/book' },
    { label: 'Doctor Profile', href: '/doctor' },
    { label: 'Treatments', href: '/treatments' },
    { label: 'Visit Us', href: '/visit' },
    { label: 'Track Booking', href: '/my-booking' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: '12px',
        zIndex: 50,
        width: '100%',
        padding: '0 16px',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          background: 'rgba(246, 245, 239, 0.96)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid #e4e2d6',
          borderRadius: '24px',
          boxShadow: '0 8px 24px rgba(23,84,39,0.08)',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Brand Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Image
            src="/assets/logo.png"
            alt="OM Clinic Logo"
            width={48}
            height={48}
            priority
            style={{
              height: '48px',
              width: '48px',
              objectFit: 'cover',
              objectPosition: 'top',
              borderRadius: '12px',
              border: '1px solid #e4e2d6',
              background: '#fff',
            }}
          />
          <div>
            <div
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: '20px',
                color: '#175427',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
              }}
            >
              OM CLINIC
            </div>
            <div
              style={{
                fontFamily: 'var(--font-jakarta), sans-serif',
                fontSize: '10px',
                letterSpacing: '0.2em',
                color: '#7a5b28',
                fontWeight: 600,
              }}
            >
              HOMEOPATHY · BODELI
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          style={{
            display: 'flex',
            gap: '22px',
            alignItems: 'center',
            fontSize: '15px',
            fontWeight: 500,
          }}
          className="desktop-nav"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            if (item.href === '/book') {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    background: '#1e5c30',
                    color: '#f6f5ef',
                    padding: '11px 22px',
                    borderRadius: '999px',
                    fontWeight: 600,
                    fontSize: '14.5px',
                    boxShadow: '0 4px 12px rgba(23,84,39,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = '#175427';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = '#1e5c30';
                    e.currentTarget.style.color = '#f6f5ef';
                  }}
                >
                  <Calendar size={16} />
                  Book Appointment
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  color: isActive ? '#175427' : '#22302a',
                  fontWeight: isActive ? 600 : 500,
                  borderBottom: isActive ? '2px solid #2e7d3a' : '2px solid transparent',
                  paddingBottom: '2px',
                  transition: 'all 0.2s ease',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '6px',
            color: '#175427',
          }}
          className="mobile-toggle"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          style={{
            maxWidth: '1280px',
            margin: '8px auto 0',
            background: '#ffffff',
            border: '1px solid #e4e2d6',
            borderRadius: '20px',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
          }}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: isActive ? '#175427' : '#22302a',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '15.5px',
                  padding: '6px 0',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}

      <style jsx global>{`
        @media (max-width: 880px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
