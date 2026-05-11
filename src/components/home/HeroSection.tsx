import React from 'react';
import { Search, Sprout, ShieldCheck, Users } from 'lucide-react';
import Button from '../ui/Button';

const HeroSection: React.FC = () => {
  const heroStyle: React.CSSProperties = {
    position: 'relative',
    minHeight: '85vh',
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #FEF9F2 0%, #F5EDDF 30%, #E8F5E9 70%, #F1F8E9 100%)',
    overflow: 'hidden',
    padding: '100px 24px 80px',
  };

  const contentStyle: React.CSSProperties = {
    maxWidth: '1280px',
    margin: '0 auto',
    width: '100%',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    alignItems: 'center',
  };

  const textContentStyle: React.CSSProperties = {
    animation: 'fadeInUp 0.8s ease forwards',
  };

  const badgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(196, 149, 46, 0.12)',
    color: 'var(--golden)',
    padding: '8px 18px',
    borderRadius: '50px',
    fontSize: '0.85rem',
    fontWeight: 600,
    marginBottom: '20px',
    letterSpacing: '0.5px',
  };

  const headingStyle: React.CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
    fontWeight: 700,
    color: 'var(--earth-dark)',
    lineHeight: 1.15,
    marginBottom: '20px',
  };

  const highlightStyle: React.CSSProperties = {
    color: 'var(--earth-green)',
    position: 'relative',
  };

  const descStyle: React.CSSProperties = {
    fontSize: '1.1rem',
    color: 'var(--text-medium)',
    lineHeight: 1.8,
    marginBottom: '32px',
    maxWidth: '500px',
  };

  const searchBarStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--white)',
    borderRadius: '50px',
    padding: '6px 6px 6px 20px',
    boxShadow: 'var(--shadow-md)',
    maxWidth: '460px',
    marginBottom: '24px',
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: '0.95rem',
    color: 'var(--text-dark)',
    background: 'transparent',
    padding: '10px 0',
  };

  const statsStyle: React.CSSProperties = {
    display: 'flex',
    gap: '32px',
    marginTop: '8px',
  };

  const statItemStyle: React.CSSProperties = {
    textAlign: 'center',
  };

  const statNumberStyle: React.CSSProperties = {
    fontSize: '1.6rem',
    fontWeight: 700,
    color: 'var(--earth-green)',
    fontFamily: 'var(--font-display)',
  };

  const statLabelStyle: React.CSSProperties = {
    fontSize: '0.8rem',
    color: 'var(--text-light)',
    marginTop: '2px',
  };

  const imageAreaStyle: React.CSSProperties = {
    position: 'relative',
    animation: 'fadeInUp 0.8s ease 0.2s forwards',
    opacity: 0,
  };

  const mainImageStyle: React.CSSProperties = {
    width: '100%',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-lg)',
    aspectRatio: '1 / 1',
    objectFit: 'cover',
    background: 'linear-gradient(135deg, #C8E6C9, #A5D6A7, #81C784)',
  };

  const floatingCardStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '-20px',
    left: '-30px',
    background: 'var(--white)',
    borderRadius: 'var(--radius)',
    padding: '18px 22px',
    boxShadow: 'var(--shadow-lg)',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  };

  return (
    <section style={heroStyle}>
      {/* Decorative elements */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(196,149,46,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '3%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(63,107,44,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div style={contentStyle}>
        {/* Left: Text */}
        <div style={textContentStyle}>
          <span style={badgeStyle}>
            <Sprout size={16} />
            Certified & Trusted Since 2018
          </span>

          <h1 style={headingStyle}>
            Your Partner in{' '}
            <span style={highlightStyle}>
              Certified
              <span
                style={{
                  position: 'absolute',
                  bottom: '2px',
                  left: 0,
                  width: '100%',
                  height: '4px',
                  background: 'var(--golden)',
                  borderRadius: '2px',
                  opacity: 0.5,
                }}
              />
            </span>{' '}
            Growth
          </h1>

          <p style={descStyle}>
            High-quality certified seeds, healthy seedlings, and expert agronomic support — 
            empowering farmers to grow more, earn more, and farm sustainably.
          </p>

          {/* Search Bar */}
          <div style={searchBarStyle}>
            <Search size={20} color="var(--text-light)" />
            <input
              type="text"
              placeholder="Search seeds, seedlings, or growing guides..."
              style={inputStyle}
            />
            <Button variant="primary" size="sm">
              Search
            </Button>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Button variant="primary" href="/products">
              Browse Products
            </Button>
            <Button variant="outline" href="/knowledge">
              Growing Guides
            </Button>
          </div>

          {/* Stats */}
          <div style={statsStyle}>
            <div style={statItemStyle}>
              <div style={statNumberStyle}>5,000+</div>
              <div style={statLabelStyle}>Farmers Served</div>
            </div>
            <div style={statItemStyle}>
              <div style={statNumberStyle}>50+</div>
              <div style={statLabelStyle}>Certified Varieties</div>
            </div>
            <div style={statItemStyle}>
              <div style={statNumberStyle}>98%</div>
              <div style={statLabelStyle}>Germination Rate</div>
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div style={imageAreaStyle}>
          <div style={mainImageStyle}>
            {/* Placeholder gradient — replace with actual image */}
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                color: 'var(--white)',
                textAlign: 'center',
                padding: '40px',
              }}
            >
              <Sprout size={80} strokeWidth={1.5} style={{ marginBottom: '16px', opacity: 0.7 }} />
              <span style={{ fontSize: '1.1rem', fontWeight: 600, opacity: 0.9, fontFamily: 'var(--font-display)' }}>
                Healthy Seedlings
              </span>
              <span style={{ fontSize: '0.85rem', opacity: 0.7, marginTop: '4px' }}>
                Ready for Transplant
              </span>
            </div>
          </div>

          {/* Floating Trust Card */}
          <div style={floatingCardStyle}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: '#E8F5E9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={24} color="var(--earth-green)" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                KEPHIS Certified
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                Quality Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 900px) {
          section > div > div {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          section {
            min-height: auto !important;
            padding: 60px 20px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;