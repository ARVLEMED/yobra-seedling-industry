import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  icon?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  style?: React.CSSProperties; // ← ADD THIS LINE
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  icon,
  className = '',
  disabled = false,
  style: externalStyle, // ← RENAME TO AVOID CONFLICT
}) => {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 600,
    borderRadius: '50px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    border: 'none',
    fontFamily: 'inherit',
    letterSpacing: '0.3px',
    opacity: disabled ? 0.6 : 1,
    textDecoration: 'none',
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: { padding: '10px 20px', fontSize: '0.85rem' },
    md: { padding: '14px 28px', fontSize: '0.95rem' },
    lg: { padding: '16px 36px', fontSize: '1.05rem' },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--earth-green)',
      color: 'var(--white)',
      boxShadow: '0 4px 14px rgba(63, 107, 44, 0.3)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--earth-green)',
      border: '2px solid var(--earth-green)',
    },
    gold: {
      background: 'var(--golden)',
      color: '#1F1F1F',
      boxShadow: '0 4px 14px rgba(196, 149, 46, 0.3)',
    },
  };

  // Merge all styles: base → size → variant → external
  const combinedStyle: React.CSSProperties = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...externalStyle, // ← APPLY EXTERNAL STYLES LAST
  };

  if (href) {
    return (
      <a href={href} style={combinedStyle} className={className}>
        {icon && <span>{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      style={combinedStyle}
      className={className}
      disabled={disabled}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;