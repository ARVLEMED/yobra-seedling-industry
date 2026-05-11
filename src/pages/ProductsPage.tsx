import React from 'react';
import ProductCatalog from '../components/products/ProductCatalog';
import SectionHeading from '../components/ui/SectionHeading';
import { ShieldCheck } from 'lucide-react';

const ProductsPage: React.FC = () => {
  return (
    <main style={{ padding: '80px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <SectionHeading
          subtitle="Certified Quality"
          title="Our Products"
          description="Every seed and seedling is KEPHIS certified and germination-tested. Browse by category, variety, or region."
        />

        {/* Trust note */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 24px',
            background: '#E8F5E9',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '36px',
            maxWidth: '600px',
            margin: '0 auto 36px',
          }}
        >
          <ShieldCheck size={22} color="var(--earth-green)" />
          <span style={{ fontSize: '0.9rem', color: 'var(--earth-dark)', fontWeight: 500 }}>
            All products come with a <strong>98% Germination Guarantee</strong> — or we replace them.
          </span>
        </div>

        <ProductCatalog />
      </div>
    </main>
  );
};

export default ProductsPage;