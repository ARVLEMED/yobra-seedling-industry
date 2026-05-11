import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'info' | 'seasonal';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'info', className = '' }) => {
  const variantStyles: Record<string, React.CSSProperties> = {
    success: {
      background: '#E8F5E9',
      color: '#2E7D32',
      border: '1px solid #A5D6A7',
    },
    warning: {
      background: '#FFF8E1',
      color: '#E65100',
      border: '1px solid #FFE082',
    },
    info: {
      background: '#E3F2FD',
      color: '#1565C0',
      border: '1px solid #90CAF9',
    },
    seasonal: {
      background: '#FCE4EC',
      color: '#AD1457',
      border: '1px solid #F48FB1',
    },
  };

  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '4px 12px',
    borderRadius: '50px',
    fontSize: '0.78rem',
    fontWeight: 600,
    letterSpacing: '0.3px',
    ...variantStyles[variant],
  };

  return (
    <span style={style} className={className}>
      {children}
    </span>
  );
};

export default Badge;