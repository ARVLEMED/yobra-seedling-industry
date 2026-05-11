import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustPillars from '../components/home/TrustPillars';
import SeasonalAdvisory from '../components/home/SeasonalAdvisory';
import TestimonialSlider from '../components/home/TestimonialSlider';
import ProductCatalog from '../components/products/ProductCatalog';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import { ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <TrustPillars />
      <SeasonalAdvisory />

      {/* Featured Products */}
      <section style={{ padding: '80px 24px', background: 'var(--white)' }}>
        <SectionHeading
          subtitle="Our Products"
          title="Top-Selling Seeds & Seedlings"
          description="Browse our most popular certified varieties trusted by farmers across Kenya."
        />
        <ProductCatalog />
        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <Button variant="outline" href="/products" icon={<ArrowRight size={18} />}>
            View All Products
          </Button>
        </div>
      </section>

      <TestimonialSlider />

      {/* CTA Banner */}
      <section style={{ padding: '60px 24px', background: 'var(--white)' }}>
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            background: 'linear-gradient(135deg, var(--earth-dark), var(--earth-green))',
            borderRadius: 'var(--radius-lg)',
            padding: '60px 40px',
            color: '#FFF',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              marginBottom: '14px',
              color: '#FFF',
            }}
          >
            Ready to Transform Your Farm?
          </h2>
          <p style={{ opacity: 0.85, marginBottom: '28px', lineHeight: 1.7, fontSize: '1.05rem' }}>
            Get certified seeds, healthy seedlings, and expert agronomic advice — all from one
            trusted partner.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {/* Primary CTA — gold button stands out on dark green */}
            <Button variant="gold" href="/products">
              Browse Products
            </Button>

            {/* Secondary CTA — outline with white text for dark background */}
            <Button
              variant="gold"
              href="/contact"
              style={{
                color: '#FFFFFF',
                borderColor: 'rgba(255, 255, 255, 0.5)',
              }}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;