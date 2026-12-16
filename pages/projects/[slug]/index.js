import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeRaw from 'rehype-raw';
import remarkFrontmatter from 'remark-frontmatter';
import Link from 'next/link';
import Image from 'next/image';
import { Container, Badge, Button } from 'react-bootstrap';
import Seo from '@/components/seo';
import { getLinkMeta, ExternalArrowIcon } from '@/components/linkMeta';
import { markdownComponents } from '@/lib/markdown';
import ArticleLightboxProvider from '@/components/photoLightbox';

export async function getStaticPaths() {
    const { readAllProjectPages } = await import('@/lib/projects');
    return {
        paths: readAllProjectPages().map((page) => ({ params: { slug: page.slug } })),
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    const { readProjectPage } = await import('@/lib/projects');
    const project = readProjectPage(params.slug);
    return { props: { project } };
}

export default function ProjectDetailPage({ project }) {
    return (
        <Container className="robotics-detail project-detail swiss-container mt-4 mb-5">
            <Seo
                title={project.title}
                description={project.description}
                path={`/projects/${project.slug}`}
                image={project.image || undefined}
                type="article"
            />

            <div className="mb-4">
                <Link href="/projects" className="btn btn-outline-secondary btn-sm action-pill-btn d-inline-flex align-items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="me-1" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5z" />
                    </svg>
                    Back to Projects
                </Link>
            </div>

            <article className="robotics-article mx-auto" style={{ maxWidth: '860px' }}>
                <header className="mb-4">
                    <h1 className="mb-2">{project.title}</h1>
                    {project.subtitle && (
                        <p className="lead text-secondary mb-3">{project.subtitle}</p>
                    )}
                    <div className="d-flex flex-wrap align-items-center gap-2 text-muted small font-mono-meta mb-3">
                        {project.organization && <span className="fw-semibold">{project.organization}</span>}
                        {project.organization && project.date && <span>·</span>}
                        {project.date && <span>{project.date}</span>}
                        {project.readingTime && (
                            <>
                                <span>·</span>
                                <span>{project.readingTime} min read</span>
                            </>
                        )}
                    </div>
                    {project.tags && project.tags.length > 0 && (
                        <div className="d-flex flex-wrap gap-1 mb-3">
                            {project.tags.map((tag) => (
                                <Badge key={tag} bg="secondary">{tag}</Badge>
                            ))}
                        </div>
                    )}
                    {project.links && Object.keys(project.links).length > 0 && (
                        <div className="project-actions-group mb-4">
                            {Object.entries(project.links).map(([key, url]) => {
                                const meta = getLinkMeta(key, url);
                                const isInternal = typeof url === 'string' && url.startsWith('/') && !url.endsWith('.pdf');
                                if (isInternal) {
                                    return (
                                        <Link
                                            key={key}
                                            href={url}
                                            className="btn btn-primary btn-sm action-pill-btn d-inline-flex align-items-center"
                                        >
                                            <span>{key}</span>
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
                    )}
                    {project.image && !project.hideHeroImage && (
                        <div className="robotics-hero-image position-relative mb-4">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(max-width: 900px) 100vw, 860px"
                                style={{ objectFit: 'cover', borderRadius: '12px' }}
                                priority
                            />
                        </div>
                    )}
                </header>

                <ArticleLightboxProvider showFilmstrip>
                    <div className="markdown-body robotics-markdown">
                        <ReactMarkdown
                            remarkPlugins={[[remarkGfm, { singleTilde: false }], remarkFrontmatter]}
                            rehypePlugins={[[rehypeHighlight, { ignoreMissing: true }], rehypeSlug, rehypeRaw]}
                            components={markdownComponents}
                        >
                            {project.content}
                        </ReactMarkdown>
                    </div>
                </ArticleLightboxProvider>
            </article>
        </Container>
    );
}
