import { Col, Row } from 'react-bootstrap';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import config, { labels } from '@/lib/content';

export default function Hello() {
  const name = config.name || '';

  return (
    <Row className='mt-4 mt-md-5 mb-5 hello align-items-center g-4'>
      <Col xs={12} md={4} className='d-flex justify-content-center'>
        <div className='animate'>
          <Image
            src={config.image || '/images/placeholder.png'}
            alt={name}
            fill
            sizes='(max-width: 768px) 240px, 320px'
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
      </Col>
      <Col xs={12} md={8} className='d-flex justify-content-center flex-column ps-md-4 text-center text-md-start'>
        <h1 className='name mb-3'>
          {name}
        </h1>
        <div className='description'>
          <ReactMarkdown>{config.intro || ''}</ReactMarkdown>
        </div>
        {(config.resume || config.resume_short) && (
          <div className='mt-3 d-flex justify-content-center justify-content-md-start gap-3 flex-wrap'>
            {config.resume && (
              <a className='btn btn-primary d-inline-flex align-items-center' href={config.resume} target='_blank' rel='noopener noreferrer' role='button'>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-arrow-down me-2" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M3.5 10a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 0 0 1h2A1.5 1.5 0 0 0 14 9.5v-8A1.5 1.5 0 0 0 12.5 0h-9A1.5 1.5 0 0 0 2 1.5v8A1.5 1.5 0 0 0 3.5 11h2a.5.5 0 0 0 0-1h-2z" />
                  <path fillRule="evenodd" d="M7.646 15.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 14.293V5.5a.5.5 0 0 0-1 0v8.793l-2.146-2.147a.5.5 0 0 0-.708.708l3 3z" />
                </svg>
                <span>{labels.resumeButton}</span>
              </a>
            )}
            {config.resume_short && (
              <a className='btn btn-outline-secondary d-inline-flex align-items-center' href={config.resume_short} target='_blank' rel='noopener noreferrer' role='button'>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-arrow-down me-2" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M3.5 10a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 0 0 1h2A1.5 1.5 0 0 0 14 9.5v-8A1.5 1.5 0 0 0 12.5 0h-9A1.5 1.5 0 0 0 2 1.5v8A1.5 1.5 0 0 0 3.5 11h2a.5.5 0 0 0 0-1h-2z" />
                  <path fillRule="evenodd" d="M7.646 15.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 14.293V5.5a.5.5 0 0 0-1 0v8.793l-2.146-2.147a.5.5 0 0 0-.708.708l3 3z" />
                </svg>
                <span>{labels.resumeShortButton}</span>
              </a>
            )}
          </div>
        )}
      </Col>
    </Row>
  );
}
