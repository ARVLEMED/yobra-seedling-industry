import React from 'react';

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
}) => {
  const headingColor = light ? '#FFFFFF' : 'var(--earth-dark)';
  const textColor = light ? 'rgba(255,255,255,0.85)' : 'var(--text-medium)';

  const containerStyle: React.CSSProperties = {
    textAlign: align,
    marginBottom: '48px',
  };

  const subtitleStyle: React.CSSProperties = {
    display: 'inline-block',
    textTransform: 'uppercase',
    letterSpacing: '3px',
    fontSize: '0.82rem',
    fontWeight: 600,
    color: 'var(--golden)',
    marginBottom: '12px',
    borderBottom: '2px solid var(--golden)',
    paddingBottom: '6px',
  };

  const titleStyle: React.CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
    fontWeight: 700,
    color: headingColor,
    marginBottom: '12px',
    lineHeight: 1.3,
  };

  const descStyle: React.CSSProperties = {
    fontSize: '1.05rem',
    color: textColor,
    maxWidth: '600px',
    margin: align === 'center' ? '0 auto' : '0',
    lineHeight: 1.7,
  };

  return (
    <div style={containerStyle}>
      {subtitle && <span style={subtitleStyle}>{subtitle}</span>}
      <h2 style={titleStyle}>{title}</h2>
      {description && <p style={descStyle}>{description}</p>}
    </div>
  );
};

export default SectionHeading;