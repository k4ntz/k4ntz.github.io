import React, { useMemo, useState } from 'react';
import { Container } from 'react-bootstrap';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Seo from '@/components/seo';
import config, { featureGate } from '@/lib/content';

const CATEGORY_ORDER = ['All', 'Tutorials', 'Paper Summaries', 'Learning Guides'];

export const getStaticProps = featureGate('blogs', async () => {
  const { readAllBlogs } = await import('@/lib/blogs');
  const posts = readAllBlogs().map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    formattedDate: post.formattedDate,
    category: post.category,
    tags: post.tags,
    image: post.image,
    description: post.description,
    readingTime: post.readingTime,
  }));
  return { props: { posts } };
});

export default function BlogsPage({ posts }) {
  const router = useRouter();
  const [manualCategory, setManualCategory] = useState(null);
  const [manualTag, setManualTag] = useState(undefined);

  const queryCategory = typeof router.query?.category === 'string' ? router.query.category : null;
  const queryTag = typeof router.query?.tag === 'string' ? router.query.tag : null;

  const categories = useMemo(() => {
    const present = new Set(posts.map((p) => p.category).filter(Boolean));
    const ordered = CATEGORY_ORDER.filter((c) => c === 'All' || present.has(c));
    present.forEach((c) => {
      if (!ordered.includes(c)) ordered.push(c);
    });
    return ordered;
  }, [posts]);

  const activeCategory = useMemo(() => {
    if (manualCategory && categories.includes(manualCategory)) return manualCategory;
    if (queryCategory && categories.includes(queryCategory)) return queryCategory;
    return 'All';
  }, [manualCategory, queryCategory, categories]);

  const activeTag = manualTag !== undefined ? manualTag : queryTag;

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (activeTag) {
        const needle = activeTag.toLowerCase();
        const matchTag = (p.tags || []).some((t) => t.toLowerCase() === needle);
        const matchCat = (p.category || '').toLowerCase() === needle;
        if (!matchTag && !matchCat) return false;
      }
      return true;
    });
  }, [posts, activeCategory, activeTag]);

  const handleSelectCategory = (cat) => {
    setManualCategory(cat);
    const params = new URLSearchParams();
    if (cat !== 'All') params.set('category', cat);
    if (activeTag) params.set('tag', activeTag);
    const qs = params.toString();
    router.replace(qs ? `/blogs/?${qs}` : '/blogs/', undefined, { shallow: true });
  };

  const handleSelectTag = (tag) => {
    setManualTag(tag);
    setManualCategory('All');
    const nextUrl = tag ? `/blogs/?tag=${encodeURIComponent(tag)}` : '/blogs/';
    router.replace(nextUrl, undefined, { shallow: true });
  };

  const handleClearFilters = () => {
    setManualTag(null);
    setManualCategory('All');
    router.replace('/blogs/', undefined, { shallow: true });
  };

  const hasActiveFilter = Boolean(activeTag) || activeCategory !== 'All';

  return (
    <Container className="blogs swiss-container pb-5">
      <Seo
        title="Blog"
        path="/blogs"
        description={config.blogDescription || `Tutorials, paper summaries, and machine learning notes by ${config.name}.`}
      />

      <header className="editorial-page-header">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-1">
          <div className="editorial-page-eyebrow mb-0">Writing, Tutorials &amp; Paper Notes</div>
          <a
            href="/rss.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="blog-rss-link"
            title="Subscribe via RSS"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm1.5 2.5c5.523 0 10 4.477 10 10a1 1 0 1 1-2 0 8 8 0 0 0-8-8 1 1 0 0 1 0-2zm0 4a6 6 0 0 1 6 6 1 1 0 1 1-2 0 4 4 0 0 0-4-4 1 1 0 0 1 0-2zm.5 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
            </svg>
            <span>RSS Feed</span>
          </a>
        </div>
        <h1>Blog</h1>
        <p className="editorial-page-subtitle">
          Interactive research summaries on AI agent alignment, counterfactual testing, neurosymbolic RL, and verifiable reasoning—alongside foundational robotics notes and practical GPU engineering guides.
        </p>
      </header>

      {/* Category Filter Pills */}
      <div className="blog-filter-bar" role="tablist" aria-label="Filter blog posts by category">
        {categories.map((cat) => {
          const count = cat === 'All' ? posts.length : posts.filter((p) => p.category === cat).length;
          const isActive = activeCategory === cat && !activeTag;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`blog-filter-btn ${isActive ? 'active' : ''}`}
              onClick={() => {
                setManualTag(null);
                setManualCategory(cat);
                const nextUrl = cat === 'All' ? '/blogs/' : `/blogs/?category=${encodeURIComponent(cat)}`;
                router.replace(nextUrl, undefined, { shallow: true });
              }}
            >
              <span>{cat}</span>
              <span className="blog-filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Active Topic / Category Filter Banner with Cancel X */}
      {hasActiveFilter && (
        <div className="active-filter-banner" role="status" aria-live="polite">
          <span className="active-filter-label">Active filter</span>
          {activeTag && (
            <button
              type="button"
              className="active-filter-pill"
              onClick={() => handleSelectTag(null)}
              aria-label={`Remove ${activeTag} filter`}
            >
              <span>{activeTag}</span>
              <span className="active-filter-x" aria-hidden="true">×</span>
            </button>
          )}
          {activeCategory !== 'All' && (
            <button
              type="button"
              className="active-filter-pill"
              onClick={() => handleSelectCategory('All')}
              aria-label={`Remove ${activeCategory} filter`}
            >
              <span>{activeCategory}</span>
              <span className="active-filter-x" aria-hidden="true">×</span>
            </button>
          )}
          <span className="active-filter-count">
            {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
          </span>
          <button
            type="button"
            className="active-filter-clear"
            onClick={handleClearFilters}
          >
            Reset all ×
          </button>
        </div>
      )}

      {/* Swiss Editorial Blog Card Grid */}
      {filteredPosts.length === 0 ? (
        <div className="active-filter-empty">
          <p className="mb-2">No blog posts match the filter <strong>{activeTag || activeCategory}</strong>.</p>
          <button type="button" className="btn btn-outline-secondary btn-sm action-pill-btn" onClick={handleClearFilters}>
            Show all {posts.length} posts
          </button>
        </div>
      ) : (
        <div className="bento-grid-2">
          {filteredPosts.map((post) => (
            <article className="bento-card blog-card has-primary-link" key={post.slug}>
              {post.image && (
                <div className="bento-thumb blog-thumb">
                  <span className="bento-badge">{post.category}</span>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}
              <div className="bento-body">
                <div className="blog-card-meta">
                  {post.formattedDate && <span>{post.formattedDate}</span>}
                  {post.formattedDate && post.readingTime && <span>·</span>}
                  {post.readingTime && <span>{post.readingTime} min read</span>}
                </div>
                <h2 className="bento-title">
                  <Link href={`/blogs/${post.slug}`} className="split-card-stretched-link">
                    {post.title}
                  </Link>
                </h2>
                <p className="bento-desc">{post.description}</p>
                <div className="bento-footer">
                  {post.tags && post.tags.length > 0 && (
                    <div className="tl-chips">
                      {post.tags.filter((t) => t !== post.category).slice(0, 4).map((tag) => {
                        const isSelected = activeTag && activeTag.toLowerCase() === tag.toLowerCase();
                        return (
                          <button
                            key={tag}
                            type="button"
                            className={`swiss-chip swiss-chip-link ${isSelected ? 'is-selected' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectTag(isSelected ? null : tag);
                            }}
                            title={isSelected ? `Clear ${tag} filter` : `Filter by ${tag}`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  <div>
                    <span className="track-cta text-decoration-none">
                      <span>Read Article</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="track-arrow" viewBox="0 0 16 16" aria-hidden="true">
                        <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}
