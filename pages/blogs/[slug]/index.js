import React from 'react';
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
  const all = readAllBlogs();
  const post = readBlog(params.slug);
  const idx = all.findIndex((p) => p.slug === params.slug);
  const prevPost = idx < all.length - 1 ? { slug: all[idx + 1].slug, title: all[idx + 1].title } : null;
  const nextPost = idx > 0 ? { slug: all[idx - 1].slug, title: all[idx - 1].title } : null;
  return { props: { post, prevPost, nextPost } };
}

export default function BlogPostPage({ post, prevPost, nextPost }) {
  const showToc = Array.isArray(post.headings) && post.headings.length >= 3;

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

      <div className="mb-4">
        <Link href="/blogs" className="btn btn-outline-secondary btn-sm action-pill-btn d-inline-flex align-items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="me-1" viewBox="0 0 16 16" aria-hidden="true">
            <path fillRule="evenodd" d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5z" />
          </svg>
          Back to Blog
        </Link>
      </div>

      <article className="robotics-article mx-auto" style={{ maxWidth: '860px' }}>
        <header className="mb-4">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            {post.category && (
              <Link
                href={`/blogs/?category=${encodeURIComponent(post.category)}`}
                className="editorial-pill editorial-pill-venue text-decoration-none"
                title={`Filter blog posts by ${post.category}`}
              >
                {post.category}
              </Link>
            )}
            <span className="font-mono-meta small" style={{ color: 'var(--text-subtle)' }}>
              {post.formattedDate}
              {post.readingTime ? ` · ${post.readingTime} min read` : ''}
            </span>
          </div>

          <h1 className="mb-3">{post.title}</h1>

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
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <ArticleLightboxProvider showFilmstrip>
          <div className="markdown-body robotics-markdown blog-markdown">
            <ReactMarkdown
              remarkPlugins={[[remarkGfm, { singleTilde: false }], remarkFrontmatter]}
              rehypePlugins={[[rehypeHighlight, { ignoreMissing: true }], rehypeSlug, rehypeRaw]}
              components={markdownComponents}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </ArticleLightboxProvider>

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
