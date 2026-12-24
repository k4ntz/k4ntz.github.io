import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeRaw from 'rehype-raw';
import remarkFrontmatter from 'remark-frontmatter';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from 'react-bootstrap';
import Seo from '@/components/seo';
import { features } from '@/lib/content';
import { markdownComponents } from '@/lib/markdown';
import ArticleLightboxProvider from '@/components/photoLightbox';
import AlignmentThreadStepper from '@/components/alignmentThreadStepper';
import SmallVlaSeriesStepper from '@/components/smallVlaSeriesStepper';
import CiteThisPaper from '@/components/citeThisPaper';
import BlogReferences from '@/components/blogReferences';
import { BlogCitationsContext } from '@/lib/citationsContext';

export async function getStaticPaths() {
  if (!features.blogs) {
    return { paths: [], fallback: false };
  }
  const { readAllBlogs } = await import('@/lib/blogs');
  return {
    paths: readAllBlogs().map((post) => ({ params: { slug: post.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  if (!features.blogs) {
    return { notFound: true };
  }
  const { readAllBlogs, readBlog } = await import('@/lib/blogs');
  const { loadBlogReferences } = await import('@/lib/bib');
  const all = readAllBlogs();
  const rawPost = readBlog(params.slug);
  const bib = loadBlogReferences(params.slug, rawPost.content, rawPost.citePaper);
  const headings = [...rawPost.headings];
  if (bib.citePapers.length > 0 && !headings.some((h) => h.id === 'cite-this-paper')) {
    headings.push({ text: 'Cite This Paper', id: 'cite-this-paper' });
  }
  if (bib.references.length > 0 && !headings.some((h) => h.id === 'references')) {
    headings.push({ text: 'References', id: 'references' });
  }
  const post = { ...rawPost, content: bib.content, headings };
  const idx = all.findIndex((p) => p.slug === params.slug);
  const prevPost = idx < all.length - 1 ? { slug: all[idx + 1].slug, title: all[idx + 1].title } : null;
  const nextPost = idx > 0 ? { slug: all[idx - 1].slug, title: all[idx - 1].title } : null;
  return {
    props: {
      post,
      prevPost,
      nextPost,
      references: bib.references,
      citationMap: bib.citationMap,
      citePapers: bib.citePapers,
      bibUrl: bib.bibUrl,
      rawBib: bib.rawBib,
    },
  };
}

const EMPTY_REFERENCES = [];
const EMPTY_CITATION_MAP = {};
const EMPTY_CITE_PAPERS = [];

export default function BlogPostPage({
  post,
  prevPost,
  nextPost,
  references = EMPTY_REFERENCES,
  citationMap = EMPTY_CITATION_MAP,
  citePapers = EMPTY_CITE_PAPERS,
  bibUrl = null,
  rawBib = '',
}) {
  const showToc = Array.isArray(post.headings) && post.headings.length >= 3;
  const figCount = post.figureCount || 0;
  const [refsOpen, setRefsOpen] = useState(false);
  const [highlightedRef, setHighlightedRef] = useState(null);
  const highlightTimerRef = useRef(null);

  const openReference = useCallback((key) => {
    setRefsOpen(true);
    setHighlightedRef(key || null);
    if (highlightTimerRef.current) {
      window.clearTimeout(highlightTimerRef.current);
    }
    if (key) {
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedRef(null);
      }, 2800);
    }
    const targetId = key ? `ref-${key}` : 'references';
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: key ? 'center' : 'start' });
        }
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', `#${targetId}`);
        }
      });
    });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash || '';
      if (h === '#references') {
        openReference(null);
      } else if (h.startsWith('#ref-')) {
        openReference(h.slice(5));
      }
    };
    let initTimer = null;
    const initHash = window.location.hash || '';
    if (initHash === '#references' || initHash.startsWith('#ref-')) {
      initTimer = window.setTimeout(onHashChange, 0);
    }
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (initTimer) {
        window.clearTimeout(initTimer);
      }
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, [openReference]);

  const handleMarkdownClick = (e) => {
    const link = e.target && e.target.closest ? e.target.closest('a.cite-link[data-cite-key]') : null;
    if (!link) return;
    e.preventDefault();
    const key = link.getAttribute('data-cite-key');
    if (key) openReference(key);
  };

  const citationsCtx = useMemo(
    () => ({ citationMap, openReference }),
    [citationMap, openReference]
  );

  return (
    <Container className="robotics-detail blog-detail swiss-container mt-4 mb-5">
      <Seo
        title={post.title}
        description={post.description}
        path={`/blogs/${post.slug}`}
        image={post.image || undefined}
        type="article"
        publishedTime={post.isoDate || undefined}
        authors={post.authors}
        tags={post.tags}
      />

      <article className="robotics-article mx-auto" style={{ maxWidth: '860px' }}>
        <nav className="editorial-breadcrumb mb-3" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="editorial-breadcrumb-sep" aria-hidden="true">›</span>
          <Link href="/blogs/">Blog</Link>
          {post.category && (
            <>
              <span className="editorial-breadcrumb-sep" aria-hidden="true">›</span>
              <Link
                href={`/blogs/?category=${encodeURIComponent(post.category)}`}
                className="editorial-breadcrumb-current"
                title={`Filter blog posts by ${post.category}`}
              >
                {post.category}
              </Link>
            </>
          )}
        </nav>

        <header className="mb-4">
          <div className="blog-detail-head-row mb-3">
            <h1 className="mb-0">{post.title}</h1>
            <div className="blog-detail-inline-meta">
              {post.formattedDate && <span>{post.formattedDate}</span>}
              {post.formattedDate && post.readingTime && <span aria-hidden="true">·</span>}
              {post.readingTime && <span>{post.readingTime} min read</span>}
              {figCount > 0 && (
                <span
                  className="blog-card-figs-cue"
                  title="Charts and diagrams below respond to hover, tabs, and controls"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                  <span>{figCount} interactive {figCount === 1 ? 'figure' : 'figures'}</span>
                </span>
              )}
            </div>
          </div>

          {post.description && (
            <p className="lead mb-3" style={{ color: 'var(--text-muted)', fontSize: '1.08rem', lineHeight: 1.65 }}>
              {post.description}
            </p>
          )}

          {post.tags && post.tags.length > 0 && (
            <div className="tl-chips mb-4">
              {post.tags.filter((t) => t !== post.category).map((tag) => (
                <Link
                  key={tag}
                  href={`/blogs/?tag=${encodeURIComponent(tag)}`}
                  className="swiss-chip swiss-chip-link"
                  title={`Filter blog posts by ${tag}`}
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}

          {post.successorBanner && (
            <aside className="blog-successor-banner mb-4" aria-label="Modern successor notice">
              <div className="blog-successor-badge">
                <span className="blog-successor-dot" aria-hidden="true" />
                <span>{post.successorBanner.badge || 'Modern Pure-JAX Successor'}</span>
              </div>
              <div className="blog-successor-row">
                <div className="blog-successor-copy">
                  <div className="blog-successor-title">{post.successorBanner.title}</div>
                  <p className="blog-successor-text">{post.successorBanner.text}</p>
                </div>
                <div className="blog-successor-actions">
                  {post.successorBanner.ctaHref && (
                    <Link href={post.successorBanner.ctaHref} className="blog-successor-cta">
                      <span>{post.successorBanner.ctaLabel || 'Explore JAXAtari'}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                  {post.successorBanner.secondaryHref && (
                    <Link href={post.successorBanner.secondaryHref} className="blog-successor-secondary">
                      <span>{post.successorBanner.secondaryLabel}</span>
                    </Link>
                  )}
                </div>
              </div>
            </aside>
          )}

          {post.image && (
            <div className="blog-hero-cover position-relative mb-4">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 900px) 100vw, 860px"
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
          )}
        </header>

        {showToc && (
          <nav className="blog-toc mb-4" aria-label="Table of contents">
            <div className="blog-toc-label">On This Page</div>
            <ol className="blog-toc-list">
              {post.headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    onClick={
                      h.id === 'references'
                        ? (e) => {
                            e.preventDefault();
                            openReference(null);
                          }
                        : undefined
                    }
                  >
                    {h.text.replace(/^\d+\.\s+/, '')}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <BlogCitationsContext.Provider value={citationsCtx}>
          <ArticleLightboxProvider showFilmstrip>
            <div className="markdown-body robotics-markdown blog-markdown" onClick={handleMarkdownClick}>
              <ReactMarkdown
                remarkPlugins={[[remarkGfm, { singleTilde: false }], remarkFrontmatter]}
                rehypePlugins={[[rehypeHighlight, { ignoreMissing: true }], rehypeSlug, rehypeRaw]}
                components={markdownComponents}
              >
                {post.content}
              </ReactMarkdown>
            </div>
          </ArticleLightboxProvider>
        </BlogCitationsContext.Provider>

        <CiteThisPaper key={post.slug} papers={citePapers} />

        <BlogReferences
          references={references}
          bibUrl={bibUrl}
          rawBib={rawBib}
          isOpen={refsOpen}
          onToggle={setRefsOpen}
          highlightedKey={highlightedRef}
          compactTop={citePapers.length > 0}
        />

        <SmallVlaSeriesStepper currentSlug={post.slug} />
        <AlignmentThreadStepper currentSlug={post.slug} />

        {(prevPost || nextPost) && (
          <nav className="blog-pager mt-5 pt-4" aria-label="More blog posts">
            <div>
              {prevPost && (
                <Link href={`/blogs/${prevPost.slug}`} className="blog-pager-link">
                  <span className="blog-pager-dir">← Older Post</span>
                  <span className="blog-pager-title">{prevPost.title}</span>
                </Link>
              )}
            </div>
            <div className="text-md-end">
              {nextPost && (
                <Link href={`/blogs/${nextPost.slug}`} className="blog-pager-link">
                  <span className="blog-pager-dir">Newer Post →</span>
                  <span className="blog-pager-title">{nextPost.title}</span>
                </Link>
              )}
            </div>
          </nav>
        )}
      </article>
    </Container>
  );
}
