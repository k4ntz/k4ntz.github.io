// Server-side helpers for reading blog posts from content/blogs.
// Only import this from getStaticProps / getStaticPaths / build scripts (uses fs).
import fs from 'fs';
import path from 'path';
import parseMD from 'parse-md';
import { BLOG_DIR } from '@/lib/content-paths';

export { BLOG_DIR };

export function stripMarkdown(md) {
    return (md || '')
        .replace(/<button[\s\S]*?<\/button>/gi, ' ').replace(/<[^>]+>/g, ' ')
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/^#+\s*/gm, '')
        .replace(/[*_`>]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

export function excerpt(md, n = 160) {
    const text = stripMarkdown(md);
    if (text.length <= n) return text;
    return text.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
}

// Blog dates are written MM/DD/YYYY in frontmatter; normalize to ISO for feeds/JSON-LD.
export function toISODate(d) {
    if (!d) return null;
    const dt = new Date(d);
    if (isNaN(dt)) return null;
    return dt.toISOString().slice(0, 10);
}

export function formatBlogDate(d) {
    if (!d) return '';
    const dt = new Date(d);
    if (isNaN(dt)) return String(d);
    return dt.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    });
}

export function calculateReadingTime(text) {
    if (!text) return '< 1';
    const wpm = 225;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const time = words / wpm;
    if (time < 1) {
        return '< 1';
    }
    return `${Math.ceil(time)}`;
}

// Matches github-slugger / rehype-slug ID generation for H2 headings
function slugifyHeading(text) {
    return text
        .toLowerCase()
        .replace(/[`*_~]/g, '')
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .trim()
        .replace(/\s+/g, '-');
}

export function extractHeadings(md) {
    const lines = (md || '').split('\n');
    const headings = [];
    let inFence = false;
    for (const line of lines) {
        if (/^\s*```/.test(line)) {
            inFence = !inFence;
            continue;
        }
        if (inFence) continue;
        const m = line.match(/^##\s+(.+?)\s*$/);
        if (m) {
            const raw = m[1].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_]/g, '').trim();
            headings.push({ text: raw, id: slugifyHeading(raw) });
        }
    }
    return headings;
}

export function readBlog(name) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, name + '.md'), 'utf8');
    const { metadata, content } = parseMD(raw);
    return {
        name,
        slug: name,
        title: metadata.title ?? name,
        date: metadata.date ?? null,
        formattedDate: formatBlogDate(metadata.date),
        isoDate: toISODate(metadata.date),
        category: metadata.category ?? (Array.isArray(metadata.tags) && metadata.tags[0]) ?? 'Notes',
        tags: metadata.tags ?? [],
        authors: metadata.authors ?? [],
        image: metadata.image ?? null,
        successorBanner: metadata.successorBanner ?? null,
        description: metadata.description ?? excerpt(content),
        readingTime: calculateReadingTime(content),
        headings: extractHeadings(content),
        content,
    };
}

export function readAllBlogs() {
    if (!fs.existsSync(BLOG_DIR)) return [];
    return fs.readdirSync(BLOG_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => readBlog(f.slice(0, -3)))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
}
