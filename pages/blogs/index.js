import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Seo from '@/components/seo';
import config, { featureGate } from '@/lib/content';

const CATEGORY_ORDER = ['All', 'Paper Summaries', 'Learning Guides', 'Tutorials'];

export const getStaticProps = featureGate('blogs', async () => {
  const { readAllBlogs } = await import('@/lib/blogs');
  const posts = readAllBlogs().map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    isoDate: post.isoDate,
    formattedDate: post.formattedDate,
    category: post.category,
    tags: post.tags,
    image: post.image,
    description: post.description,
    readingTime: post.readingTime,
    figureCount: post.figureCount || 0,
  }));
  return { props: { posts } };
});

function shortCategoryLabel(cat) {
  if (cat === 'Learning Guides') return 'Guide';
  if (cat === 'Tutorials') return 'Tutorial';
  if (cat === 'Paper Summaries') return 'Paper';
  if (cat === 'Case Studies') return 'Case Study';
  return cat || 'Article';
}

export default function BlogsPage({ posts }) {
  const router = useRouter();
  const [manualCategory, setManualCategory] = useState(null);
  const [manualTag, setManualTag] = useState(undefined);
  const [figuresFilter, setFiguresFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const queryCategory = typeof router.query?.category === 'string' ? router.query.category : null;
  const queryTag = typeof router.query?.tag === 'string' ? router.query.tag : null;

  const presentCats = new Set(posts.map((p) => p.category).filter(Boolean));
  const categories = CATEGORY_ORDER.filter((c) => c === 'All' || presentCats.has(c));
  presentCats.forEach((c) => {
    if (!categories.includes(c)) categories.push(c);
  });

  const tagCounts = new Map();
  posts.forEach((p) => {
    (p.tags || []).forEach((t) => {
      if (!t || t === p.category) return;
      tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
    });
  });
  const allTopics = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const activeCategory =
    manualCategory && categories.includes(manualCategory)
      ? manualCategory
      : queryCategory && categories.includes(queryCategory)
        ? queryCategory
        : 'All';

  const activeTag = manualTag !== undefined ? manualTag : queryTag;

  const matchedPosts = posts.filter((p) => {
    if (activeCategory !== 'All' && p.category !== activeCategory) return false;
    if (activeTag) {
      const needle = activeTag.toLowerCase();
      const matchTag = (p.tags || []).some((t) => t.toLowerCase() === needle);
      const matchCat = (p.category || '').toLowerCase() === needle;
      if (!matchTag && !matchCat) return false;
    }
    if (figuresFilter === 'has' && (p.figureCount || 0) < 1) return false;
    if (figuresFilter === 'rich' && (p.figureCount || 0) < 5) return false;
    return true;
  });

  const filteredPosts = [...matchedPosts].sort((a, b) => {
    if (sortBy === 'figures') {
      const diff = (b.figureCount || 0) - (a.figureCount || 0);
      if (diff !== 0) return diff;
      return String(b.isoDate || '').localeCompare(String(a.isoDate || ''));
    }
    if (sortBy === 'oldest') {
      return String(a.isoDate || '').localeCompare(String(b.isoDate || ''));
    }
    return String(b.isoDate || '').localeCompare(String(a.isoDate || ''));
  });

  const totalInteractiveFigs = posts.reduce((acc, p) => acc + (p.figureCount || 0), 0);

  const syncUrl = (nextCat, nextTag) => {
    const params = new URLSearchParams();
    if (nextCat && nextCat !== 'All') params.set('category', nextCat);
    if (nextTag) params.set('tag', nextTag);
    const qs = params.toString();
    router.replace(qs ? `/blogs/?${qs}` : '/blogs/', undefined, { shallow: true });
  };

  const handleSelectCategory = (cat) => {
    setManualCategory(cat);
    syncUrl(cat, activeTag);
  };

  const handleSelectTag = (tag) => {
    const clean = tag || null;
    setManualTag(clean);
    syncUrl(activeCategory, clean);
  };

  const handleClearFilters = () => {
    setManualTag(null);
    setManualCategory('All');
    setFiguresFilter('all');
    setSortBy('newest');
    router.replace('/blogs/', undefined, { shallow: true });
  };

  const hasActiveFilter =
    Boolean(activeTag) || activeCategory !== 'All' || figuresFilter !== 'all' || sortBy !== 'newest';

  return (
    <Container className="blogs swiss-container pb-5">
      <Seo
        title="Blog"
        path="/blogs"
        description={config.blogDescription || `Tutorials, paper summaries, and machine learning notes by ${config.name}.`}
      />

      <header className="editorial-page-header">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-1">
          <div className="editorial-page-eyebrow mb-0">
            Writing, Tutorials &amp; Paper Notes · {posts.length} Articles · {totalInteractiveFigs} Interactive Figures
          </div>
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
          Interactive research summaries on AI agent alignment, counterfactual testing, neurosymbolic RL, and verifiable reasoning—alongside compact robotics architecture guides and GPU engineering notes.
        </p>
      </header>

      {/* Multi-Facet Filter Bar */}
      <div className="blog-facet-bar" aria-label="Filter and sort blog posts">
        <label className="blog-facet-field">
          <span className="blog-facet-label">Category</span>
          <select
            className="blog-facet-select"
            value={activeCategory}
            onChange={(e) => handleSelectCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((cat) => {
              const count = cat === 'All' ? posts.length : posts.filter((p) => p.category === cat).length;
              return (
                <option key={cat} value={cat}>
                  {cat === 'All' ? `All Categories (${count})` : `${cat} (${count})`}
                </option>
              );
            })}
          </select>
        </label>

        <label className="blog-facet-field">
          <span className="blog-facet-label">Topic / Stack</span>
          <select
            className="blog-facet-select"
            value={activeTag || ''}
            onChange={(e) => handleSelectTag(e.target.value)}
            aria-label="Filter by topic"
          >
            <option value="">All Topics ({allTopics.length})</option>
            {allTopics.map(([topic, count]) => (
              <option key={topic} value={topic}>
                {topic} ({count})
              </option>
            ))}
          </select>
        </label>

        <label className="blog-facet-field">
          <span className="blog-facet-label">Interactive Figures</span>
          <select
            className="blog-facet-select"
            value={figuresFilter}
            onChange={(e) => setFiguresFilter(e.target.value)}
            aria-label="Filter by interactive figures"
          >
            <option value="all">Any Article</option>
            <option value="has">Has Interactive Figures</option>
            <option value="rich">Deep-Dive (5+ Figures)</option>
          </select>
        </label>

        <label className="blog-facet-field">
          <span className="blog-facet-label">Sort</span>
          <select
            className="blog-facet-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort blog posts"
          >
            <option value="newest">Newest First</option>
            <option value="figures">Most Interactive Figures</option>
            <option value="oldest">Oldest First</option>
          </select>
        </label>
      </div>

      {/* Active Topic / Category Filter Banner with Cancel X */}
      {hasActiveFilter && (
        <div className="active-filter-banner" role="status" aria-live="polite">
          <span className="active-filter-label">Active filter</span>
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
          {figuresFilter !== 'all' && (
            <button
              type="button"
              className="active-filter-pill"
              onClick={() => setFiguresFilter('all')}
              aria-label="Remove interactive figures filter"
            >
              <span>{figuresFilter === 'rich' ? '5+ Interactive Figs' : 'Interactive Figs'}</span>
              <span className="active-filter-x" aria-hidden="true">×</span>
            </button>
          )}
          {sortBy !== 'newest' && (
            <button
              type="button"
              className="active-filter-pill"
              onClick={() => setSortBy('newest')}
              aria-label="Reset sort order"
            >
              <span>{sortBy === 'figures' ? 'Most Figures' : 'Oldest First'}</span>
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

      {/* Unobstructed Illustrations + Pinned Metadata Footer Card Grid */}
      {filteredPosts.length === 0 ? (
        <div className="active-filter-empty">
          <p className="mb-2">No blog posts match the current filters.</p>
          <button type="button" className="btn btn-outline-secondary btn-sm action-pill-btn" onClick={handleClearFilters}>
            Show all {posts.length} posts
          </button>
        </div>
      ) : (
        <div className="bento-grid-2">
          {filteredPosts.map((post) => (
            <article className="bento-card blog-card blog-card-clean has-primary-link" key={post.slug}>
              {post.image && (
                <div className="bento-thumb blog-thumb blog-thumb-clean">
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
              <div className="bento-body blog-body-clean">
                {post.formattedDate && (
                  <div className="blog-card-meta">
                    <span>{post.formattedDate}</span>
                  </div>
                )}
                <h2 className="bento-title">
                  <Link href={`/blogs/${post.slug}`} className="split-card-stretched-link">
                    {post.title}
                  </Link>
                </h2>
                <p className="bento-desc">{post.description}</p>
              </div>
              <footer className="blog-card-pinned-footer">
                <div className="blog-card-pinned-left">
                  {post.readingTime && <span>{post.readingTime} min</span>}
                  {post.figureCount > 0 && (
                    <span
                      className="blog-card-figs-cue"
                      title={`Includes ${post.figureCount} interactive figures`}
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                      </svg>
                      <span>{post.figureCount} interactive {post.figureCount === 1 ? 'fig' : 'figs'}</span>
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="blog-card-cat-chip"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectCategory(activeCategory === post.category ? 'All' : post.category);
                  }}
                  title={`Filter by ${post.category}`}
                >
                  {shortCategoryLabel(post.category)}
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}
