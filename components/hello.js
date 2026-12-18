import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import config, { labels } from '@/lib/content';

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);

const SOCIAL_ICONS = {
  'Google Scholar': (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917l-7.5-3.5Z" />
      <path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466 4.176 9.032Z" />
    </svg>
  ),
  GitHub: (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  ),
  LinkedIn: (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
    </svg>
  ),
};

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const introMarkdownComponents = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  ),
};

export default function Hello() {
  const name = config.name || '';
  const statusParts = [
    'Research Scientist',
    config.institution,
    config.location ? config.location.split(',')[0] : '',
  ].filter(Boolean);

  const socialEntries = Object.entries(config.footerLinks || {});

  return (
    <section className="swiss-hero" aria-label="Introduction">
      <div className="hero-identity">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span className="status-parts">
            {statusParts.map((part, idx) => (
              <span key={part} className="status-part">
                {part}
                {idx < statusParts.length - 1 && (
                  <span className="status-sep" aria-hidden="true"> · </span>
                )}
              </span>
            ))}
          </span>
        </div>
        <h1 className="name">{name}</h1>
      </div>

      <div className="hero-bio">
        <ReactMarkdown components={introMarkdownComponents}>
          {config.intro || ''}
        </ReactMarkdown>
      </div>

      <div className="hero-actions">
        {config.resume && (
          <a
            className="btn btn-swiss-primary hero-cv-btn d-inline-flex align-items-center justify-content-center gap-2"
            href={config.resume}
            target="_blank"
            rel="noopener noreferrer"
            role="button"
          >
            <DownloadIcon />
            <span>{labels.resumeButton}</span>
          </a>
        )}
        {config.resume_short && (
          <a
            className="btn btn-swiss-secondary hero-cv-btn d-inline-flex align-items-center justify-content-center gap-2"
            href={config.resume_short}
            target="_blank"
            rel="noopener noreferrer"
            role="button"
          >
            <DownloadIcon />
            <span>{labels.resumeShortButton}</span>
          </a>
        )}

        <div className="hero-social-row">
          {socialEntries.map(([label, url]) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              title={label}
              aria-label={label}
            >
              {SOCIAL_ICONS[label] || label.slice(0, 2)}
            </a>
          ))}
          <Link
            href="/contact"
            className="hero-social-btn"
            title="Contact & Email"
            aria-label="Contact & Email"
          >
            <MailIcon />
          </Link>
        </div>
      </div>

      <div className={`hero-portrait-wrap${config.imageDark ? ' has-dark-variant' : ''}`}>
        <Image
          src={config.image || '/images/placeholder.png'}
          alt={name}
          fill
          sizes="(max-width: 820px) 144px, 232px"
          className="hero-portrait-img hero-portrait-light"
          style={{ objectFit: 'cover' }}
          priority
        />
        {config.imageDark && (
          <Image
            src={config.imageDark}
            alt={name}
            fill
            sizes="(max-width: 820px) 144px, 232px"
            className="hero-portrait-img hero-portrait-dark"
            style={{ objectFit: 'cover' }}
            priority
          />
        )}
      </div>
    </section>
  );
}
