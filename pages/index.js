import React, { useEffect, useLayoutEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Link from 'next/link';
import Image from 'next/image';
import Seo from '@/components/seo';
import Hello from '@/components/hello';
import config, { features, labels } from '@/lib/content';
import workExperience from '@/content/data/work-experience.json';
import educationData from '@/content/data/education.json';
import skills from '@/content/data/skills.json';
import publications from '@/content/data/publications.json';
import roboticsData from '@/content/data/robotics.json';
import projectsData from '@/content/data/projects.json';

const workExperienceVisible = workExperience.filter(
  (entry) => entry && entry.show_on_homepage !== false && entry.show_on_website !== false
);
const educationVisible = educationData.filter(
  (entry) => entry && entry.show_on_website !== false
);
const publicationsVisible = publications.filter(
  (pub) => pub && pub.show_on_website !== false
);
const FEATURED_PUB_PREFIXES = [
  'JAXAtari:',
  'Reasoning Models Do Not Yet Follow Their Reasoning',
  'BlendRL:',
];

const selectedPublications = (() => {
  const highlighted = publicationsVisible.filter((p) => p.selected || p.show_on_homepage);
  const pool = highlighted.length > 0 ? highlighted : publicationsVisible;
  const pinned = [];
  const rest = [];
  for (const prefix of FEATURED_PUB_PREFIXES) {
    const match = pool.find((p) => p.title && p.title.startsWith(prefix));
    if (match && !pinned.includes(match)) pinned.push(match);
  }
  for (const pub of pool) {
    if (!pinned.includes(pub)) rest.push(pub);
  }
  return [...pinned, ...rest];
})();

// Only research-focused categories belong in the homepage "Interactive Research Articles" spotlight
const RESEARCH_ARTICLE_CATEGORIES = new Set(['Paper Summaries', 'Learning Guides']);

// Curated cohesive Swiss Editorial white-grid illustrations for the 4x2 visual explainers card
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

const RAIL_SECTIONS = [
  { id: 'pane-1', label: '01 · Intro' },
  { id: 'pane-2', label: '02 · Visuals' },
  { id: 'pane-3', label: '03 · Areas' },
  { id: 'pane-4', label: '04 · CV' },
  { id: 'site-footer', label: '05 · Footer' },
];

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);

function firstDescriptionLine(desc) {
  if (!desc) return '';
  if (Array.isArray(desc)) return desc[0] || '';
  return String(desc).split('\n')[0] || '';
}

function formatDateRange(start, end) {
  if (start && end) return `${start} – ${end}`;
  return start || end || '';
}

function getPublicationAction(pub) {
  const entries = Object.entries(pub.links || {});
  const blogEntry = entries.find(
    ([k, v]) => k.toLowerCase().includes('summary') || String(v).startsWith('/blogs/')
  );
  if (blogEntry) {
    return { href: blogEntry[1], label: 'Paper Summary →', external: false };
  }
  const extEntry = entries.find(([, v]) => String(v).startsWith('http'));
  if (extEntry) {
    return { href: extEntry[1], label: 'Paper ↗', external: true };
  }
  return null;
}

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

  const researchPosts = postsMeta.filter((p) => RESEARCH_ARTICLE_CATEGORIES.has(p.category));
  const spotlightPost = researchPosts.find((p) => p.image) || researchPosts[0] || null;
  const swissWallSet = new Set(SWISS_WALL_SLUGS);
  const secondarySpotlightPost =
    researchPosts.find(
      (p) => p.image && (!spotlightPost || p.slug !== spotlightPost.slug) && !swissWallSet.has(p.slug)
    ) ||
    researchPosts.find((p) => p.image && (!spotlightPost || p.slug !== spotlightPost.slug)) ||
    null;
  const bySlug = new Map(postsMeta.map((p) => [p.slug, p]));
  const swissWallPosts = SWISS_WALL_SLUGS
    .map((slug) => bySlug.get(slug))
    .filter((p) => p && p.image && (!spotlightPost || p.slug !== spotlightPost.slug))
    .slice(0, 8);

  const visiblePubs = publications.filter((p) => p && p.show_on_website !== false);
  const visibleRobotics = roboticsData.filter((r) => r && r.show_on_website !== false);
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
      secondarySpotlightPost,
      swissWallPosts,
      topicIndex,
    },
  };
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function Home({ counts, spotlightPost, secondarySpotlightPost, swissWallPosts, topicIndex }) {
  const [activePane, setActivePane] = useState('pane-1');
  const [openGroups, setOpenGroups] = useState({ exp: false, edu: false, pub: false });

  useIsomorphicLayoutEffect(() => {
    document.documentElement.classList.add('home-snap-enabled');
    return () => {
      document.documentElement.classList.remove('home-snap-enabled', 'has-expanded-cv');
    };
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActivePane('site-footer');
        return;
      }
      const probeY = 64 + (window.innerHeight - 64) * 0.42;
      let current = 'pane-1';
      for (const sec of RAIL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = sec.id;
          break;
        }
      }
      setActivePane(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    const anyOpen = openGroups.exp || openGroups.edu || openGroups.pub;
    document.documentElement.classList.toggle('has-expanded-cv', anyOpen);
  }, [openGroups]);

  const jumpTo = (id) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 900;
    const mobileMap = {
      'pane-2': 'pane-2a',
      'pane-3': 'pane-3a',
      'pane-4': 'pane-4a',
    };
    const resolvedId = isMobile && mobileMap[id] ? mobileMap[id] : id;
    const el = document.getElementById(resolvedId) || document.getElementById(id);
    if (el) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: id === 'site-footer' ? 'end' : 'start',
      });
    }
  };

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const researchTracks = [
    {
      num: '01',
      href: '/alignment/',
      eyebrow: 'Agent Alignment',
      title: 'Alignment & Neurosymbolic RL',
      image: '/images/home/pillar-alignment.jpg',
      imageAlt:
        'Isometric Swiss technical diagram of a frosted-glass symbolic decision-tree plate blocking a misaligned orange shortcut while guiding an aligned cobalt-blue path to its target beacon.',
      cta: `Explore Alignment (${counts.alignmentPosts} articles)`,
    },
    {
      num: '02',
      href: '/robotics/',
      eyebrow: 'Embodied Control',
      title: 'Robotics & Manipulation',
      image: '/images/home/pillar-robotics.jpg',
      imageAlt:
        'Isometric Swiss technical diagram of a 6-DOF robotic arm grasping a cobalt-blue cube along a curved pick-and-place trajectory arc toward a recessed workbench slot.',
      cta: `Explore Robotics (${counts.robotics} projects)`,
    },
    {
      num: '03',
      href: '/projects/',
      eyebrow: 'Hardware & Making',
      title: 'DIY & Maker Projects',
      image: '/images/home/pillar-diy.jpg',
      imageAlt:
        'Isometric Swiss technical diagram of a desktop 3D printer, interlocking hexagonal board-game tiles, minimalist chess pieces, and a compact optical-lens smart speaker console.',
      cta: `Explore Projects (${counts.projects} builds)`,
    },
  ];

  const expList = openGroups.exp ? workExperienceVisible : workExperienceVisible.slice(0, 1);
  const eduList = openGroups.edu ? educationVisible : educationVisible.slice(0, 1);
  const pubList = openGroups.pub ? selectedPublications : selectedPublications.slice(0, 3);

  return (
    <div className="home home-snap-page">
      <Seo
        path="/"
        noTitleSuffix
        title={config.homepageTitle || (config.title ? `${config.name} — ${config.title}` : config.name)}
      />

      {/* Right-Edge Minimal Swiss Section Progress Rail */}
      <nav className="snap-rail" aria-label="Homepage sections">
        {RAIL_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={`snap-rail-item${activePane === sec.id ? ' is-active' : ''}`}
            onClick={() => jumpTo(sec.id)}
            aria-label={`Jump to ${sec.label}`}
          >
            <span className="snap-rail-label">{sec.label}</span>
            <span className="snap-rail-tick" aria-hidden="true" />
          </button>
        ))}
      </nav>

      {/* PANE 1 · Identity & Archive Overview */}
      <section id="pane-1" className="snap-pane" aria-label="Introduction">
        <Container className="swiss-container">
          <Hello onSeeCv={() => jumpTo('pane-4')} />

          <div className="home-count-strip" aria-label="Archive overview">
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
          </div>
        </Container>

        <button type="button" className="snap-cue-btn" onClick={() => jumpTo('pane-2')}>
          <span>02 · Interactive Research</span>
          <span aria-hidden="true">↓</span>
        </button>
      </section>

      {/* PANE 2 · Featured Visual Spotlight + White-Framed 4x2 Swiss Visual Explainers */}
      {spotlightPost && (
        <section id="pane-2" className="snap-pane is-alt has-mobile-split" aria-label="Interactive Research Articles">
          <Container className="swiss-container">
            <div id="pane-2a" className="mobile-pane mobile-pane-alt">
              <div className="editorial-section-head">
                <h2>Interactive Research Articles</h2>
                <Link href="/blogs/" className="editorial-section-link">
                  Browse all {counts.posts} articles →
                </Link>
              </div>

              <div className="home-spotlight-stack">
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
                        sizes="(max-width: 820px) 50vw, 480px"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  )}
                </article>

                {secondarySpotlightPost && (
                  <article className="home-spotlight-card home-spotlight-card-mobile-extra has-primary-link">
                    <div className="home-spotlight-copy">
                      <div className="home-spotlight-eyebrow">
                        <span>{secondarySpotlightPost.category}</span>
                        {secondarySpotlightPost.formattedDate && (
                          <span>· {secondarySpotlightPost.formattedDate}</span>
                        )}
                      </div>
                      <h3 className="home-spotlight-title">
                        <Link
                          href={`/blogs/${secondarySpotlightPost.slug}/`}
                          className="split-card-stretched-link"
                        >
                          {secondarySpotlightPost.title}
                        </Link>
                      </h3>
                      <p className="home-spotlight-desc">{secondarySpotlightPost.description}</p>
                      <div className="home-spotlight-meta">
                        {secondarySpotlightPost.readingTime && (
                          <span>{secondarySpotlightPost.readingTime} min read</span>
                        )}
                        {secondarySpotlightPost.figureCount > 0 && (
                          <span className="blog-card-figs-cue">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                            </svg>
                            <span>{secondarySpotlightPost.figureCount} interactive figs</span>
                          </span>
                        )}
                        <span className="home-spotlight-read">Read Article →</span>
                      </div>
                    </div>
                    {secondarySpotlightPost.image && (
                      <div className="home-spotlight-media">
                        <Image
                          src={secondarySpotlightPost.image}
                          alt={secondarySpotlightPost.title}
                          fill
                          sizes="(max-width: 820px) 50vw, 480px"
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                    )}
                  </article>
                )}
              </div>

              {swissWallPosts.length > 0 && (
                <button type="button" className="snap-cue-btn mobile-snap-cue" onClick={() => jumpTo('pane-2b')}>
                  <span>Visual Explainers</span>
                  <span aria-hidden="true">↓</span>
                </button>
              )}
            </div>

            {swissWallPosts.length > 0 && (
              <div id="pane-2b" className="mobile-pane">
                <div className="editorial-section-head mobile-only-head">
                  <h2>Visual Explainers</h2>
                  <Link href="/blogs/" className="editorial-section-link">
                    All {counts.posts} articles →
                  </Link>
                </div>

                <div className="home-swiss-wall-card">
                  <div className="home-swiss-wall-head">
                    <span>Selected Visual Explainers</span>
                    <span>
                      <span className="desktop-only-inline">Hover or </span>
                      <span className="mobile-tap-lead">tap</span> any illustration to open
                    </span>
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
                          sizes="(max-width: 820px) 50vw, 25vw"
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

                <button type="button" className="snap-cue-btn mobile-snap-cue" onClick={() => jumpTo('pane-3a')}>
                  <span>03 · Research &amp; Maker Areas</span>
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            )}
          </Container>

          <button type="button" className="snap-cue-btn" onClick={() => jumpTo('pane-3')}>
            <span>03 · Research &amp; Maker Areas</span>
            <span aria-hidden="true">↓</span>
          </button>
        </section>
      )}

      {/* PANE 3 · Research & Maker Areas + 4x2 Research Topic Index */}
      <section id="pane-3" className="snap-pane has-mobile-split" aria-label="Research and Maker Areas">
        <Container className="swiss-container">
          {(features.alignment || features.robotics || features.projects) && (
            <div id="pane-3a" className="mobile-pane mobile-pane-alt">
              <div className="editorial-section-head">
                <h2>Research &amp; Maker Areas</h2>
                <span className="editorial-section-index">03 · Three Pillars</span>
              </div>
              <div className="tracks-grid">
                {researchTracks.map((track) => (
                  <Link href={track.href} key={track.href} className="track-card">
                    <div className="track-top">
                      <span className="track-eyebrow">{track.eyebrow}</span>
                      <span className="track-num">{track.num}</span>
                    </div>
                    <h3 className="track-title">{track.title}</h3>
                    <div className="track-media">
                      <Image
                        src={track.image}
                        alt={track.imageAlt}
                        fill
                        sizes="(max-width: 900px) 100vw, 33vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <span className="track-cta">
                      {track.cta}
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" className="track-arrow" viewBox="0 0 16 16" aria-hidden="true">
                        <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>

              {topicIndex && topicIndex.length > 0 && (
                <button type="button" className="snap-cue-btn mobile-snap-cue" onClick={() => jumpTo('pane-3b')}>
                  <span>Explore by Topic</span>
                  <span aria-hidden="true">↓</span>
                </button>
              )}
            </div>
          )}

          {topicIndex && topicIndex.length > 0 && (
            <div id="pane-3b" className="mobile-pane">
              <div className="editorial-section-head home-topics-head" style={{ marginTop: '0.5rem' }}>
                <h2 style={{ fontSize: '1.35rem' }}>Explore by Research Topic</h2>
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

              <button type="button" className="snap-cue-btn mobile-snap-cue" onClick={() => jumpTo('pane-4a')}>
                <span>04 · Curriculum Vitae</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          )}
        </Container>

        <button type="button" className="snap-cue-btn" onClick={() => jumpTo('pane-4')}>
          <span>04 · Curriculum Vitae</span>
          <span aria-hidden="true">↓</span>
        </button>
      </section>

      {/* PANE 4 · Compact Expandable CV Dossier (Experience, Education, Publications, Skills) */}
      <section id="pane-4" className="snap-pane is-alt is-cv has-mobile-split" aria-label="Curriculum Vitae">
        <Container className="swiss-container">
          <div id="pane-4a" className="mobile-pane mobile-pane-alt is-cv-part">
            <div className="editorial-section-head snap-cv-header">
              <div className="snap-cv-header-main">
                <h2>Curriculum Vitae</h2>
                {(config.resume || config.resume_short) && (
                  <div className="snap-cv-pdf-actions" aria-label="Download CV PDF versions">
                    {config.resume && (
                      <a
                        className="btn btn-swiss-primary snap-cv-pdf-btn d-inline-flex align-items-center justify-content-center gap-2"
                        href={config.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="button"
                      >
                        <DownloadIcon />
                        <span>Full CV (PDF<span className="snap-pdf-verbose"> version</span>)</span>
                      </a>
                    )}
                    {config.resume_short && (
                      <a
                        className="btn btn-swiss-secondary snap-cv-pdf-btn d-inline-flex align-items-center justify-content-center gap-2"
                        href={config.resume_short}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="button"
                      >
                        <DownloadIcon />
                        <span>1-Page Resume (PDF<span className="snap-pdf-verbose"> version</span>)</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
              <Link href="/publications/" prefetch={false} className="editorial-section-link snap-cv-pub-header-link">
                View all {counts.publications} publications →
              </Link>
            </div>

            <div className="snap-cv-two">
              {features.experience && (
                <div className="snap-cv-card">
                  <div className="snap-cv-card-head">
                    <h3>{labels.experienceTitle || 'Work Experience'}</h3>
                    <span className="snap-cv-card-kicker">{workExperienceVisible.length} Roles</span>
                  </div>
                  {expList.map((entry, idx) => {
                    const firstLine = firstDescriptionLine(entry.description);
                    const dates = formatDateRange(entry.start, entry.end);
                    return (
                      <div key={`${entry.title}-${idx}`} className="snap-cv-item">
                        <div className="snap-cv-row">
                          <strong className="snap-cv-role">{entry.title}</strong>
                          {dates && <span className="snap-cv-dates">{dates}</span>}
                        </div>
                        <div className="snap-cv-org">
                          {entry.organization}
                          {entry.location ? ` · ${entry.location}` : ''}
                        </div>
                        {firstLine && <p className="snap-cv-desc">{firstLine}</p>}
                      </div>
                    );
                  })}
                  {workExperienceVisible.length > 1 && (
                    <button
                      type="button"
                      className="snap-expand-btn"
                      onClick={() => toggleGroup('exp')}
                      aria-expanded={openGroups.exp}
                    >
                      {openGroups.exp
                        ? 'Collapse ▴'
                        : `Expand +${workExperienceVisible.length - 1} ▾`}
                    </button>
                  )}
                </div>
              )}

              {features.education && (
                <div className="snap-cv-card">
                  <div className="snap-cv-card-head">
                    <h3>Education</h3>
                    <span className="snap-cv-card-kicker">{educationVisible.length} Degrees</span>
                  </div>
                  {eduList.map((entry, idx) => {
                    const firstLine = firstDescriptionLine(entry.description);
                    const dates = formatDateRange(entry.start, entry.end);
                    const uni = entry.university || entry.organization || '';
                    const deg = entry.degree || entry.title || '';
                    return (
                      <div key={`${uni}-${idx}`} className="snap-cv-item">
                        <div className="snap-cv-row">
                          <strong className="snap-cv-role">{uni}</strong>
                          {dates && <span className="snap-cv-dates">{dates}</span>}
                        </div>
                        {deg && <div className="snap-cv-org">{deg}</div>}
                        {firstLine && <p className="snap-cv-desc">{firstLine}</p>}
                      </div>
                    );
                  })}
                  {educationVisible.length > 1 && (
                    <button
                      type="button"
                      className="snap-expand-btn"
                      onClick={() => toggleGroup('edu')}
                      aria-expanded={openGroups.edu}
                    >
                      {openGroups.edu
                        ? 'Collapse ▴'
                        : `Expand +${educationVisible.length - 1} ▾`}
                    </button>
                  )}
                </div>
              )}
            </div>

            <button type="button" className="snap-cue-btn mobile-snap-cue" onClick={() => jumpTo('pane-4b')}>
              <span>Selected Publications</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>

          {features.publications && selectedPublications.length > 0 && (
            <div id="pane-4b" className="mobile-pane is-cv-part">
              <div className="snap-cv-card">
                <div className="snap-cv-card-head">
                  <h3>Selected Publications</h3>
                  <span className="snap-cv-card-kicker snap-pub-kicker-desktop">
                    Featured Highlights · {counts.publications} Total
                  </span>
                  <Link href="/publications/" prefetch={false} className="editorial-section-link mobile-only-inline-link">
                    All {counts.publications} →
                  </Link>
                </div>
                {pubList.map((pub, idx) => {
                  const venue = pub.venue || pub.conference || pub.journal || '';
                  const year = String(pub.date || pub.year || '');
                  const meta =
                    year && !venue.includes(year) ? `${venue}${venue ? ' · ' : ''}${year}` : venue;
                  const action = getPublicationAction(pub);
                  return (
                    <div key={`${pub.title}-${idx}`} className="snap-pub-item">
                      <div className="snap-pub-main">
                        <div className="snap-pub-title">{pub.title}</div>
                        {meta && <div className="snap-pub-meta">{meta}</div>}
                      </div>
                      {action &&
                        (action.external ? (
                          <a
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="snap-pub-link"
                          >
                            {action.label}
                          </a>
                        ) : (
                          <Link href={action.href} className="snap-pub-link">
                            {action.label}
                          </Link>
                        ))}
                    </div>
                  );
                })}
                {selectedPublications.length > 3 && (
                  <button
                    type="button"
                    className="snap-expand-btn"
                    onClick={() => toggleGroup('pub')}
                    aria-expanded={openGroups.pub}
                  >
                    {openGroups.pub
                      ? 'Collapse ▴'
                      : `Expand +${selectedPublications.length - 3} ▾`}
                  </button>
                )}
              </div>

              <button
                type="button"
                className="snap-cue-btn mobile-snap-cue"
                onClick={() => jumpTo(features.skills && skills ? 'pane-4c' : 'site-footer')}
              >
                <span>{features.skills && skills ? 'Skills & Languages' : '05 · Footer & Links'}</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          )}

          {features.skills && skills && (
            <div id="pane-4c" className="mobile-pane mobile-pane-alt is-cv-part">
              <div className="snap-skills-card">
                <div className="snap-cv-card-head" style={{ marginBottom: '0.5rem' }}>
                  <h3 id="skills">Skills &amp; Languages</h3>
                  <span className="snap-cv-card-kicker">Technical Stack</span>
                </div>
                <Skills skills={skills} />
              </div>

              <button type="button" className="snap-cue-btn mobile-snap-cue" onClick={() => jumpTo('site-footer')}>
                <span>05 · Footer &amp; Links</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          )}
        </Container>

        <button type="button" className="snap-cue-btn" onClick={() => jumpTo('site-footer')}>
          <span>05 · Footer &amp; Links</span>
          <span aria-hidden="true">↓</span>
        </button>
      </section>
    </div>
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
