import Seo from '@/components/seo';
import config, { features, labels } from '@/lib/content';
import React from 'react';
import Container from 'react-bootstrap/Container';
import Link from 'next/link';
import Image from 'next/image';
import Hello from '@/components/hello';
import Experience from '@/components/experience';
import Education from '@/components/education';
import Publication from '@/components/publication';
import workExperience from '@/content/data/work-experience.json';
import skills from '@/content/data/skills.json';
import publications from '@/content/data/publications.json';
import roboticsData from '@/content/data/robotics.json';
import projectsData from '@/content/data/projects.json';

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

// Curated cohesive Swiss Editorial white-grid illustrations for the zero-gap visual wall
const SWISS_WALL_SLUGS = [
  'jaxatari-high-throughput-arcade',
  'llms-gaming-verifiers-rlvr',
  'hackatari-simplifications-reveal-misalignments',
  'blendrl-neurosymbolic-policy-blending',
  'ocatari-object-centric-atari',
  'scobots-concept-bottlenecks',
  'moc-object-representation-learning',
  'nudge-differentiable-logic-policies',
];

export async function getStaticProps() {
  const { readAllBlogs } = await import('@/lib/blogs');
  const allPosts = readAllBlogs();

  const postsMeta = allPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    formattedDate: p.formattedDate,
    category: p.category,
    tags: p.tags || [],
    image: p.image || null,
    description: p.description || '',
    readingTime: p.readingTime || '',
    figureCount: p.figureCount || 0,
  }));

  const spotlightPost = postsMeta.find((p) => p.image) || postsMeta[0] || null;
  const bySlug = new Map(postsMeta.map((p) => [p.slug, p]));
  const swissWallPosts = SWISS_WALL_SLUGS
    .map((slug) => bySlug.get(slug))
    .filter((p) => p && p.image && (!spotlightPost || p.slug !== spotlightPost.slug))
    .slice(0, 8);

  const visiblePubs = publications.filter((p) => p && p.show_on_website !== false);
  const visibleRobotics = roboticsData.filter((p) => p && p.show_on_website !== false);
  const visibleProjects = projectsData.filter((p) => p && p.show_on_website !== false);

  const countByTags = (needles) =>
    postsMeta.filter((p) =>
      needles.some((needle) => {
        const low = needle.toLowerCase();
        return (
          (p.category || '').toLowerCase() === low ||
          (p.tags || []).some((t) => t.toLowerCase() === low)
        );
      })
    ).length;

  const alignmentPostCount = countByTags(['Agent Alignment', 'Neurosymbolic RL', 'Reward Hacking']);
  const totalFigures = postsMeta.reduce((acc, p) => acc + (p.figureCount || 0), 0);

  const topicIndex = [
    {
      name: 'Agent Alignment',
      count: `${countByTags(['Agent Alignment'])} articles`,
      sub: 'Counterfactuals & shortcuts',
      href: '/blogs/?tag=Agent%20Alignment',
    },
    {
      name: 'JAX & JAXAtari',
      count: `${countByTags(['JAX'])} articles`,
      sub: 'GPU-accelerated pure-JAX RL',
      href: '/blogs/?tag=JAX',
    },
    {
      name: 'Neurosymbolic RL',
      count: `${countByTags(['Neurosymbolic RL', 'Concept Bottlenecks'])} articles`,
      sub: 'SCoBots, NUDGE & BlendRL',
      href: '/blogs/?tag=Neurosymbolic%20RL',
    },
    {
      name: 'Robotics & VLAs',
      count: `${countByTags(['Robotics', 'VLAs'])} articles · ${visibleRobotics.length} projects`,
      sub: 'Small VLAs, Thor & Intrinsic',
      href: '/blogs/?tag=Robotics',
    },
    {
      name: 'Reasoning & LLMs',
      count: `${countByTags(['LLMs', 'Reasoning Faithfulness'])} articles`,
      sub: 'CoT faithfulness & RLVR',
      href: '/blogs/?tag=LLMs',
    },
    {
      name: 'Object-Centric RL',
      count: `${countByTags(['Object-Centric RL'])} articles`,
      sub: 'OCAtari, MOC & HackAtari',
      href: '/blogs/?tag=Object-Centric%20RL',
    },
    {
      name: '3D Printing & DIY',
      count: `${visibleProjects.length} hardware builds`,
      sub: 'HAIML-9000, TM-3D & Chess',
      href: '/projects/',
    },
    {
      name: 'Tutorials & Guides',
      count: `${countByTags(['Tutorials'])} tutos · ${countByTags(['Learning Guides'])} guides`,
      sub: 'Docker, RTPT, RL & VLAs',
      href: '/blogs/?category=Learning%20Guides',
    },
  ];

  return {
    props: {
      counts: {
        posts: postsMeta.length,
        figures: totalFigures,
        publications: visiblePubs.length,
        robotics: visibleRobotics.length,
        projects: visibleProjects.length,
        alignmentPosts: alignmentPostCount,
      },
      spotlightPost,
      swissWallPosts,
      topicIndex,
    },
  };
}

export default function Home({ counts, spotlightPost, swissWallPosts, topicIndex }) {
  const researchTracks = [
    {
      num: '01',
      href: '/alignment/',
      eyebrow: 'Agent Alignment',
      title: 'Alignment & Neurosymbolic RL',
      description:
        'Concept bottlenecks, logical policies, reasoning faithfulness, reward hacking diagnostics, and object-centric RL benchmarks (SCoBots, NUDGE, BlendRL, OCAtari, JAXAtari).',
      cta: `Explore Alignment (${counts.alignmentPosts} articles)`,
    },
    {
      num: '02',
      href: '/robotics/',
      eyebrow: 'Embodied Control',
      title: 'Robotics & Manipulation',
      description:
        'Neurosymbolic agentic AI for industrial robots at Google Intrinsic, compact VLA architectures, intrinsically motivated grasping on 3D-printed arms (Thor, InMoov), and manipulation.',
      cta: `Explore Robotics (${counts.robotics} projects)`,
    },
    {
      num: '03',
      href: '/projects/',
      eyebrow: 'Hardware & Making',
      title: 'DIY & Maker Projects',
      description:
        'Hands-on hardware and fabrication builds: HAIML-9000 talking lab replica, 3D-printed TerraForming Mars & magnetic Quarto boards, DIY chess table, and 3D scanners.',
      cta: `Explore Projects (${counts.projects} builds)`,
    },
  ];

  return (
    <Container className="home swiss-container">
      <Seo
        path="/"
        noTitleSuffix
        title={config.homepageTitle || (config.title ? `${config.name} — ${config.title}` : config.name)}
      />

      <Hello />

      <div className="content">
        {/* Count-Driven Archive Quick Strip */}
        <section className="home-count-strip" aria-label="Archive overview">
          <Link href="/blogs/" prefetch={false} className="home-count-pill">
            <span className="home-count-num">{counts.posts}</span>
            <span>Interactive Articles</span>
            <span className="home-count-sub">({counts.figures} figs)</span>
            <span className="home-count-chev" aria-hidden="true">›</span>
          </Link>
          <Link href="/publications/" prefetch={false} className="home-count-pill">
            <span className="home-count-num">{counts.publications}</span>
            <span>Publications</span>
            <span className="home-count-chev" aria-hidden="true">›</span>
          </Link>
          <Link href="/robotics/" prefetch={false} className="home-count-pill">
            <span className="home-count-num">{counts.robotics}</span>
            <span>Robotics Projects</span>
            <span className="home-count-chev" aria-hidden="true">›</span>
          </Link>
          <Link href="/projects/" prefetch={false} className="home-count-pill">
            <span className="home-count-num">{counts.projects}</span>
            <span>DIY Hardware Builds</span>
            <span className="home-count-chev" aria-hidden="true">›</span>
          </Link>
        </section>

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
            {researchTracks.map((track) => (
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

        {/* Featured Visual Spotlight + Zero-Gap Swiss Editorial Wall */}
        {spotlightPost && (
          <section className="home-visual-section mt-5" aria-label="Featured Interactive Research">
            <div className="editorial-section-head">
              <h2>Interactive Research &amp; Visual Explainers</h2>
              <Link href="/blogs/" className="editorial-section-link">
                Browse all {counts.posts} articles →
              </Link>
            </div>

            <article className="home-spotlight-card has-primary-link">
              <div className="home-spotlight-copy">
                <div className="home-spotlight-eyebrow">
                  <span>Latest · {spotlightPost.category}</span>
                  {spotlightPost.formattedDate && <span>· {spotlightPost.formattedDate}</span>}
                </div>
                <h3 className="home-spotlight-title">
                  <Link href={`/blogs/${spotlightPost.slug}/`} className="split-card-stretched-link">
                    {spotlightPost.title}
                  </Link>
                </h3>
                <p className="home-spotlight-desc">{spotlightPost.description}</p>
                <div className="home-spotlight-meta">
                  {spotlightPost.readingTime && <span>{spotlightPost.readingTime} min read</span>}
                  {spotlightPost.figureCount > 0 && (
                    <span className="blog-card-figs-cue">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                      </svg>
                      <span>{spotlightPost.figureCount} interactive figs</span>
                    </span>
                  )}
                  <span className="home-spotlight-read">Read Article →</span>
                </div>
              </div>
              {spotlightPost.image && (
                <div className="home-spotlight-media">
                  <Image
                    src={spotlightPost.image}
                    alt={spotlightPost.title}
                    fill
                    sizes="(max-width: 820px) 100vw, 520px"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}
            </article>

            {swissWallPosts.length > 0 && (
              <div className="home-swiss-wall-wrap">
                <div className="home-swiss-wall-head">
                  <span>Selected Visual Explainers</span>
                  <span>Hover or tap any illustration to open</span>
                </div>
                <div className="home-swiss-wall">
                  {swissWallPosts.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blogs/${post.slug}/`}
                      className="home-swiss-tile"
                      aria-label={post.title}
                    >
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        style={{ objectFit: 'cover' }}
                      />
                      <div className="home-swiss-tile-overlay">
                        <span className="home-swiss-tile-meta">
                          {post.category}
                          {post.figureCount > 0 ? ` · ${post.figureCount} figs` : ''}
                        </span>
                        <span className="home-swiss-tile-title">{post.title}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Compact 4×2 Research Stack & Topic Index Grid */}
        {topicIndex && topicIndex.length > 0 && (
          <section className="home-topics-section mt-5" aria-label="Research Topics and Stacks">
            <div className="editorial-section-head">
              <h2>Explore by Research Topic</h2>
              <span className="editorial-section-index">Index · {topicIndex.length} Themes</span>
            </div>
            <div className="home-topic-grid">
              {topicIndex.map((topic) => (
                <Link key={topic.name} href={topic.href} prefetch={false} className="home-topic-tile">
                  <div className="home-topic-top">
                    <span className="home-topic-name">{topic.name}</span>
                    <span className="home-topic-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="home-topic-count">{topic.count}</div>
                  <div className="home-topic-sub">{topic.sub}</div>
                </Link>
              ))}
            </div>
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
                <span>View All {counts.publications} Publications &amp; Topic Graph</span>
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
