import Seo from '@/components/seo';
import config from '@/lib/content';
import React from 'react';
import { Row } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Experience from "@/components/experience";
import roboticsProjects from "@/content/data/robotics.json";

export default function RoboticsPage() {
  return (
    <Container className='robotics'>
      <Seo
        title="Robotics"
        path="/robotics"
        description={`Agentic AI for robot control, intrinsically motivated grasping, 3D-printed robotic arms, and autonomous manipulation projects by ${config.name}.`}
      />
      <Row>
        <div className="content">
          <Experience
            jsonExperiences={roboticsProjects}
            title="Robotics"
            subtitle="From neurosymbolic agentic AI for industrial robot control at Google Intrinsic to intrinsically motivated grasping, 3D-printed open-source arms, and biomechanical locomotion research."
          />
        </div>
      </Row>
    </Container>
  );
}
