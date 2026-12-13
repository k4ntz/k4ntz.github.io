import { Row, Col, Button, Badge } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { getLinkMeta, ExternalArrowIcon } from "./linkMeta";
import ReactMarkdown from "react-markdown";
gsap.registerPlugin(ScrollTrigger);

// Description bullets are markdown: render inline (no <p> wrapper) and open links in a new tab.
const descriptionMarkdownComponents = {
    p: ({ children }) => <>{children}</>,
    a: ({ href, children }) => (
        <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    ),
};

const InternalArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="ms-1" viewBox="0 0 16 16">
        <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
    </svg>
);

export default function Experience({ jsonExperiences, title, subtitle, isExperience }) {
    return (
        <div className="mt-5">
            <h1 className="mb-2" id={title.toLowerCase().replace(/\s+/g, '-')}>
                {title}
            </h1>
            {subtitle && (
                <p className="text-secondary mb-4" style={{ maxWidth: '760px', fontSize: '1.05rem' }}>
                    {subtitle}
                </p>
            )}
            {
                jsonExperiences.filter(exp => exp.show_on_website !== false).map((experience, index) => {
                    return (
                        <ExperienceTile key={index} experience={experience} isExperience={isExperience} />
                    )
                })
            }
        </div>
    )
}

function ExperienceTile({ isExperience, experience }) {
    const ref = useRef(null);
    useEffect(() => {
        gsap.from(ref.current, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            ease: 'ease',
            scrollTrigger: {
                trigger: ref.current,
                start: 'top 85%',
            },
        });
    }, []);

    const isInternalPage = (url) => typeof url === 'string' && url.startsWith('/') && !url.endsWith('.pdf');

    return (
        <Row className="mb-3 p-3 experience align-items-center" ref={ref}>
            <Col md={isExperience ? 2 : 4} className="d-flex align-items-center justify-content-center flex-column text-center mb-3 mb-md-0">
                <div
                    className={isExperience ? "exp-logo-wrap" : "project-thumb-wrap"}
                    style={{
                        width: isExperience ? '96px' : '100%',
                        height: isExperience ? '96px' : '220px',
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: isExperience ? '50%' : '10px',
                    }}
                >
                    <Image
                        src={experience.image ?? "/images/placeholder.png"}
                        fill
                        sizes={isExperience ? '96px' : '(max-width: 768px) 100vw, 33vw'}
                        style={{
                            borderRadius: isExperience ? '50%' : '10px',
                            objectFit: experience.imageFit || 'cover',
                        }}
                        alt={experience.organization || experience.title}
                    />
                </div>
                {experience.organization && (
                    <h6 className="mt-2 mb-0">{experience.organization}</h6>
                )}
            </Col>
            <Col md={isExperience ? 4 : 3} className="d-flex align-items-center justify-content-center flex-column text-center mb-3 mb-md-0">
                <h5 className="mb-1">{experience.title}</h5>
                <div className="mb-1 text-muted small">
                    {experience.start && experience.end && experience.start !== experience.end
                        ? `${experience.start} – ${experience.end}`
                        : (experience.end || experience.start)}
                </div>
                {experience.location && (
                    <div className="mb-2 text-muted small">
                        {experience.location}
                    </div>
                )}
                {experience.skills && experience.skills.length > 0 && (
                    <div className="d-flex flex-wrap justify-content-center gap-1 mt-1 mb-2">
                        {experience.skills.map((skill, index) => (
                            <Badge key={index} bg="secondary">
                                {skill}
                            </Badge>
                        ))}
                    </div>
                )}
                {experience.links && Object.keys(experience.links).length > 0 && (
                    <div className="project-actions-group my-2 justify-content-center">
                        {Object.keys(experience.links).map((key, index) => {
                            const url = experience.links[key];
                            const meta = getLinkMeta(key, url);
                            if (isInternalPage(url)) {
                                return (
                                    <Link
                                        key={index}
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
                                    key={index}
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
                )}
                {experience.collaborators && experience.collaborators.length > 0 && (
                    <div className="small text-muted mt-1">
                        Collaborators:{' '}
                        {experience.collaborators.map((collaborator, index) => (
                            <span key={index}>
                                {collaborator.link ? (
                                    <a href={collaborator.link} target="_blank" rel="noopener noreferrer">
                                        {collaborator.name}
                                    </a>
                                ) : collaborator.name}
                                {index < experience.collaborators.length - 1 ? ', ' : ''}
                            </span>
                        ))}
                    </div>
                )}
            </Col>
            <Col md={isExperience ? 6 : 5} className="d-flex justify-content-center flex-column">
                <ul className="mb-0">
                    {experience.description !== "" ? experience.description.split('\n').filter(Boolean).map((line, index) => (
                        <li key={index} className="mb-1">
                            <ReactMarkdown components={descriptionMarkdownComponents}>{line}</ReactMarkdown>
                        </li>
                    )) : <li>In progress</li>}
                </ul>
            </Col>
        </Row>
    );
}
