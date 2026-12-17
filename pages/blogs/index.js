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

  const queryCategory = typeof router.query?.category === 'string' ? router.query.category : null;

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

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  const handleSelectCategory = (cat) => {
    setManualCategory(cat);
    const nextUrl = cat === 'All' ? '/blogs/' : `/blogs/?category=${encodeURIComponent(cat)}`;
    router.replace(nextUrl, undefined, { shallow: true });
  };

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
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`blog-filter-btn ${isActive ? 'active' : ''}`}
              onClick={() => handleSelectCategory(cat)}
            >
              <span>{cat}</span>
              <span className="blog-filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Swiss Editorial Blog Card Grid */}
      <div className="bento-grid-2">
        {filteredPosts.map((post) => (
          <article className="bento-card blog-card" key={post.slug}>
            {post.image && (
              <Link href={`/blogs/${post.slug}`} className="bento-thumb-link" aria-label={post.title}>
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
              </Link>
            )}
            <div className="bento-body">
              <div className="blog-card-meta">
                {post.formattedDate && <span>{post.formattedDate}</span>}
                {post.formattedDate && post.readingTime && <span>·</span>}
                {post.readingTime && <span>{post.readingTime} min read</span>}
              </div>
              <h2 className="bento-title">
                <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="bento-desc">{post.description}</p>
              <div className="bento-footer">
                {post.tags && post.tags.length > 0 && (
                  <div className="tl-chips">
                    {post.tags.filter((t) => t !== post.category).slice(0, 4).map((tag) => (
                      <span key={tag} className="swiss-chip">{tag}</span>
                    ))}
                  </div>
                )}
                <div>
                  <Link href={`/blogs/${post.slug}`} className="track-cta text-decoration-none">
                    <span>Read Article</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="track-arrow" viewBox="0 0 16 16" aria-hidden="true">
                      <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
