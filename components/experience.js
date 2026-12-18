import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from 'react-bootstrap';
import ReactMarkdown from 'react-markdown';
import ExpandToggle from '@/components/expandToggle';
import { getLinkMeta, ExternalArrowIcon } from './linkMeta';

const descriptionMarkdownComponents = {
  p: ({ children }) => <>{children}</>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  ),
};

const InternalArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="ms-1" viewBox="0 0 16 16" aria-hidden="true">
    <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
  </svg>
);

const isInternalPage = (url) => typeof url === 'string' && url.startsWith('/') && !url.endsWith('.pdf');

function formatDateRange(item) {
  if (item.start && item.end && item.start !== item.end) {
    return `${item.start} – ${item.end}`;
  }
  return item.end || item.start || '';
}

function getPrimaryInternalLink(links) {
  if (!links) return null;
  for (const url of Object.values(links)) {
    if (isInternalPage(url)) return url;
  }
  return null;
}

function isLightBackdrop(item) {
  if (!item.imageBg) return false;
  const bg = item.imageBg.trim().toLowerCase();
  return bg === '#fff' || bg === '#ffffff' || bg === '#f8fafc' || bg === 'white';
}

function ActionLinks({ links }) {
  if (!links || Object.keys(links).length === 0) return null;
  return (
    <div className="project-actions-group">
      {Object.entries(links).map(([key, url]) => {
        const meta = getLinkMeta(key, url);
        if (isInternalPage(url)) {
          return (
            <Link
              key={key}
              href={url}
              className="btn btn-primary btn-sm action-pill-btn d-inline-flex align-items-center"
            >
              <span>{key}</span>
              <InternalArrowIcon />
            </Link>
          );
        }
        return (
          <Button
            key={key}
            variant="outline-secondary"
            size="sm"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-btn d-inline-flex align-items-center"
          >
            {meta.icon}
            <span>{meta.label}</span>
            <ExternalArrowIcon />
          </Button>
        );
      })}
    </div>
  );
}

function VenuePill({ item }) {
  const org = item.organization || '';
  const date = formatDateRange(item);
  const isNew = /preprint|submitted|spotlight/i.test(org);
  const pillLabel = org.split('·')[0].trim() || date;
  const secondaryMeta = org.includes('·')
    ? org.split('·').slice(1).join('·').trim()
    : (item.location || date);

  return (
    <div className="split-meta">
      {pillLabel && (
        <span className={`editorial-pill ${isNew ? 'editorial-pill-new' : 'editorial-pill-venue'}`}>
          {pillLabel}
        </span>
      )}
      {secondaryMeta && secondaryMeta !== pillLabel && <span>{secondaryMeta}</span>}
      {date && !pillLabel.includes(date) && !secondaryMeta.includes(date) && (
        <span>· {date}</span>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   1. Swiss Vertical Timeline (Home -> Work Experience)
   -------------------------------------------------------------------------- */
function TimelineList({ items, initialVisibleCount = null, label = 'Work Experience' }) {
  const [expanded, setExpanded] = useState(false);
  const canCollapse = initialVisibleCount !== null && items.length > initialVisibleCount;
  const displayed = canCollapse && !expanded ? items.slice(0, initialVisibleCount) : items;

  return (
    <>
      <div className="swiss-timeline">
        {displayed.map((exp, idx) => {
        const dateStr = formatDateRange(exp);
        const dateMeta = [dateStr, exp.location ? exp.location.split(',')[0] : ''].filter(Boolean).join(' · ');
        const lines = exp.description ? exp.description.split('\n').filter(Boolean) : [];
        return (
          <article className="tl-item" key={`${exp.title}-${idx}`}>
            <span className="tl-dot" aria-hidden="true" />
            <div className="tl-header">
              <div className="tl-title-group">
                <h3 className="tl-role">{exp.title}</h3>
                {exp.organization && <span className="tl-org">{exp.organization}</span>}
              </div>
              {dateMeta && <span className="tl-date">{dateMeta}</span>}
            </div>
            {lines.length > 0 && (
              <ul className="tl-bullets">
                {lines.map((line, i) => (
                  <li key={i}>
                    <ReactMarkdown components={descriptionMarkdownComponents}>{line}</ReactMarkdown>
                  </li>
                ))}
              </ul>
            )}
            {exp.skills && exp.skills.length > 0 && (
              <div className="tl-chips">
                {exp.skills.map((skill) => (
                  <span key={skill} className="swiss-chip">{skill}</span>
                ))}
              </div>
            )}
            {exp.links && Object.keys(exp.links).length > 0 && (
              <div className="mt-2">
                <ActionLinks links={exp.links} />
              </div>
            )}
          </article>
        );
      })}
      </div>
      {canCollapse && (
        <ExpandToggle
          expanded={expanded}
          onToggle={() => setExpanded((v) => !v)}
          remainingCount={items.length - initialVisibleCount}
          label={label}
        />
      )}
    </>
  );
}

/* --------------------------------------------------------------------------
   2. Editorial Split Card (/alignment & featured /robotics spotlight)
   -------------------------------------------------------------------------- */
function EditorialSplitCard({ item, featured = false }) {
  const lines = item.description ? item.description.split('\n').filter(Boolean) : [];
  const primaryHref = getPrimaryInternalLink(item.links);
  const lightFrame = isLightBackdrop(item);

  const mediaBox = (
    <div
      className={`split-media ${lightFrame ? 'media-frame-light' : ''}`}
      style={
        !lightFrame && item.imageBg
          ? { backgroundColor: item.imageBg }
          : undefined
      }
    >
      <Image
        src={item.image ?? '/images/placeholder.png'}
        alt={item.title}
        fill
        loading="eager"
        sizes="(max-width: 860px) 100vw, 360px"
        style={{
          objectFit: item.imageFit || 'cover',
          padding: item.imageFit === 'contain' ? '10px' : undefined,
        }}
      />
    </div>
  );

  return (
    <article className={`editorial-split-card ${featured ? 'is-featured' : ''} ${primaryHref ? 'has-primary-link' : ''}`}>
      {mediaBox}

      <div className="split-body">
        <VenuePill item={item} />
        <h2 className="split-title">
          {primaryHref ? (
            <Link href={primaryHref} className="split-card-stretched-link text-decoration-none" style={{ color: 'inherit' }}>
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h2>

        {lines.length > 0 && (
          <ul className="split-bullets">
            {lines.map((line, i) => (
              <li key={i}>
                <ReactMarkdown components={descriptionMarkdownComponents}>{line}</ReactMarkdown>
              </li>
            ))}
          </ul>
        )}

        <div className="split-footer">
          {item.skills && item.skills.length > 0 && (
            <div className="tl-chips">
              {item.skills.map((skill) => (
                <Link
                  key={skill}
                  href={`/blogs/?tag=${encodeURIComponent(skill)}`}
                  className="swiss-chip swiss-chip-link"
                  title={`Filter blog posts by ${skill}`}
                >
                  {skill}
                </Link>
              ))}
            </div>
          )}
          <ActionLinks links={item.links} />
        </div>
      </div>
    </article>
  );
}

/* --------------------------------------------------------------------------
   3. Visual Bento Photo Card (/projects & /robotics grid)
   -------------------------------------------------------------------------- */
function BentoPhotoCard({ item }) {
  const primaryHref = getPrimaryInternalLink(item.links);
  const dateStr = formatDateRange(item);
  const firstParagraph = item.description ? item.description.split('\n').filter(Boolean)[0] : '';
  const lightFrame = isLightBackdrop(item);

  const thumb = (
    <div
      className="bento-thumb"
      style={item.imageBg ? { backgroundColor: item.imageBg } : undefined}
    >
      {dateStr && <span className="bento-badge">{dateStr}</span>}
      <Image
        src={item.image ?? '/images/placeholder.png'}
        alt={item.title}
        fill
        loading="eager"
        sizes="(max-width: 680px) 100vw, (max-width: 992px) 50vw, 33vw"
        style={{
          objectFit: item.imageFit || 'cover',
          padding: item.imageFit === 'contain' ? '10px' : undefined,
          backgroundColor: lightFrame ? 'var(--frame-light-bg)' : undefined,
        }}
      />
    </div>
  );

  return (
    <article className="bento-card">
      {primaryHref ? (
        <Link href={primaryHref} className="bento-thumb-link" aria-label={item.title}>
          {thumb}
        </Link>
      ) : (
        thumb
      )}

      <div className="bento-body">
        {item.organization && <div className="bento-org">{item.organization}</div>}
        <h2 className="bento-title">
          {primaryHref ? <Link href={primaryHref}>{item.title}</Link> : item.title}
        </h2>
        {firstParagraph && (
          <p className="bento-desc">
            <ReactMarkdown components={descriptionMarkdownComponents}>{firstParagraph}</ReactMarkdown>
          </p>
        )}

        <div className="bento-footer">
          {item.skills && item.skills.length > 0 && (
            <div className="tl-chips">
              {item.skills.slice(0, 4).map((skill) => (
                <span key={skill} className="swiss-chip">{skill}</span>
              ))}
            </div>
          )}
          <ActionLinks links={item.links} />
        </div>
      </div>
    </article>
  );
}

/* --------------------------------------------------------------------------
   Main Experience / Showcase Component
   -------------------------------------------------------------------------- */
export default function Experience({
  jsonExperiences,
  title,
  subtitle,
  eyebrow,
  sectionIndex,
  isExperience,
  layout,
  initialVisibleCount = null,
}) {
  const visibleItems = jsonExperiences.filter((exp) => exp.show_on_website !== false);
  const resolvedLayout = layout || (isExperience ? 'timeline' : 'split');
  const headingId = title ? title.toLowerCase().replace(/\s+/g, '-') : undefined;

  return (
    <section className={resolvedLayout === 'timeline' ? '' : 'pb-4'}>
      {title && resolvedLayout === 'timeline' && (
        <div className="editorial-section-head">
          <h2 id={headingId}>{title}</h2>
          {sectionIndex && <span className="editorial-section-index">{sectionIndex}</span>}
        </div>
      )}

      {title && resolvedLayout !== 'timeline' && (
        <header className="editorial-page-header">
          {eyebrow && <div className="editorial-page-eyebrow">{eyebrow}</div>}
          <h1 id={headingId}>{title}</h1>
          {subtitle && <p className="editorial-page-subtitle">{subtitle}</p>}
        </header>
      )}

      {resolvedLayout === 'timeline' && (
        <TimelineList
          items={visibleItems}
          initialVisibleCount={initialVisibleCount}
          label={title || 'Work Experience'}
        />
      )}

      {resolvedLayout === 'split' && (
        <div className="editorial-split-list">
          {visibleItems.map((item, idx) => (
            <EditorialSplitCard key={`${item.title}-${idx}`} item={item} featured={idx === 0} />
          ))}
        </div>
      )}

      {resolvedLayout === 'bento' && (
        <div className="bento-grid-3">
          {visibleItems.map((item, idx) => (
            <BentoPhotoCard key={`${item.title}-${idx}`} item={item} />
          ))}
        </div>
      )}

      {resolvedLayout === 'robotics' && (
        <>
          {visibleItems.length > 0 && (
            <div className="mb-4">
              <EditorialSplitCard item={visibleItems[0]} featured />
            </div>
          )}
          {visibleItems.length > 1 && (
            <div className="bento-grid-2">
              {visibleItems.slice(1).map((item, idx) => (
                <BentoPhotoCard key={`${item.title}-${idx}`} item={item} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
