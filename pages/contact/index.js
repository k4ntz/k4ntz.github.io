import Seo from '@/components/seo';
import config, { labels } from '@/lib/content';
import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

function obfuscateEmail(email) {
  if (!email) return '';
  const [local, domain] = email.split('@');
  if (!domain) return email;
  return `${local.replace(/\./g, ' [dot] ')} [at] ${domain.replace(/\./g, ' [dot] ')}`;
}

const PROFILE_META = {
  'Google Scholar': {
    subtitle: 'Full publication record, citations, and h-index',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917l-7.5-3.5Z" />
        <path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466 4.176 9.032Z" />
      </svg>
    ),
  },
  GitHub: {
    subtitle: 'Open-source RL environments, neurosymbolic code, and robotics repos',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
      </svg>
    ),
  },
  LinkedIn: {
    subtitle: 'Professional profile, research background, and industry updates',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
      </svg>
    ),
  },
};

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const email = config.email || '';
  const location = config.location || 'Munich, Germany';

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = email;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const profiles = Object.entries(config.footerLinks || {}).map(([label, url]) => ({
    label,
    url,
    subtitle: PROFILE_META[label]?.subtitle || url.replace(/^https?:\/\//, ''),
    icon: PROFILE_META[label]?.icon || (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm7.5-6.923c-.67.204-1.335.82-1.887 1.855A7.97 7.97 0 0 0 5.145 4H7.5V1.077z" />
      </svg>
    ),
  }));

  if (config.resume) {
    profiles.push({
      label: 'Curriculum Vitae (PDF)',
      url: config.resume,
      subtitle: 'Auto-generated LaTeX CV synced with this website',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
          <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z" />
          <path d="M4.5 9a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5z" />
        </svg>
      ),
    });
  }

  return (
    <Container className="contact swiss-container mb-5">
      <Seo
        title="Contact"
        path="/contact"
        description={`Contact ${config.name} for research collaborations, talks, or robotics and AI alignment inquiries.`}
      />

      <header className="editorial-page-header">
        <div className="editorial-page-eyebrow">Get in Touch</div>
        <h1>{labels.contactHeading}</h1>
        <p className="editorial-page-subtitle">{labels.contactIntro}</p>
      </header>

      {/* Primary Email & Location Card */}
      <div className="contact-primary-card p-4 mb-4">
        <Row className="align-items-center g-3">
          <Col md={7}>
            <div className="text-uppercase small text-muted fw-semibold mb-1">Email</div>
            <div className="fs-5 fw-semibold font-monospace email-obfuscated mb-2">
              {obfuscateEmail(email)}
            </div>
            <div className="d-inline-flex align-items-center text-secondary small">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
              </svg>
              <span>{location}</span>
            </div>
          </Col>
          <Col md={5} className="d-flex flex-wrap gap-2 justify-content-md-end">
            <Button
              variant={copied ? 'success' : 'primary'}
              onClick={handleCopyEmail}
              className="d-inline-flex align-items-center px-3"
            >
              {copied ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                    <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z" />
                    <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z" />
                  </svg>
                  Copy Email
                </>
              )}
            </Button>
          </Col>
        </Row>
      </div>

      {/* Profile Cards */}
      <h2 className="h5 text-muted text-uppercase fw-semibold mb-3 mt-4" style={{ letterSpacing: '0.04em' }}>
        Profiles &amp; Links
      </h2>
      <Row className="g-3">
        {profiles.map((profile) => (
          <Col md={6} key={profile.label}>
            <a
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-profile-card text-decoration-none d-flex align-items-start gap-3 p-3 h-100"
            >
              <div className="contact-profile-icon flex-shrink-0 mt-1">
                {profile.icon}
              </div>
              <div className="flex-grow-1">
                <div className="fw-semibold d-flex align-items-center justify-content-between">
                  <span>{profile.label}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="opacity-50" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0v-6z" />
                  </svg>
                </div>
                <div className="small text-secondary mt-1">{profile.subtitle}</div>
              </div>
            </a>
          </Col>
        ))}
      </Row>

      <div className={`copied-alert ${copied ? 'show' : ''}`}>
        Email copied to clipboard
      </div>
    </Container>
  );
}
