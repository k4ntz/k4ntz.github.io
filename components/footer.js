import { Container } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import config from '@/lib/content';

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

  return (
    <footer className="swiss-footer">
      <Container className="swiss-container">
        <div className="swiss-footer-inner">
          <div>
            <div style={{ fontWeight: 500, color: 'var(--text)', fontSize: '0.92rem' }}>
              {config.footerText || ''}
            </div>
            {lastUpdated && (
              <div className="swiss-footer-meta mt-1">
                Updated {lastUpdated}
              </div>
            )}
          </div>
          <div className="swiss-footer-links">
            {config.footerLinks &&
              Object.entries(config.footerLinks).map(([label, href]) => {
                const isExternal = href.startsWith('http');
                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                  >
                    {label}
                  </a>
                );
              })}
          </div>
        </div>
      </Container>
    </footer>
  );
}
