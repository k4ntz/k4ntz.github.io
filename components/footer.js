import { Container } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import config, { features } from '@/lib/content';
import footerData from '@/lib/footer-data.json';

export default function Footer() {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    const raw = process.env.LAST_UPDATED;
    if (!raw) return;
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return;
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- formats with the visitor's locale, which only exists in the browser
    setLastUpdated(date.toLocaleDateString(undefined, options));
  }, []);

  const counts = footerData?.counts || {};
  const latestPosts = Array.isArray(footerData?.latestPosts) ? footerData.latestPosts : [];
  const totalBuilds = (counts.robotics || 0) + (counts.projects || 0);

  const sectionLinks = [
    features.alignment && { label: 'Alignment', href: '/alignment/' },
    features.robotics && { label: 'Robotics', href: '/robotics/' },
    features.projects && { label: 'DIY Projects', href: '/projects/' },
    features.publications && { label: 'Publications', href: '/publications/' },
    features.blogs && { label: 'Blog & Guides', href: '/blogs/' },
  ].filter(Boolean);

  return (
    <footer id="site-footer" className="swiss-footer swiss-footer-editorial">
      <Container className="swiss-container">
        <div className="swiss-footer-grid">
          {/* Column 1: Identity, Archive Tally & CV Downloads */}
          <div className="swiss-footer-col-brand">
            <Link href="/" className="swiss-footer-brand">
              <span className="swiss-footer-monogram" aria-hidden="true">QD</span>
              <span>{config.name || 'Quentin Delfosse'}</span>
            </Link>

            <div className="swiss-footer-stats">
              <div>
                <strong>{counts.posts || 0}</strong>{' '}
                <span>interactive articles ({counts.figures || 0} figures)</span>
              </div>
              <div>
                <strong>{counts.publications || 0}</strong>{' '}
                <span>peer-reviewed &amp; preprint papers</span>
              </div>
              <div>
                <strong>{totalBuilds}</strong>{' '}
                <span>robotics &amp; DIY hardware builds</span>
              </div>
            </div>

            <p className="swiss-footer-bio">
              Research Scientist at Google Intrinsic in Munich, working on safe agentic AI and neurosymbolic robot control.
            </p>

            {(config.resume || config.resume_short) && (
              <div className="swiss-footer-cv-row">
                {config.resume && (
                  <a
                    href={config.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="swiss-footer-cv-btn"
                  >
                    Full CV
                  </a>
                )}
                {config.resume_short && (
                  <a
                    href={config.resume_short}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="swiss-footer-cv-btn"
                  >
                    1-Page CV
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Sections */}
          <div>
            <div className="swiss-footer-heading">Sections</div>
            <ul className="swiss-footer-list">
              {sectionLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <div className="swiss-footer-heading">Connect</div>
            <ul className="swiss-footer-list">
              {config.footerLinks &&
                Object.entries(config.footerLinks).map(([label, href]) => {
                  const isExternal = href.startsWith('http');
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              {features.blogs && (
                <li>
                  <a href="/rss.xml" target="_blank" rel="noopener noreferrer">
                    RSS Feed
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact/">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Latest Writing Thumbnails */}
          {latestPosts.length > 0 && (
            <div className="swiss-footer-col-latest">
              <div className="swiss-footer-heading">Latest Writing</div>
              <div className="swiss-footer-posts">
                {latestPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blogs/${post.slug}/`}
                    className="swiss-footer-post"
                  >
                    {post.image && (
                      <div className="swiss-footer-post-thumb">
                        <Image
                          src={post.image}
                          alt={post.title}
                          width={72}
                          height={42}
                          style={{ width: '72px', height: '42px', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                    )}
                    <div className="swiss-footer-post-body">
                      <div className="swiss-footer-post-title">{post.title}</div>
                      <div className="swiss-footer-post-meta">
                        {post.formattedDate}
                        {post.readingTime ? ` · ${post.readingTime} min` : ''}
                        {post.figureCount > 0 ? ` · ${post.figureCount} figs` : ''}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="swiss-footer-bottom">
          <div>{config.footerText || `© ${config.name || 'Quentin Delfosse'}`}</div>
          {lastUpdated && <div className="swiss-footer-meta">Updated {lastUpdated}</div>}
        </div>
      </Container>
    </footer>
  );
}
