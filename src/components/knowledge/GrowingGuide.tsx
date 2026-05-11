import React, { useState } from 'react';
import { growingGuides } from '../../data/guides';
import type { GrowingGuide as GrowingGuideType } from '../../types';
import { ChevronDown, ChevronUp, Leaf } from 'lucide-react';

const GrowingGuideComponent: React.FC = () => {
  const [activeGuide, setActiveGuide] = useState<string>(growingGuides[0].id);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const currentGuide: GrowingGuideType | undefined = growingGuides.find((g) => g.id === activeGuide);

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const tabStyle = (isActive: boolean): React.CSSProperties => ({
    padding: '14px 22px',
    borderRadius: 'var(--radius-sm)',
    border: 'none',
    background: isActive ? 'var(--earth-green)' : 'var(--cream)',
    color: isActive ? '#FFF' : 'var(--text-medium)',
    fontWeight: 600,
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'var(--transition)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: 'var(--font-body)',
  });

  const accordionStyle: React.CSSProperties = {
    background: 'var(--white)',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    marginBottom: '10px',
    overflow: 'hidden',
  };

  const accordionHeaderStyle: React.CSSProperties = {
    width: '100%',
    padding: '18px 22px',
    background: 'none',
    border: 'none',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: 'var(--text-dark)',
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    textAlign: 'left',
  };

  const accordionContentStyle: React.CSSProperties = {
    padding: '0 22px 18px',
    fontSize: '0.9rem',
    color: 'var(--text-medium)',
    lineHeight: 1.8,
    animation: 'fadeIn 0.3s ease',
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '32px',
          justifyContent: 'center',
        }}
      >
        {growingGuides.map((guide) => (
          <button
            key={guide.id}
            onClick={() => setActiveGuide(guide.id)}
            style={tabStyle(activeGuide === guide.id)}
          >
            <span style={{ fontSize: '1.3rem' }}>{guide.icon}</span>
            {guide.cropName}
          </button>
        ))}
      </div>

      {/* Guide Content */}
      {currentGuide && (
        <div>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              color: 'var(--earth-dark)',
              textAlign: 'center',
              marginBottom: '28px',
            }}
          >
            {currentGuide.icon} {currentGuide.cropName} — Complete Growing Guide
          </h3>

          <div>
            {currentGuide.sections.map((section) => {
              const isExpanded = expandedSections[section.title] ?? true;
              return (
                <div key={section.title} style={accordionStyle}>
                  <button
                    onClick={() => toggleSection(section.title)}
                    style={accordionHeaderStyle}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--cream)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'none';
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Leaf size={16} color="var(--earth-green)" />
                      {section.title}
                    </span>
                    {isExpanded ? (
                      <ChevronUp size={18} color="var(--text-light)" />
                    ) : (
                      <ChevronDown size={18} color="var(--text-light)" />
                    )}
                  </button>
                  {isExpanded && (
                    <div style={accordionContentStyle}>
                      <p>{section.content}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default GrowingGuideComponent;