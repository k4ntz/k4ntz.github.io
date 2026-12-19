// Generates lib/footer-data.json from content/blogs/*.md and content/data/*.json (run at prebuild).
const fs = require('fs');
const path = require('path');
const parseMD = require('parse-md').default || require('parse-md');
const { ROOT_DIR: ROOT, BLOG_DIR, DATA_DIR } = require('../lib/content-paths');

const OUT = path.join(ROOT, 'lib', 'footer-data.json');

function readJsonArray(filename) {
    const file = path.join(DATA_DIR, filename);
    if (!fs.existsSync(file)) return [];
    try {
        const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
        return Array.isArray(parsed) ? parsed.filter((item) => item && item.show_on_website !== false) : [];
    } catch {
        return [];
    }
}

function formatDate(d) {
    if (!d) return '';
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return String(d);
    return dt.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    });
}

function calcReadingTime(text) {
    if (!text) return '< 1';
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const mins = words / 225;
    return mins < 1 ? '< 1' : String(Math.ceil(mins));
}

function countFigures(text) {
    if (!text) return 0;
    const matches = text.match(/data-scientific-chart=/g);
    return matches ? matches.length : 0;
}

const posts = fs.existsSync(BLOG_DIR)
    ? fs
        .readdirSync(BLOG_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => {
            const slug = f.slice(0, -3);
            const { metadata, content } = parseMD(fs.readFileSync(path.join(BLOG_DIR, f), 'utf8'));
            const date = new Date(metadata.date);
            return {
                slug,
                title: metadata.title ?? slug,
                dateMs: Number.isNaN(date.getTime()) ? 0 : date.getTime(),
                formattedDate: formatDate(metadata.date),
                category: metadata.category ?? 'Notes',
                image: metadata.image ?? null,
                readingTime: calcReadingTime(content),
                figureCount: countFigures(content),
            };
        })
        .sort((a, b) => b.dateMs - a.dateMs)
    : [];

const publications = readJsonArray('publications.json');
const robotics = readJsonArray('robotics.json');
const projects = readJsonArray('projects.json');

const totalFigures = posts.reduce((acc, p) => acc + p.figureCount, 0);

const summary = {
    counts: {
        posts: posts.length,
        figures: totalFigures,
        publications: publications.length,
        robotics: robotics.length,
        projects: projects.length,
    },
    latestPosts: posts.slice(0, 3).map((p) => ({
        slug: p.slug,
        title: p.title,
        formattedDate: p.formattedDate,
        category: p.category,
        image: p.image,
        readingTime: p.readingTime,
        figureCount: p.figureCount,
    })),
};

fs.writeFileSync(OUT, JSON.stringify(summary, null, 2) + '\n', 'utf8');
console.log(
    `footer-data.json: ${summary.counts.posts} posts (${summary.counts.figures} figs), ${summary.counts.publications} pubs, ${summary.counts.robotics} robotics, ${summary.counts.projects} projects`
);
