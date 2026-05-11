import React from 'react';
import { Leaf, BookOpen, Heart, ShieldCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

interface Pillar {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    title: 'Certified Quality',
    description:
      'Every seed and seedling is KEPHIS certified and germination-tested. We guarantee varietal purity and health — because your harvest depends on it.',
  },
  {
    icon: <BookOpen size={32} strokeWidth={1.5} />,
    title: 'Agronomic Support',
    description:
      'Our expert agronomists provide free growing guides, farm visits, and WhatsApp support. We do not just sell — we walk with you from planting to harvest.',
  },
  {
    icon: <Leaf size={32} strokeWidth={1.5} />,
    title: 'Sustainable Practices',
    description:
      'We promote climate-smart farming: drought-tolerant varieties, organic soil management, and water-efficient techniques that protect the land for future generations.',
  },
  {
    icon: <Heart size={32} strokeWidth={1.5} />,
    title: 'Community Impact',
    description:
      'Every purchase supports local seed multiplication groups and smallholder farmers. We are building food security — one seedling, one family, one community at a time.',
  },
];

const TrustPillars: React.FC = () => {
  const sectionStyle: React.CSSProperties = {
    padding: '80px 24px',
    background: 'var(--white)',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '28px',
    maxWidth: '1280px',
    margin: '0 auto',
  };

  const cardStyle: React.CSSProperties = {
    background: 'var(--cream)',
    borderRadius: 'var(--radius)',
    padding: '36px 28px',
    textAlign: 'center',
    transition: 'var(--transition)',
    border: '1px solid transparent',
    cursor: 'default',
  };

  const iconWrapStyle: React.CSSProperties = {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: 'rgba(196, 149, 46, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px',
    color: 'var(--golden)',
  };

  return (
    <section style={sectionStyle}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <SectionHeading
          subtitle="Why Choose Yobra"
          title="Built on Trust, Rooted in Quality"
          description="Four pillars guide everything we do — from seed selection to farmer support."
        />
      </div>
      <div style={gridStyle}>
        {pillars.map((pillar, i) => (
          <div
            key={pillar.title}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = 'transparent';
            }}
          >
            <div style={iconWrapStyle}>{pillar.icon}</div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                marginBottom: '10px',
                color: 'var(--earth-dark)',
              }}
            >
              {pillar.title}
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-medium)', lineHeight: 1.7 }}>
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustPillars;