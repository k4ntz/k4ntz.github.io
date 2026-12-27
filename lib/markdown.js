// Shared react-markdown component overrides for Markdown that allows raw HTML (rehype-raw).
import ExpandableGallery from '@/components/expandableGallery';
import ExpandableFigure from '@/components/expandableFigure';
import CodeBlock from '@/components/codeBlock';
import GlossaryTerm from '@/components/glossaryTerm';
import { ScientificChartByName } from '@/components/charts';

const NON_EXPANDABLE_CHARTS = new Set([
    'nudge-original-appendix',
    'blendrl-original-appendix',
    'moc-original-appendix',
    'small-vla-bench-efficiency-appendix',
]);

// React never attaches event handlers written as HTML strings (onclick="..."), so drop them.
export function withoutStringHandlers(props) {
    return Object.fromEntries(
        Object.entries(props).filter(([key, value]) => !(key.startsWith('on') && typeof value === 'string')),
    );
}

const HREF_IN_HANDLER = /location\.href\s*=\s*['"]([^'"]+)['"]/;

/**
 * <button onclick="location.href='…'"> is a common way to write a link button in Markdown. The
 * inline handler would never run under React, so render it as a real link with the same classes.
 */
export function MarkdownButton({ node, ...props }) {
    const href = typeof props.onClick === 'string' ? (props.onClick.match(HREF_IN_HANDLER) || [])[1] : null;
    const rest = withoutStringHandlers(props);
    return href ? <a {...rest} href={href} role="button" /> : <button {...rest} />;
}

/**
 * Automatically upgrades `<div class="robotics-gallery">` blocks in Markdown into the reusable
 * `ExpandableGallery` component (defaults to 6 evenly-spaced highlight photos with animated load-more
 * whenever a gallery has more than 6 photos; optional `data-initial-count="N"` overrides the count).
 */
export function MarkdownDiv({ node, className, children, ...props }) {
    const chartName = props['data-scientific-chart'];
    if (chartName) {
        const key = String(chartName);
        if (NON_EXPANDABLE_CHARTS.has(key)) {
            return <ScientificChartByName name={key} />;
        }
        return (
            <ExpandableFigure name={key}>
                <ScientificChartByName name={key} />
            </ExpandableFigure>
        );
    }

    const classes = (className || '').split(/\s+/);
    if (classes.includes('robotics-gallery') && node && Array.isArray(node.children)) {
        const images = node.children
            .filter((child) => child.type === 'element' && child.tagName === 'img' && child.properties?.src)
            .map((child) => ({
                src: String(child.properties.src),
                alt: child.properties.alt ? String(child.properties.alt) : '',
                loading: child.properties.loading ? String(child.properties.loading) : 'lazy',
            }));

        if (images.length > 0) {
            const rawCount = props['data-initial-count'];
            const parsedCount = rawCount ? parseInt(rawCount, 10) : 6;
            const initialCount = Number.isFinite(parsedCount) && parsedCount > 0 ? parsedCount : 6;
            return (
                <ExpandableGallery
                    images={images}
                    initialCount={initialCount}
                    className={className}
                />
            );
        }
    }

    return (
        <div className={className} {...withoutStringHandlers(props)}>
            {children}
        </div>
    );
}

export function MarkdownPre({ node, children, ...props }) {
    return <CodeBlock {...withoutStringHandlers(props)}>{children}</CodeBlock>;
}

export function MarkdownTable({ node, children, ...props }) {
    return (
        <div className="blog-table-wrap">
            <table {...withoutStringHandlers(props)}>{children}</table>
        </div>
    );
}

export function MarkdownSpan({ node, children, className, ...props }) {
    const term = props['data-term'];
    if (term) {
        return (
            <GlossaryTerm term={String(term)} className={className || ''}>
                {children}
            </GlossaryTerm>
        );
    }
    return (
        <span className={className} {...withoutStringHandlers(props)}>
            {children}
        </span>
    );
}

export const markdownComponents = {
    button: MarkdownButton,
    div: MarkdownDiv,
    pre: MarkdownPre,
    span: MarkdownSpan,
    table: MarkdownTable,
};
