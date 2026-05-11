import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

// Simple SVG social media icons since lucide-react doesn't include brand icons
const FacebookIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const YouTubeIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const InstagramIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const Footer: React.FC = () => {
  const footerStyle: React.CSSProperties = {
    background: 'var(--earth-dark)',
    color: 'rgba(255,255,255,0.85)',
    padding: '60px 0 30px',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '40px',
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 24px',
  };

  const headingStyle: React.CSSProperties = {
    color: '#FFFFFF',
    fontFamily: 'var(--font-display)',
    fontSize: '1.15rem',
    marginBottom: '20px',
    position: 'relative',
    paddingBottom: '12px',
  };

  const linkStyle: React.CSSProperties = {
    display: 'block',
    color: 'rgba(255,255,255,0.7)',
    fontSize: '0.92rem',
    padding: '6px 0',
    transition: 'color 0.2s ease',
  };

  const bottomStyle: React.CSSProperties = {
    borderTop: '1px solid rgba(255,255,255,0.12)',
    marginTop: '48px',
    paddingTop: '24px',
    textAlign: 'center',
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.5)',
    maxWidth: '1280px',
    margin: '48px auto 0',
    padding: '24px 24px 0',
  };

  const socialButtonStyle: React.CSSProperties = {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s ease',
    cursor: 'pointer',
    border: 'none',
  };

  return (
    <footer style={footerStyle}>
      <div style={gridStyle}>
        {/* Brand */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '16px',
            }}
          >
            <Leaf size={28} color="var(--golden)" />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Yobra Seedling
            </span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.8 }}>
            Empowering farmers through certified seeds, professional agronomic support, and healthy
            seedlings for sustainable agriculture.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={headingStyle}>
            Quick Links
            <span
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                background: 'var(--golden)',
                borderRadius: '2px',
                display: 'block',
              }}
            />
          </h4>
          <Link to="/products" style={linkStyle}>
            Products
          </Link>
          <Link to="/knowledge" style={linkStyle}>
            Knowledge Hub
          </Link>
          <Link to="/about" style={linkStyle}>
            About Us
          </Link>
          <Link to="/contact" style={linkStyle}>
            Contact
          </Link>
        </div>

        {/* Contact */}
        <div>
          <h4 style={headingStyle}>
            Get In Touch
            <span
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                background: 'var(--golden)',
                borderRadius: '2px',
                display: 'block',
              }}
            />
          </h4>
          <div style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Phone size={16} /> +254 700 000 000
          </div>
          <div style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Mail size={16} /> info@yobraseedling.co.ke
          </div>
          <div style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MapPin size={16} /> Keringet, Nakuru County
          </div>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h4 style={headingStyle}>
            Follow Us
            <span
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                background: 'var(--golden)',
                borderRadius: '2px',
                display: 'block',
              }}
            />
          </h4>
          <div style={{ display: 'flex', gap: '14px' }}>
            <a
              href="#"
              style={socialButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              }}
              aria-label="Facebook"
            >
              <FacebookIcon size={20} />
            </a>
            <a
              href="#"
              style={socialButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              }}
              aria-label="YouTube"
            >
              <YouTubeIcon size={20} />
            </a>
            <a
              href="#"
              style={socialButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              }}
              aria-label="Instagram"
            >
              <InstagramIcon size={20} />
            </a>
          </div>

          {/* Newsletter */}
          <div style={{ marginTop: '24px' }}>
            <h4 style={headingStyle}>
              Seasonal Tips
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '40px',
                  height: '3px',
                  background: 'var(--golden)',
                  borderRadius: '2px',
                  display: 'block',
                }}
              />
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '12px' }}>
              Get planting reminders and agronomic tips via SMS.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ display: 'flex', gap: '8px' }}
            >
              <input
                type="tel"
                placeholder="Phone number"
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.08)',
                  color: '#FFF',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '10px 18px',
                  background: 'var(--golden)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'var(--text-dark)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  whiteSpace: 'nowrap',
                }}
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      <div style={bottomStyle}>
        <p>&copy; {new Date().getFullYear()} Yobra Seedling Industry. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;