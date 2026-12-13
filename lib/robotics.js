// Server-side helpers for reading robotics project detail pages from content/robotics/*.md.
import fs from 'fs';
import path from 'path';
import parseMD from 'parse-md';
import { ROBOTICS_DIR } from '@/lib/content-paths';
import { excerpt, calculateReadingTime } from '@/lib/blogs';

export { ROBOTICS_DIR };

export function readRoboticsPage(slug) {
    const raw = fs.readFileSync(path.join(ROBOTICS_DIR, `${slug}.md`), 'utf8');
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

export function readAllRoboticsPages() {
    if (!fs.existsSync(ROBOTICS_DIR)) return [];
    return fs.readdirSync(ROBOTICS_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => readRoboticsPage(f.slice(0, -3)));
}
