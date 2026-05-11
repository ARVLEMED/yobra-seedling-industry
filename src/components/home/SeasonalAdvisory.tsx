import React from 'react';
import { AlertTriangle, Calendar, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

const SeasonalAdvisory: React.FC = () => {
  const bannerStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, var(--earth-dark) 0%, var(--earth-green) 100%)',
    borderRadius: 'var(--radius-lg)',
    padding: '40px 40px',
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
    flexWrap: 'wrap',
    position: 'relative',
    overflow: 'hidden',
  };

  const iconStyle: React.CSSProperties = {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: 'var(--golden-light)',
  };

  const textStyle: React.CSSProperties = {
    flex: 1,
    minWidth: '200px',
  };

  return (
    <section style={{ padding: '0 24px 60px', background: 'var(--white)' }}>
      <div style={bannerStyle}>
        {/* Decorative */}
        <div
          style={{
            position: 'absolute',
            top: '-40px',
            right: '-40px',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        <div style={iconStyle}>
          <AlertTriangle size={32} strokeWidth={1.5} />
        </div>

        <div style={textStyle}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '6px',
            }}
          >
            <Calendar size={15} color="var(--golden-light)" />
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--golden-light)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}
            >
              Seasonal Advisory — April 2027
            </span>
          </div>
          <h3
            style={{
              color: '#FFFFFF',
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              marginBottom: '6px',
            }}
          >
            It is Maize Planting Season in the North Rift
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Long rains have started. Here is your complete planting checklist and our
            top recommended variety — Yobra Hybrid YH-401.
          </p>
        </div>

        <Button
          variant="gold"
          href="/knowledge"
          icon={<ArrowRight size={18} />}
          style={{ flexShrink: 0 }}
        >
          View Planting Guide
        </Button>
      </div>
    </section>
  );
};

export default SeasonalAdvisory;