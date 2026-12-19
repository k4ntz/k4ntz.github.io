import Seo from '@/components/seo';
import config, { features, labels } from '@/lib/content';
import React from 'react';
import Container from 'react-bootstrap/Container';
import Link from 'next/link';
import Hello from '@/components/hello';
import Experience from '@/components/experience';
import Education from '@/components/education';
import Publication from '@/components/publication';
import workExperience from '@/content/data/work-experience.json';
import skills from '@/content/data/skills.json';

const onHomepage = (entry) => entry.show_on_homepage !== false;
const workExperienceFiltered = workExperience.filter(onHomepage);

const HIGHLIGHTS = [
  {
    href: '/blogs/reasoning-models-autonomous-driving/',
    pill: 'Preprint · 2026',
    pillKind: 'new',
    meta: 'Nature Machine Intelligence',
    title: 'Reasoning Models Do Not Yet Follow Their Reasoning (KITScenes LongTail)',
  },
  {
    href: '/blogs/jaxatari-high-throughput-arcade/',
    pill: 'NeurIPS 2026',
    pillKind: 'venue',
    meta: 'Accepted',
    title: 'JAXAtari: High-Throughput & Modifiable Arcade Environments',
  },
  {
    href: '/robotics/',
    pill: '2026 · Munich',
    pillKind: 'venue',
    meta: 'New Role',
    title: 'Joined Google Intrinsic as Research Scientist (Agentic Robotics)',
  },
];

const RESEARCH_TRACKS = [
  {
    num: '01',
    href: '/alignment/',
    eyebrow: 'Agent Alignment',
    title: 'Alignment & Neurosymbolic RL',
    description: 'Concept bottlenecks, logical policies, reasoning faithfulness, reward hacking diagnostics, and object-centric RL benchmarks (SCoBots, NUDGE, BlendRL, OCAtari, JAXAtari).',
    cta: 'Explore Alignment',
  },
  {
    num: '02',
    href: '/robotics/',
    eyebrow: 'Embodied Control',
    title: 'Robotics & Manipulation',
    description: 'Neurosymbolic agentic AI for industrial robots at Google Intrinsic, intrinsically motivated grasping on 3D-printed arms (Thor, InMoov), and manipulation systems.',
    cta: 'Explore Robotics',
  },
  {
    num: '03',
    href: '/projects/',
    eyebrow: 'Hardware & Making',
    title: 'DIY & Maker Projects',
    description: 'Hands-on hardware and fabrication builds: HAIML-9000 talking lab replica, 3D-printed TerraForming Mars & magnetic Quarto boards, DIY chess table, and 3D scanners.',
    cta: 'Explore Projects',
  },
];

export default function Home() {
  return (
    <Container className="home swiss-container">
      <Seo
        path="/"
        noTitleSuffix
        title={config.homepageTitle || (config.title ? `${config.name} — ${config.title}` : config.name)}
      />

      <Hello />

      <div className="content">
        {/* Latest Highlights Strip */}
        <section className="news-strip" aria-label="Latest Highlights">
          {HIGHLIGHTS.map((item) => (
            <Link key={item.title} href={item.href} prefetch={false} className="news-card">
              <div className="news-meta">
                <span className={`editorial-pill editorial-pill-${item.pillKind}`}>
                  {item.pill}
                </span>
                <span>{item.meta}</span>
              </div>
              <div className="news-title">{item.title}</div>
            </Link>
          ))}
        </section>

        {/* Three Research & Maker Pillars */}
        {(features.alignment || features.robotics || features.projects) && (
          <section className="tracks-grid" aria-label="Core Areas">
            {RESEARCH_TRACKS.map((track) => (
              <Link href={track.href} key={track.href} className="track-card">
                <div className="track-top">
                  <span className="track-eyebrow">{track.eyebrow}</span>
                  <span className="track-num">{track.num}</span>
                </div>
                <h2 className="track-title">{track.title}</h2>
                <p className="track-desc">{track.description}</p>
                <span className="track-cta">
                  {track.cta}
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" className="track-arrow" viewBox="0 0 16 16" aria-hidden="true">
                    <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                  </svg>
                </span>
              </Link>
            ))}
          </section>
        )}

        {/* Work Experience — Swiss Vertical Timeline */}
        {features.experience && (
          <Experience
            jsonExperiences={workExperienceFiltered}
            title={labels.experienceTitle}
            sectionIndex="Timeline · Selected Roles"
            layout="timeline"
            initialVisibleCount={1}
          />
        )}

        {/* Education — Swiss Vertical Timeline */}
        {features.education && <Education initialVisibleCount={1} />}

        {/* Selected Publications */}
        {features.publications && (
          <section className="mt-5">
            <Publication
              hideGraph
              selectedOnly
              defaultType="conference"
              heading="Selected Publications"
              initialVisibleCount={1}
            />
            <div className="text-center mt-4">
              <Link href="/publications/" prefetch={false} className="btn btn-swiss-secondary d-inline-flex align-items-center gap-2 px-4">
                <span>View All Publications &amp; Topic Graph</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                  <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                </svg>
              </Link>
            </div>
          </section>
        )}

        {/* Skills & Languages */}
        {features.skills && skills && (
          <section className="mt-5">
            <div className="editorial-section-head">
              <h2 id="skills">Skills &amp; Languages</h2>
              <span className="editorial-section-index">Technical Stack</span>
            </div>
            <Skills skills={skills} />
          </section>
        )}
      </div>
    </Container>
  );
}

const toTitleCase = (word) => word.charAt(0).toUpperCase() + word.slice(1);

const skillCategoryName = (key) =>
  labels.skillCategories[key] ||
  key.split('-').map((word) => (word === 'and' ? '&' : toTitleCase(word))).join(' ');

function Skills({ skills }) {
  return (
    <dl className="skills-grid">
      {Object.keys(skills)
        .filter((key) => key !== 'resume_skills')
        .map((key) => (
          <React.Fragment key={key}>
            <dt>{skillCategoryName(key)}</dt>
            <dd>
              {skills[key].map((skill) => (
                <span key={skill} className="swiss-chip">
                  {skill}
                </span>
              ))}
            </dd>
          </React.Fragment>
        ))}
    </dl>
  );
}
