import Seo from '@/components/seo';
import config from '@/lib/content';
import React from 'react';
import Container from 'react-bootstrap/Container';
import Experience from '@/components/experience';
import diyProjects from '@/content/data/projects.json';

export default function ProjectsPage() {
  return (
    <Container className="projects swiss-container">
      <Seo
        title="Projects"
        path="/projects"
        description={`DIY, 3D printing, electronics, CAD design, and maker projects by ${config.name}.`}
      />
      <div className="content">
        <Experience
          jsonExperiences={diyProjects}
          eyebrow="03 · Hardware, CAD & Making"
          title="DIY & Maker Projects"
          subtitle="Personal hands-on builds combining 3D printing, CAD design (Fusion 360), Arduino electronics, epoxy resin casting, and woodworking."
          layout="bento"
        />
      </div>
    </Container>
  );
}
