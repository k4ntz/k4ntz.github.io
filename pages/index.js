import Seo from '@/components/seo';
import config, { features, labels } from '@/lib/content';
import React from 'react';
import { Row, Col, Badge } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Link from 'next/link';
import Hello from '@/components/hello';
import Experience from "@/components/experience";
import Education from '@/components/education';
import Publication from '@/components/publication';
import workExperience from "@/content/data/work-experience.json";
import skills from "@/content/data/skills.json";

const onHomepage = (entry) => entry.show_on_homepage !== false;
const workExperienceFiltered = workExperience.filter(onHomepage);

const RESEARCH_TRACKS = [
  {
    href: '/alignment',
    eyebrow: 'PhD Research · Agent Alignment',
    title: 'Alignment & Neurosymbolic RL',
    description: 'Concept bottlenecks, logical policies, reasoning faithfulness, reward hacking diagnostics, and object-centric RL benchmarks (SCoBots, NUDGE, BlendRL, OCAtari, JAXAtari).',
    cta: 'Explore Alignment',
  },
  {
    href: '/robotics',
    eyebrow: 'Industrial & Autonomous Robotics',
    title: 'Robotics & Embodied Control',
    description: 'Neurosymbolic agentic AI for industrial robots at Google Intrinsic, intrinsically motivated grasping on 3D-printed arms (Thor, InMoov), and manipulation systems.',
    cta: 'Explore Robotics',
  },
  {
    href: '/projects',
    eyebrow: '3D Printing · Electronics · Making',
    title: 'DIY & Maker Projects',
    description: 'Hands-on hardware and fabrication builds: HAIML-9000 talking lab replica, 3D-printed TerraForming Mars & magnetic Quarto boards, DIY chess table, and 3D scanners.',
    cta: 'Explore Projects',
  },
];

export default function Home() {
  return (
    <Container className='home'>
      <Seo
        path="/"
        noTitleSuffix
        title={config.homepageTitle || (config.title ? `${config.name} — ${config.title}` : config.name)}
      />
      <Hello />

      <div className="content">
        {/* Three highlight cards linking to /alignment, /robotics, and /projects */}
        {(features.alignment || features.robotics || features.projects) && (
          <Row className="g-4 mt-2 mb-4">
            {RESEARCH_TRACKS.map((track) => (
              <Col md={4} key={track.href}>
                <Link href={track.href} className="track-card text-decoration-none d-flex flex-column h-100 p-4">
                  <span className="track-eyebrow text-uppercase small fw-semibold mb-2">
                    {track.eyebrow}
                  </span>
                  <h2 className="h4 fw-bold mb-2 track-title">{track.title}</h2>
                  <p className="text-secondary mb-3 flex-grow-1" style={{ lineHeight: 1.6 }}>
                    {track.description}
                  </p>
                  <span className="track-cta fw-semibold d-inline-flex align-items-center">
                    {track.cta}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="ms-2 track-arrow" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                    </svg>
                  </span>
                </Link>
              </Col>
            ))}
          </Row>
        )}

        {/* Work Experience before Education */}
        {features.experience && (
          <Experience
            jsonExperiences={workExperienceFiltered}
            title={labels.experienceTitle}
            isExperience
          />
        )}

        {/* Education */}
        {features.education && <Education />}

        {/* Selected Publications */}
        {features.publications && (
          <div className="mt-5">
            <Publication
              hideGraph
              selectedOnly
              defaultType="conference"
              heading="Selected Publications"
            />
            <div className="text-center mt-4">
              <Link href="/publications" className="btn btn-outline-secondary btn-lg d-inline-flex align-items-center px-4">
                View All Publications &amp; Topic Graph
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="ms-2" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                </svg>
              </Link>
            </div>
          </div>
        )}

        {/* Skills & Languages */}
        {features.skills && skills && (
          <div className="mt-5">
            <h1 className="mb-3" id="skills">
              Skills &amp; Languages
            </h1>
            <Skills skills={skills} />
          </div>
        )}
      </div>
    </Container>
  );
}

const toTitleCase = (word) => word.charAt(0).toUpperCase() + word.slice(1);

const skillCategoryName = (key) =>
  labels.skillCategories[key] ||
  key.split("-").map((word) => (word === "and" ? "&" : toTitleCase(word))).join(" ");

function Skills({ skills }) {
  return (
    <dl className="skills-grid">
      {Object.keys(skills).filter(key => key !== "resume_skills").map((key) => (
        <React.Fragment key={key}>
          <dt>{skillCategoryName(key)}</dt>
          <dd>
            {skills[key].map((skill) => (
              <Badge key={skill} bg="secondary">{skill}</Badge>
            ))}
          </dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
