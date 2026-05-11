import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, Phone } from 'lucide-react';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/knowledge', label: 'Knowledge Hub' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  const headerStyle: React.CSSProperties = {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    background: isScrolled
      ? 'rgba(255, 255, 255, 0.96)'
      : 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    borderBottom: isScrolled ? '1px solid var(--border)' : '1px solid transparent',
    transition: 'all 0.3s ease',
    padding: '0 24px',
  };

  const navStyle: React.CSSProperties = {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '76px',
  };

  const logoStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontFamily: 'var(--font-display)',
    fontSize: '1.35rem',
    fontWeight: 700,
    color: 'var(--earth-dark)',
  };

  const linkStyle: React.CSSProperties = {
    fontSize: '0.92rem',
    fontWeight: 500,
    color: 'var(--text-medium)',
    padding: '6px 4px',
    position: 'relative',
    transition: 'color 0.2s ease',
  };

  const activeLinkStyle: React.CSSProperties = {
    ...linkStyle,
    color: 'var(--earth-green)',
    fontWeight: 600,
  };

  const desktopNavStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
  };

  const mobileMenuStyle: React.CSSProperties = {
    position: 'fixed',
    top: 76,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    flexDirection: 'column',
    padding: '40px 24px',
    gap: '24px',
    zIndex: 999,
    animation: 'fadeIn 0.3s ease',
  };

  return (
    <header style={headerStyle}>
      <nav style={navStyle}>
        <Link to="/" style={logoStyle}>
          <Leaf size={28} color="var(--earth-green)" strokeWidth={2} />
          <span>
            Yobra<span style={{ color: 'var(--golden)' }}>Seedling</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ ...desktopNavStyle, display: 'none' } as React.CSSProperties}
          className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={location.pathname === link.to ? activeLinkStyle : linkStyle}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = 'var(--earth-green)';
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== link.to) {
                  (e.target as HTMLElement).style.color = 'var(--text-medium)';
                }
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div style={{ display: 'none' } as React.CSSProperties} className="desktop-nav">
          <Button variant="primary" size="sm" href="tel:+254700000000" icon={<Phone size={16} />}>
            Call Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            padding: '8px',
            cursor: 'pointer',
          }}
          className="mobile-toggle"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={mobileMenuStyle}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontSize: '1.2rem',
                fontWeight: 600,
                color:
                  location.pathname === link.to
                    ? 'var(--earth-green)'
                    : 'var(--text-dark)',
                padding: '12px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Button
            variant="primary"
            href="tel:+254700000000"
            icon={<Phone size={18} />}
            style={{ marginTop: '16px', width: 'fit-content' } as React.CSSProperties}
          >
            Call Now
          </Button>
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-toggle { display: none !important; }
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
};

export default Header;