import React, { useState } from 'react';
import { Send, MessageCircle, Phone } from 'lucide-react';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import type { AgronomicQuestion } from '../../types';

const AskAgronomist: React.FC = () => {
  const [formData, setFormData] = useState<Omit<AgronomicQuestion, 'id'>>({
    farmerName: '',
    phone: '',
    crop: '',
    question: '',
    urgency: 'medium',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, send to backend API
    console.log('Agronomic question submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 18px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    fontSize: '0.92rem',
    fontFamily: 'var(--font-body)',
    color: 'var(--text-dark)',
    background: 'var(--white)',
    transition: 'var(--transition)',
    outline: 'none',
    resize: 'vertical',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--text-medium)',
    marginBottom: '6px',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  };

  const cardStyle: React.CSSProperties = {
    background: 'var(--white)',
    borderRadius: 'var(--radius-lg)',
    padding: '40px',
    boxShadow: 'var(--shadow-md)',
    border: '1px solid var(--border)',
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
      <SectionHeading
        subtitle="Expert Support"
        title="Ask Our Agronomist"
        description="Have a crop problem or question? Our expert agronomists are here to help — free of charge."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          alignItems: 'start',
        }}
        className="agronomist-grid"
      >
        {/* Form */}
        <div style={cardStyle}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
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
                Question Submitted!
              </h3>
              <p style={{ color: 'var(--text-medium)', marginBottom: '20px' }}>
                Our agronomist will respond within 24 hours via phone or WhatsApp.
              </p>
              <Button variant="outline" onClick={() => setSubmitted(false)}>
                Ask Another Question
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={gridStyle}>
                <div>
                  <label style={labelStyle}>Your Name *</label>
                  <input
                    type="text"
                    name="farmerName"
                    value={formData.farmerName}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                    placeholder="Jane Wanjiku"
                  />
                </div>
                <div>
                  <label style={labelStyle}>Phone Number *</label>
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

              <div style={{ marginTop: '20px' }}>
                <label style={labelStyle}>Crop *</label>
                <select
                  name="crop"
                  value={formData.crop}
                  onChange={handleChange}
                  required
                  style={{ ...inputStyle, cursor: 'pointer' }}
                >
                  <option value="">Select your crop...</option>
                  <option value="maize">Maize</option>
                  <option value="tomatoes">Tomatoes</option>
                  <option value="beans">Beans</option>
                  <option value="kale">Kale (Sukuma Wiki)</option>
                  <option value="sweet-potato">Sweet Potato</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div style={{ marginTop: '20px' }}>
                <label style={labelStyle}>Your Question *</label>
                <textarea
                  name="question"
                  value={formData.question}
                  onChange={handleChange}
                  required
                  rows={4}
                  style={{ ...inputStyle, minHeight: '120px' }}
                  placeholder="Describe your problem or question in detail..."
                />
              </div>

              <div style={{ marginTop: '20px' }}>
                <label style={labelStyle}>Urgency</label>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {(['low', 'medium', 'high'] as const).map((level) => (
                    <label
                      key={level}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '10px 16px',
                        borderRadius: '50px',
                        border:
                          formData.urgency === level
                            ? '2px solid var(--earth-green)'
                            : '1px solid var(--border)',
                        background:
                          formData.urgency === level ? '#E8F5E9' : 'var(--white)',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        transition: 'var(--transition)',
                      }}
                    >
                      <input
                        type="radio"
                        name="urgency"
                        value={level}
                        checked={formData.urgency === level}
                        onChange={handleChange}
                        style={{ display: 'none' }}
                      />
                      {level === 'low' && '🟢 Low'}
                      {level === 'medium' && '🟡 Medium'}
                      {level === 'high' && '🔴 High'}
                    </label>
                  ))}
                </div>
              </div>

              <Button
                variant="primary"
                type="submit"
                icon={<Send size={18} />}
                style={{ marginTop: '24px', width: '100%', justifyContent: 'center' } as React.CSSProperties}
              >
                Submit Question
              </Button>
            </form>
          )}
        </div>

        {/* WhatsApp CTA */}
        <div
          style={{
            ...cardStyle,
            background: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
            border: 'none',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: '#25D366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                boxShadow: '0 8px 24px rgba(37, 211, 102, 0.3)',
              }}
            >
              <MessageCircle size={38} color="var(--white)" />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                color: 'var(--earth-dark)',
                marginBottom: '10px',
              }}
            >
              Prefer WhatsApp?
            </h3>
            <p style={{ color: 'var(--text-medium)', marginBottom: '24px', lineHeight: 1.7 }}>
              Chat directly with our agronomist on WhatsApp. Send photos of your crops for instant
              diagnosis and advice.
            </p>

            <Button
              variant="primary"
              href="https://wa.me/254700000000?text=Hello%20Yobra%20Agronomist%2C%20I%20need%20help%20with%20my%20crops"
              icon={<MessageCircle size={20} />}
            >
              Chat on WhatsApp
            </Button>

            <div
              style={{
                marginTop: '32px',
                padding: '20px',
                background: 'rgba(255,255,255,0.6)',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'left',
              }}
            >
              <h4
                style={{
                  fontWeight: 600,
                  color: 'var(--earth-dark)',
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Phone size={16} /> Also Available By Phone
              </h4>
              <a
                href="tel:+254700000000"
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: 'var(--earth-green)',
                  fontFamily: 'var(--font-display)',
                }}
              >
                +254 700 000 000
              </a>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-light)', marginTop: '6px' }}>
                Monday — Saturday, 7:00 AM — 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .agronomist-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AskAgronomist;