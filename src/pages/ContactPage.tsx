import React, { useState } from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    cropInterest: '',
    acreage: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form:', formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 18px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    fontSize: '0.92rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'var(--transition)',
    background: 'var(--white)',
    color: 'var(--text-dark)',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--text-medium)',
    marginBottom: '6px',
  };

  const contactCardStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    padding: '20px',
    background: 'var(--cream)',
    borderRadius: 'var(--radius-sm)',
  };

  const iconCircleStyle: React.CSSProperties = {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: '#E8F5E9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: 'var(--earth-green)',
  };

  return (
    <main style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeading
          subtitle="Get In Touch"
          title="Contact Yobra Seedling"
          description="Ready to order or need advice? Reach out — we are here to help."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.3fr',
            gap: '40px',
          }}
          className="contact-grid"
        >
          {/* Left: Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={contactCardStyle}>
              <div style={iconCircleStyle}>
                <Phone size={22} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--earth-dark)', marginBottom: '4px' }}>
                  Phone
                </h4>
                <a
                  href="tel:+254700000000"
                  style={{ color: 'var(--text-medium)', fontSize: '0.92rem' }}
                >
                  +254 700 000 000
                </a>
              </div>
            </div>

            <div style={contactCardStyle}>
              <div style={iconCircleStyle}>
                <Mail size={22} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--earth-dark)', marginBottom: '4px' }}>
                  Email
                </h4>
                <a
                  href="mailto:info@yobraseedling.co.ke"
                  style={{ color: 'var(--text-medium)', fontSize: '0.92rem' }}
                >
                  info@yobraseedling.co.ke
                </a>
              </div>
            </div>

            <div style={contactCardStyle}>
              <div style={iconCircleStyle}>
                <MapPin size={22} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--earth-dark)', marginBottom: '4px' }}>
                  Location
                </h4>
                <p style={{ color: 'var(--text-medium)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  Yobra Seedling Nursery
                  <br />
                    Keringet, Nakuru County
                  <br />
                  Kenya
                </p>
              </div>
            </div>

            <div style={contactCardStyle}>
              <div style={iconCircleStyle}>
                <Clock size={22} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--earth-dark)', marginBottom: '4px' }}>
                  Working Hours
                </h4>
                <p style={{ color: 'var(--text-medium)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  Monday — Saturday
                  <br />
                  7:00 AM — 6:00 PM
                </p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <Button
              variant="primary"
              href="https://wa.me/254700000000"
              icon={<MessageCircle size={20} />}
              style={{ width: '100%', justifyContent: 'center', marginTop: '8px' } as React.CSSProperties}
            >
              Chat on WhatsApp
            </Button>
          </div>

          {/* Right: Form */}
          <div
            style={{
              background: 'var(--white)',
              borderRadius: 'var(--radius-lg)',
              padding: '36px',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '50px 20px' }}>
                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    background: '#E8F5E9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <Send size={30} color="var(--earth-green)" />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--earth-dark)',
                    marginBottom: '8px',
                  }}
                >
                  Message Sent!
                </h3>
                <p style={{ color: 'var(--text-medium)' }}>
                  We will get back to you within 24 hours.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: '16px' }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    color: 'var(--earth-dark)',
                    marginBottom: '24px',
                  }}
                >
                  Request a Quote / Bulk Order
                </h3>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                  }}
                >
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={inputStyle}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      style={inputStyle}
                      placeholder="0712 345 678"
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                    marginTop: '16px',
                  }}
                >
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      style={inputStyle}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Crop Interest</label>
                    <select
                      name="cropInterest"
                      value={formData.cropInterest}
                      onChange={handleChange}
                      style={{ ...inputStyle, cursor: 'pointer' }}
                    >
                      <option value="">Select crop...</option>
                      <option value="maize">Maize</option>
                      <option value="tomatoes">Tomatoes</option>
                      <option value="beans">Beans</option>
                      <option value="kale">Kale</option>
                      <option value="sweet-potato">Sweet Potato</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginTop: '16px' }}>
                  <label style={labelStyle}>Acreage</label>
                  <input
                    type="text"
                    name="acreage"
                    value={formData.acreage}
                    onChange={handleChange}
                    style={inputStyle}
                    placeholder="How many acres?"
                  />
                </div>

                <div style={{ marginTop: '16px' }}>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
                    placeholder="Tell us about your needs..."
                  />
                </div>

                <Button
                  variant="primary"
                  type="submit"
                  icon={<Send size={18} />}
                  style={{ marginTop: '24px', width: '100%', justifyContent: 'center' } as React.CSSProperties}
                >
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
};

export default ContactPage;