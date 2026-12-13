import Seo from '@/components/seo';
import config from '@/lib/content';
import React from 'react';
import { Row } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Experience from "@/components/experience";
import alignmentProjects from "@/content/data/alignment.json";

export default function AlignmentPage() {
  return (
    <Container className='alignment'>
      <Seo
        title="Agent Alignment"
        path="/alignment"
        description={`Agent alignment, interpretable neurosymbolic reinforcement learning, and open-source RL environments by ${config.name}.`}
      />
      <Row>
        <div className="content">
          <Experience
            jsonExperiences={alignmentProjects}
            title="Agent Alignment"
            subtitle="PhD research and open-source frameworks on detecting and mitigating misalignments of autonomous agents through interpretable, concept-based, and neurosymbolic policy design."
          />
        </div>
      </Row>
    </Container>
  );
}
