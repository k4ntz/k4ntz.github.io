import Seo from '@/components/seo';
import config, { features, labels } from '@/lib/content';
import React, { useRef, useEffect } from 'react';
import { Row, Col, Badge } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Hello from '@/components/hello';
import Experience from "@/components/experience";
import Education from '@/components/education';
import Publication from '@/components/publication';
import workExperience from "@/content/data/work-experience.json";
import skills from "@/content/data/skills.json";

gsap.registerPlugin(ScrollTrigger);

const onHomepage = (entry) => entry.show_on_homepage !== false;
const workExperienceFiltered = workExperience.filter(onHomepage);

const RESEARCH_TRACKS = [
  {
    href: '/alignment',
    eyebrow: 'PhD Research · Agent Alignment',
    title: 'Alignment & Neurosymbolic RL',
    description: 'Concept bottlenecks, neurally guided logical policies, reward hacking diagnostics, and object-centric environments (SCoBots, NUDGE, BlendRL, OCAtari, JAXtari).',
    cta: 'Explore Alignment',
  },
  {
    href: '/robotics',
    eyebrow: 'Industrial & Autonomous Robotics',
    title: 'Robotics & Embodied Control',
    description: 'Neurosymbolic agentic AI for industrial robots at Google Intrinsic, intrinsically motivated grasping on 3D-printed arms (Thor, InMoov), and manipulation systems.',
    cta: 'Explore Robotics',
  },
];

export default function Home() {
  const tracksRef = useRef(null);
  const pubViewAllRef = useRef(null);

  useEffect(() => {
    const headings = document.querySelectorAll('.content h1');
    headings.forEach((heading) => {
      gsap.from(heading, {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 85%',
        },
      });
    });

    if (tracksRef.current) {
      gsap.from(tracksRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: tracksRef.current,
          start: 'top 88%',
        },
      });
    }

    if (pubViewAllRef.current) {
      gsap.from(pubViewAllRef.current, {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: pubViewAllRef.current,
          start: 'top 90%',
        },
      });
    }
  }, []);

  return (
    <Container className='home'>
      <Seo
        path="/"
        noTitleSuffix
        title={config.homepageTitle || (config.title ? `${config.name} — ${config.title}` : config.name)}
      />
      <Row>
        <Hello />
      </Row>

      <div className="content">
        {/* Two research highlight cards linking to /alignment and /robotics */}
        {(features.alignment || features.robotics) && (
          <Row className="g-4 mt-2 mb-4" ref={tracksRef}>
            {RESEARCH_TRACKS.map((track) => (
              <Col md={6} key={track.href}>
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
          <Row>
            <Experience
              jsonExperiences={workExperienceFiltered}
              title={labels.experienceTitle}
              isExperience
            />
          </Row>
        )}

        {/* Education */}
        {features.education && (
          <Row>
            <Education />
          </Row>
        )}

        {/* Selected Publications */}
        {features.publications && (
          <Row>
            <div className="mt-5">
              <Publication
                hideGraph
                selectedOnly
                defaultType="conference"
                heading="Selected Publications"
              />
              <div ref={pubViewAllRef} className="text-center mt-3">
                <Link href="/publications" className="btn btn-outline-secondary btn-lg d-inline-flex align-items-center px-4">
                  View All Publications &amp; Topic Graph
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="ms-2" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                  </svg>
                </Link>
              </div>
            </div>
          </Row>
        )}

        {/* Skills & Languages */}
        {features.skills && skills && (
          <Row>
            <div className="mt-5">
              <h1 className="mb-3" id="skills">
                Skills &amp; Languages
              </h1>
              <Skills skills={skills} />
            </div>
          </Row>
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
  const ref = useRef(null);
  useEffect(() => {
    gsap.from(ref.current, {
      y: 24,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
      },
    });
  }, []);

  return (
    <dl className="skills-grid" ref={ref}>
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
