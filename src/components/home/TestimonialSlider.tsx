import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote, TrendingUp } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import SectionHeading from '../ui/SectionHeading';

const TestimonialSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const testimonial = testimonials[current];

  const sectionStyle: React.CSSProperties = {
    padding: '80px 24px',
    background: 'var(--cream)',
  };

  const cardStyle: React.CSSProperties = {
    maxWidth: '900px',
    margin: '0 auto',
    background: 'var(--white)',
    borderRadius: 'var(--radius-lg)',
    padding: '48px 40px',
    boxShadow: 'var(--shadow-md)',
    position: 'relative',
    textAlign: 'center',
  };

  const avatarStyle: React.CSSProperties = {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    margin: '0 auto 20px',
    background: 'linear-gradient(135deg, var(--earth-light), var(--earth-green))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    color: '#FFF',
    fontWeight: 700,
    fontFamily: 'var(--font-display)',
  };

  const quoteStyle: React.CSSProperties = {
    fontSize: '1.1rem',
    color: 'var(--text-medium)',
    lineHeight: 1.9,
    fontStyle: 'italic',
    maxWidth: '650px',
    margin: '0 auto 24px',
    position: 'relative',
  };

  const dotsStyle: React.CSSProperties = {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginTop: '24px',
  };

  return (
    <section style={sectionStyle}>
      <SectionHeading
        subtitle="Success Stories"
        title="What Farmers Say About Yobra"
        description="Real results from real farmers across Kenya."
      />

      <div style={cardStyle}>
        {/* Quote icon */}
        <Quote
          size={40}
          color="var(--golden)"
          style={{ opacity: 0.3, marginBottom: '12px' }}
        />

        {/* Avatar */}
        <div style={avatarStyle}>
          {testimonial.farmerName.charAt(0)}
        </div>

        <h4
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.2rem',
            color: 'var(--earth-dark)',
            marginBottom: '4px',
          }}
        >
          {testimonial.farmerName}
        </h4>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '16px' }}>
          {testimonial.location} — {testimonial.crop} Farmer
        </p>

        {/* Yield Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: '#E8F5E9',
            color: 'var(--earth-green)',
            padding: '6px 16px',
            borderRadius: '50px',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '16px',
          }}
        >
          <TrendingUp size={16} />
          {testimonial.yieldIncrease} Yield Increase
        </div>

        {/* Quote */}
        <p style={quoteStyle}>"{testimonial.quote}"</p>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
          <button
            onClick={() => {
              prev();
              setIsAutoPlaying(false);
            }}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '2px solid var(--border)',
              background: 'var(--white)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)',
              color: 'var(--text-medium)',
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => {
              next();
              setIsAutoPlaying(false);
            }}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '2px solid var(--border)',
              background: 'var(--white)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)',
              color: 'var(--text-medium)',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Dots */}
      <div style={dotsStyle}>
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrent(i);
              setIsAutoPlaying(false);
            }}
            style={{
              width: i === current ? '28px' : '10px',
              height: '10px',
              borderRadius: '5px',
              border: 'none',
              background: i === current ? 'var(--earth-green)' : 'var(--border)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            aria-label={`Testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default TestimonialSlider;