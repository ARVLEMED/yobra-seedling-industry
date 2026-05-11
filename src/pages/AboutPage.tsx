import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import { Leaf, Target, Eye, Heart, ShieldCheck } from 'lucide-react';

const AboutPage: React.FC = () => {
  const sectionStyle: React.CSSProperties = {
    padding: '80px 24px',
    maxWidth: '900px',
    margin: '0 auto',
  };

  const cardStyle: React.CSSProperties = {
    background: 'var(--cream)',
    borderRadius: 'var(--radius)',
    padding: '32px',
    border: '1px solid var(--border)',
  };

  const iconWrapStyle: React.CSSProperties = {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: 'rgba(196, 149, 46, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--golden)',
    marginBottom: '16px',
  };

  return (
    <main>
      {/* Hero */}
      <section
        style={{
          background: 'linear-gradient(135deg, var(--earth-dark), var(--earth-green))',
          padding: '100px 24px',
          textAlign: 'center',
          color: '#FFF',
        }}
      >
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <Leaf size={48} color="var(--golden)" style={{ marginBottom: '20px' }} />
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              color: '#FFF',
              marginBottom: '16px',
            }}
          >
            About Yobra Seedling Industry
          </h1>
          <p style={{ opacity: 0.9, fontSize: '1.1rem', lineHeight: 1.8 }}>
            Rooted in Kenya's agricultural heartland, we are on a mission to transform farming
            through quality inputs, expert guidance, and sustainable practices.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <div style={sectionStyle}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '28px',
          }}
          className="about-grid"
        >
          {/* Mission */}
          <div style={cardStyle}>
            <div style={iconWrapStyle}>
              <Target size={28} />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                color: 'var(--earth-dark)',
                marginBottom: '12px',
              }}
            >
              Our Mission
            </h3>
            <p style={{ color: 'var(--text-medium)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              To empower farmers through the provision of high quality certified seeds, professional
              agronomic support and healthy seedlings while promoting sustainable agriculture,
              environmental conservation and food security in our communities.
            </p>
          </div>

          {/* Vision */}
          <div style={cardStyle}>
            <div style={iconWrapStyle}>
              <Eye size={28} />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                color: 'var(--earth-dark)',
                marginBottom: '12px',
              }}
            >
              Our Vision
            </h3>
            <p style={{ color: 'var(--text-medium)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              To become a trusted leader in sustainable agriculture and seedling production by
              transforming farming through quality inputs, expert guidance and the promotion of
              productive and environmentally friendly farming practices.
            </p>
          </div>
        </div>
      </div>

      {/* Values */}
      <section style={{ padding: '60px 24px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <SectionHeading
            subtitle="What Drives Us"
            title="Our Core Values"
            align="center"
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
            }}
          >
            {[
              { icon: <ShieldCheck size={24} />, label: 'Quality First' },
              { icon: <Heart size={24} />, label: 'Farmer-Centered' },
              { icon: <Leaf size={24} />, label: 'Sustainability' },
              { icon: <Target size={24} />, label: 'Integrity' },
            ].map((value) => (
              <div
                key={value.label}
                style={{
                  textAlign: 'center',
                  padding: '28px 20px',
                  background: 'var(--white)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: '#E8F5E9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 14px',
                    color: 'var(--earth-green)',
                  }}
                >
                  {value.icon}
                </div>
                <p style={{ fontWeight: 600, color: 'var(--earth-dark)' }}>{value.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <div style={sectionStyle}>
        <SectionHeading
          subtitle="Our Commitment"
          title="Sustainability In Action"
        />
        <div style={cardStyle}>
          <p style={{ color: 'var(--text-medium)', lineHeight: 1.9, fontSize: '0.95rem' }}>
            At Yobra Seedling Industry, sustainability is not just a word — it is how we operate
            every day. We use organic potting mixes enriched with compost, reducing reliance on
            synthetic inputs. Our nursery utilizes water-efficient drip irrigation and rainwater
            harvesting to minimize water waste. We promote drought-tolerant and disease-resistant
            varieties that require fewer chemical interventions, protecting both farmer livelihoods
            and the environment. Through partnerships with local seed multiplication groups, we
            create employment and ensure that the benefits of certified seed production stay within
            our communities.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
};

export default AboutPage;