import React from 'react';
import { Sprout, MapPin, Shield, Clock, TrendingUp } from 'lucide-react';
import type { Product } from '../../types';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false }) => {
  const cardStyle: React.CSSProperties = {
    background: 'var(--white)',
    borderRadius: 'var(--radius)',
    overflow: 'hidden',
    border: '1px solid var(--border)',
    transition: 'var(--transition)',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    position: 'relative',
  };

  const imagePlaceholderStyle: React.CSSProperties = {
    height: '200px',
    background: `linear-gradient(135deg, 
      ${product.category === 'maize' ? '#FFF8E1, #FFE082' : ''}
      ${product.category === 'vegetables' ? '#E8F5E9, #A5D6A7' : ''}
      ${product.category === 'legumes' ? '#FCE4EC, #F48FB1' : ''}
      ${product.category === 'tubers' ? '#FFF3E0, #FFCC80' : ''}
    )`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  };

  const contentStyle: React.CSSProperties = {
    padding: '20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  };

  const categoryColors: Record<string, string> = {
    maize: '#E65100',
    vegetables: '#2E7D32',
    legumes: '#AD1457',
    tubers: '#BF360C',
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        e.currentTarget.style.borderColor = 'var(--earth-light)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      {/* Image Area */}
      <div style={imagePlaceholderStyle}>
        <Sprout size={48} color="rgba(0,0,0,0.2)" strokeWidth={1} />
        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <Badge variant="success">Certified</Badge>
          {product.seasonal && <Badge variant="seasonal">Seasonal</Badge>}
          {!product.inStock && <Badge variant="warning">Pre-Order</Badge>}
        </div>
      </div>

      {/* Content */}
      <div style={contentStyle}>
        {/* Category */}
        <span
          style={{
            textTransform: 'uppercase',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '1.5px',
            color: categoryColors[product.category],
          }}
        >
          {product.category}
        </span>

        {/* Name */}
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            color: 'var(--earth-dark)',
            lineHeight: 1.3,
          }}
        >
          {product.name}
        </h3>
        <p
          style={{
            fontSize: '0.82rem',
            color: 'var(--text-light)',
            fontStyle: 'italic',
            marginTop: '-6px',
          }}
        >
          Variety: {product.variety}
        </p>

        {/* Key Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-medium)' }}>
            <Clock size={14} /> Matures in {product.maturityDays} days
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-medium)' }}>
            <TrendingUp size={14} /> {product.yieldPotential}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-medium)' }}>
            <MapPin size={14} /> {product.regionRecommended[0]}
            {product.regionRecommended.length > 1 && ` +${product.regionRecommended.length - 1} more`}
          </div>
        </div>

        {/* Disease Resistance */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
          {product.diseaseResistance.slice(0, 2).map((disease) => (
            <span
              key={disease}
              style={{
                background: '#E8F5E9',
                color: 'var(--earth-green)',
                padding: '2px 8px',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontWeight: 500,
              }}
            >
              <Shield size={10} style={{ marginRight: '3px', display: 'inline' }} />
              {disease}
            </span>
          ))}
          {product.diseaseResistance.length > 2 && (
            <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', padding: '2px 4px' }}>
              +{product.diseaseResistance.length - 2} more
            </span>
          )}
        </div>

        {/* Price & CTA */}
        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '16px',
            borderTop: '1px solid var(--border)',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '1.3rem',
                fontWeight: 700,
                color: 'var(--earth-dark)',
                fontFamily: 'var(--font-display)',
              }}
            >
              KSh {product.price}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', display: 'block' }}>
              / {product.unit}
            </span>
          </div>
          <Button variant={product.inStock ? 'primary' : 'outline'} size="sm">
            {product.inStock ? 'Order Now' : 'Pre-Order'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;