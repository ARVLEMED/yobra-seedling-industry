import React from 'react';
import GrowingGuideComponent from '../components/knowledge/GrowingGuide';
import AskAgronomist from '../components/knowledge/AskAgronomist';
import SectionHeading from '../components/ui/SectionHeading';

const KnowledgePage: React.FC = () => {
  return (
    <main>
      {/* Growing Guides */}
      <section style={{ padding: '80px 24px', background: 'var(--white)' }}>
        <SectionHeading
          subtitle="Learn"
          title="Crop Growing Guides"
          description="Step-by-step guides for every crop we support. From land preparation to harvest."
        />
        <GrowingGuideComponent />
      </section>

      {/* Ask Agronomist */}
      <section style={{ padding: '80px 24px', background: 'var(--cream)' }}>
        <AskAgronomist />
      </section>
    </main>
  );
};

export default KnowledgePage;