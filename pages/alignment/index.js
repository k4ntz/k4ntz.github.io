import Seo from '@/components/seo';
import config from '@/lib/content';
import React from 'react';
import Container from 'react-bootstrap/Container';
import Experience from '@/components/experience';
import alignmentProjects from '@/content/data/alignment.json';

export default function AlignmentPage() {
  return (
    <Container className="alignment swiss-container">
      <Seo
        title="Agent Alignment"
        path="/alignment"
        description={`Agent alignment, interpretable neurosymbolic reinforcement learning, and open-source RL environments by ${config.name}.`}
      />
      <div className="content">
        <Experience
          jsonExperiences={alignmentProjects}
          eyebrow="01 · Doctoral Research & Open Source"
          title="Agent Alignment"
          subtitle="Doctoral research and open-source frameworks on detecting and mitigating misalignments of autonomous agents through interpretable, concept-based, and neurosymbolic policy design."
          layout="split"
        />
      </div>
    </Container>
  );
}
