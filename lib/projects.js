// Server-side helpers for reading DIY project detail pages from content/projects/*.md.
import fs from 'fs';
import path from 'path';
import parseMD from 'parse-md';
import { PROJECTS_DIR } from '@/lib/content-paths';
import { excerpt, calculateReadingTime } from '@/lib/blogs';

export { PROJECTS_DIR };

export function readProjectPage(slug) {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, `${slug}.md`), 'utf8');
    const { metadata = {}, content } = parseMD(raw);
    return {
        slug,
        title: metadata.title ?? slug,
        subtitle: metadata.subtitle ?? '',
        date: metadata.date ?? '',
        organization: metadata.organization ?? '',
        tags: metadata.tags ?? [],
        image: metadata.image ?? null,
        hideHeroImage: Boolean(metadata.hideHeroImage),
        links: metadata.links ?? {},
        description: metadata.description ?? excerpt(content),
        readingTime: calculateReadingTime(content),
        content,
    };
}

export function readAllProjectPages() {
    if (!fs.existsSync(PROJECTS_DIR)) return [];
    return fs.readdirSync(PROJECTS_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => readProjectPage(f.slice(0, -3)));
}
