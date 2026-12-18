import Link from "next/link";
import { Row, Col, Button, Badge, Popover, OverlayTrigger } from "react-bootstrap";
import publicationsRaw from "@/content/data/publications.json";
const publications = publicationsRaw.filter(p => p.show_on_website !== false);
import config, { features, isSiteOwner } from "@/lib/content";
import { generateBibtexCitation } from "@/lib/citation";
import CopyIcon from "./copyIcon";
import ExpandToggle from "@/components/expandToggle";
import { useEffect, useMemo, useState } from "react";

// Micro-icons for modernized publication action pill buttons
const CiteQuoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" className="me-1" viewBox="0 0 16 16" style={{ transform: 'rotate(180deg)' }}>
        <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 9 7.558V11a1 1 0 0 0 1 1h2Zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 3 7.558V11a1 1 0 0 0 1 1h2Z" />
    </svg>
);

import { getLinkMeta, ExternalArrowIcon } from "./linkMeta";


// Rounded to 0.01px: Math.cos/sin can differ in the last digit between Node and the browser,
// which would make the server-rendered SVG attributes mismatch on hydration.
const round2 = (v) => Math.round(v * 100) / 100;

// Category nodes cycle through .category-0 … .category-3 (colours in globals.css).
const CATEGORY_COLOR_COUNT = 4;

// Fallback when config.publicationCategories is unset: the n most frequent tags.
const mostCommonTags = (pubs, n) => {
    const counts = {};
    pubs.forEach((pub) => (pub.tags || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, n);
};

// Coordinates for the Interactive SVG Research Graph
// Function to dynamically discover topics and calculate SVG coordinates at runtime
const generateGraphData = (pubs) => {
    const coreCategoryTags = (config.publicationCategories && config.publicationCategories.length > 0)
        ? config.publicationCategories
        : mostCommonTags(pubs, 3);
    
    // Extract unique tags across all publications
    const allTags = new Set();
    pubs.forEach(pub => {
        if (pub.tags) {
            pub.tags.forEach(t => allTags.add(t));
        }
    });
    
    // Sub-topics are all tags that are not main categories
    const subtopicTags = Array.from(allTags).filter(t => !coreCategoryTags.includes(t));
    
    const width = 820;
    const height = 520;
    const xc = width / 2;
    const yc = height / 2;
    
    // Position core categories cleanly in a central diamond/ring
    const rCategoryX = 115;
    const rCategoryY = 82;
    const categoryDescriptions = config.categoryDescriptions || {};
    
    const categoryNodes = coreCategoryTags.map((tag, i) => {
        const angle = (2 * Math.PI * i) / coreCategoryTags.length - Math.PI / 2;
        return {
            id: tag,
            label: tag,
            angle,
            x: round2(xc + rCategoryX * Math.cos(angle)),
            y: round2(yc + rCategoryY * Math.sin(angle)),
            size: 24,
            type: "category",
            className: `category-${i % CATEGORY_COLOR_COUNT}`,
            description: categoryDescriptions[tag] || `Core research in ${tag}.`,
            matches: [tag]
        };
    });
    
    // Group sub-topics under core categories based on co-occurrence in papers
    const tagToCategoryMap = {};
    pubs.forEach(pub => {
        if (!pub.tags) return;
        
        const paperCategories = pub.tags.filter(t => coreCategoryTags.includes(t));
        const paperSubtopics = pub.tags.filter(t => !coreCategoryTags.includes(t));
        
        paperSubtopics.forEach(subtopic => {
            if (!tagToCategoryMap[subtopic]) {
                tagToCategoryMap[subtopic] = new Set();
            }
            paperCategories.forEach(cat => {
                tagToCategoryMap[subtopic].add(cat);
            });
        });
    });
    
    // Build connection links
    const links = [];
    Object.keys(tagToCategoryMap).forEach(subtopic => {
        tagToCategoryMap[subtopic].forEach(catId => {
            links.push({ source: catId, target: subtopic });
        });
    });
    
    // Compute a preferred angle for each subtopic (prefer its primary parent if vectors cancel),
    // then sort by preferred angle and distribute evenly around a wide outer ellipse so labels NEVER collide.
    const catAngleById = Object.fromEntries(categoryNodes.map(n => [n.id, n.angle]));
    const withPref = subtopicTags.map((tag, idx) => {
        const parents = Array.from(tagToCategoryMap[tag] || []);
        let sumCos = 0;
        let sumSin = 0;
        parents.forEach(pId => {
            const a = catAngleById[pId];
            if (typeof a === 'number') {
                sumCos += Math.cos(a);
                sumSin += Math.sin(a);
            }
        });
        let prefAngle;
        if (Math.hypot(sumCos, sumSin) > 0.15) {
            prefAngle = Math.atan2(sumSin, sumCos);
        } else if (parents.length > 0 && typeof catAngleById[parents[0]] === 'number') {
            prefAngle = catAngleById[parents[0]] + 0.15 * ((idx % 2 === 0) ? 1 : -1);
        } else {
            prefAngle = (2 * Math.PI * idx) / Math.max(1, subtopicTags.length);
        }
        // Normalize to [-PI, PI)
        return { tag, parents, prefAngle };
    }).sort((a, b) => a.prefAngle - b.prefAngle);

    const rxSubtopic = 315;
    const rySubtopic = 200;
    const N = Math.max(1, withPref.length);
    const startAngle = -Math.PI / 2 - Math.PI / N;
    const tagNodes = withPref.map(({ tag, parents }, idx) => {
        const angle = startAngle + (2 * Math.PI * idx) / N;
        return {
            id: tag,
            label: tag,
            x: round2(xc + rxSubtopic * Math.cos(angle)),
            y: round2(yc + rySubtopic * Math.sin(angle)),
            size: 10,
            type: "tag",
            parent: parents.length > 0 ? parents[0] : null,
            matches: [tag],
            parents
        };
    });
    
    return {
        nodes: [...categoryNodes, ...tagNodes],
        links: links,
        tagNodes: tagNodes
    };
};

const { nodes, links } = generateGraphData(publications);

// Interactive SVG Mind Map Graph Component
function ResearchGraph({ activeFilter, onSelectFilter }) {
    const [hoveredNode, setHoveredNode] = useState(null);

    const isConnectionActive = (link) => {
        if (!hoveredNode) return false;
        return link.source === hoveredNode.id || link.target === hoveredNode.id;
    };

    const handleNodeClick = (node) => {
        onSelectFilter({
            type: "tag",
            value: [node.id],
            name: node.label
        });
    };

    return (
        <div className="text-center p-3">
            <svg 
                viewBox="0 0 820 520" 
                width="100%" 
                height="100%" 
                className="research-graph-svg"
                style={{ maxWidth: "820px" }}
            >
                {/* Connections (Links) */}
                <g>
                    {links.map((link, index) => {
                        const sourceNode = nodes.find(n => n.id === link.source);
                        const targetNode = nodes.find(n => n.id === link.target);
                        if (!sourceNode || !targetNode) return null;

                        const active = isConnectionActive(link);
                        const dimmed = hoveredNode && !active;

                        return (
                            <line
                                key={index}
                                x1={sourceNode.x}
                                y1={sourceNode.y}
                                x2={targetNode.x}
                                y2={targetNode.y}
                                className={`graph-link ${active ? 'active-link' : ''} ${dimmed ? 'dimmed-link' : ''}`}
                            />
                        );
                    })}
                </g>

                {/* Nodes */}
                <g>
                    {nodes.map((node) => {
                        const isHovered = hoveredNode && hoveredNode.id === node.id;
                        const isDimmed = hoveredNode && hoveredNode.id !== node.id && 
                            !links.some(l => 
                                (l.source === node.id && l.target === hoveredNode.id) || 
                                (l.target === node.id && l.source === hoveredNode.id)
                            );
                        
                        const isSelected = activeFilter && activeFilter.type === "tag" && activeFilter.name === node.label;
                        
                        return (
                            <g
                                key={node.id}
                                transform={`translate(${node.x}, ${node.y})`}
                                className={`graph-node ${node.className || 'tag-node'} ${isSelected ? 'active' : ''} ${isDimmed ? 'dimmed' : ''}`}
                                onMouseEnter={() => setHoveredNode(node)}
                                onMouseLeave={() => setHoveredNode(null)}
                                onClick={() => handleNodeClick(node)}
                            >
                                <circle 
                                    r={node.size + (isHovered ? 3 : 0)} 
                                    strokeWidth={isHovered ? 2.5 : 1}
                                />
                                <text
                                    y={node.type === "category" ? node.size + 15 : 20}
                                    textAnchor="middle"
                                >
                                    {node.label}
                                </text>
                            </g>
                        );
                    })}
                </g>
            </svg>
            
            <div className="mt-3 text-center" style={{ minHeight: "44px" }}>
                {hoveredNode ? (
                    <div>
                        <strong className="text-secondary" style={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.5px' }}>
                            {hoveredNode.type === "category" ? "Research Field" : "Subtopic"}
                        </strong>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.9rem' }}>
                            {hoveredNode.type === "category" ? hoveredNode.description : `Click to view publications related to "${hoveredNode.label}"`}
                        </p>
                    </div>
                ) : (
                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                        💡 Hover over nodes to highlight connections. Click to filter the papers list.
                    </span>
                )}
            </div>
        </div>
    );
}

const PREFERRED_TYPE_ORDER = ["All", "conference", "journal", "workshop", "preprint", "thesis", "poster"];

const TYPE_LABELS = {
    "All": "All",
    "conference": "Conference Papers",
    "journal": "Journals",
    "workshop": "Workshops",
    "preprint": "Preprints",
    "thesis": "Theses",
    "poster": "Posters",
};

const TYPE_TO_HASH = {
    "All": "all",
    "conference": "papers",
    "journal": "journals",
    "workshop": "workshops",
    "preprint": "preprints",
    "thesis": "theses",
    "poster": "posters",
};

const HASH_TO_TYPE = {
    "all": "All",
    "papers": "conference",
    "paper": "conference",
    "conference": "conference",
    "conferences": "conference",
    "journal": "journal",
    "journals": "journal",
    "workshops": "workshop",
    "workshop": "workshop",
    "preprints": "preprint",
    "preprint": "preprint",
    "thesis": "thesis",
    "theses": "thesis",
    "posters": "poster",
    "poster": "poster",
};

const getTypeLabel = (type) => {
    if (TYPE_LABELS[type]) return TYPE_LABELS[type];
    return type.charAt(0).toUpperCase() + type.slice(1);
};

const getTypeHash = (type) => {
    if (TYPE_TO_HASH[type]) return TYPE_TO_HASH[type];
    return type.toLowerCase().replace(/\s+/g, '-');
};

// Main Publication Component
export default function Publication({ searchQuery, hideGraph = !features.researchGraph, defaultType = "All", selectedOnly = false, heading = "Publications", initialVisibleCount = null }) {

    const [selectedType, setSelectedType] = useState(defaultType);
    const [activeFilter, setActiveFilter] = useState(null); // { type: "tag"|"keyword", value: [...], name: "" }
    const [viewMode, setViewMode] = useState(hideGraph ? "compact" : "graph"); // "graph" | "compact"
    const [showToast, setShowToast] = useState(false);
    const [expanded, setExpanded] = useState(false);

    // Watch for custom copied event
    useEffect(() => {
        const handleCopied = () => {
            setShowToast(true);
            setTimeout(() => {
                setShowToast(false);
            }, 2500);
        };
        window.addEventListener('text-copied', handleCopied);
        return () => window.removeEventListener('text-copied', handleCopied);
    }, []);

    // Extract unique types, sort them by preferred order, and put "All" first
    const publicationTypes = useMemo(() => {
        const types = [...new Set(publications.map(p => p.type))];
        types.sort((a, b) => {
            const idxA = PREFERRED_TYPE_ORDER.indexOf(a);
            const idxB = PREFERRED_TYPE_ORDER.indexOf(b);
            if (idxA !== -1 && idxB !== -1) return idxA - idxB;
            if (idxA !== -1) return -1;
            if (idxB !== -1) return 1;
            return a.localeCompare(b);
        });
        return ["All", ...types];
    }, []);

    const handleTypeSelect = (type) => {
        setSelectedType(type);
        setActiveFilter(null);
        if (typeof window !== 'undefined') {
            const hash = getTypeHash(type);
            if (window.location.hash !== `#${hash}`) {
                window.history.pushState(null, '', `#${hash}`);
            }
        }
    };

    const handleViewModeChange = (mode) => {
        setViewMode(mode);
        if (typeof window !== 'undefined') {
            if (mode === "graph") {
                if (window.location.hash !== '#graph') {
                    window.history.pushState(null, '', '#graph');
                }
            } else {
                const hash = getTypeHash(selectedType);
                if (window.location.hash !== `#${hash}`) {
                    window.history.pushState(null, '', `#${hash}`);
                }
            }
        }
    };

    const handleSelectFilter = (filter) => {
        setSelectedType("All"); // Reset type filter when tag/keyword is clicked
        setActiveFilter(filter);
    };

    const clearFilters = () => {
        setActiveFilter(null);
        setSelectedType("All");
        if (typeof window !== 'undefined') {
            if (window.location.hash !== '#all') {
                window.history.pushState(null, '', '#all');
            }
        }
    };

    // Synchronize selectedType with URL hash (#all, #workshops, #papers, etc.)
    useEffect(() => {
        const onHashChange = () => {
            if (typeof window === 'undefined') return;
            const rawHash = window.location.hash ? window.location.hash.replace(/^#/, '').toLowerCase() : '';
            if (rawHash === 'graph') {
                if (!hideGraph) {
                    setViewMode('graph');
                }
                return;
            }

            if (rawHash && HASH_TO_TYPE[rawHash]) {
                const matchedType = HASH_TO_TYPE[rawHash];
                setSelectedType(matchedType);
                setActiveFilter(null);
                if (!hideGraph) {
                    setViewMode('compact');
                }
            } else if (!rawHash) {
                setSelectedType(defaultType);
                setActiveFilter(null);
                if (!hideGraph) {
                    setViewMode('graph');
                }
            }
        };

        // Check on initial load if hash is present
        if (typeof window !== 'undefined' && window.location.hash) {
            const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
            if (rawHash === 'graph') {
                // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL hash is only available after hydration
                if (!hideGraph) setViewMode('graph');
            } else if (HASH_TO_TYPE[rawHash]) {
                setSelectedType(HASH_TO_TYPE[rawHash]);
                setActiveFilter(null);
                if (!hideGraph) setViewMode('compact');
                setTimeout(() => {
                    const pubElement = document.getElementById('publications');
                    if (pubElement) {
                        pubElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 250);
            }
        }

        window.addEventListener('hashchange', onHashChange);
        window.addEventListener('popstate', onHashChange);

        return () => {
            window.removeEventListener('hashchange', onHashChange);
            window.removeEventListener('popstate', onHashChange);
        };
    }, [defaultType, hideGraph]);

    const filteredPublications = useMemo(() => {
        let filtered = selectedOnly
            ? publications.filter(publication => publication.show_on_homepage === true)
            : publications;

        // Apply type filter if active (skip when selectedOnly is enabled)
        if (!selectedOnly && selectedType !== "All") {
            filtered = filtered.filter(publication => publication.type === selectedType);
        }

        // Apply visual topic filter if active
        if (activeFilter) {
            if (activeFilter.type === "tag") {
                filtered = filtered.filter(publication => 
                    publication.tags && publication.tags.some(tag => 
                        activeFilter.value.includes(tag) || 
                        activeFilter.value.some(v => tag.toLowerCase().includes(v.toLowerCase()))
                    )
                );
            } else if (activeFilter.type === "keyword") {
                const kw = activeFilter.value.toLowerCase();
                filtered = filtered.filter(publication => {
                    const title = (publication.title || '').toLowerCase();
                    const description = (publication.description || '').toLowerCase();
                    const tags = (publication.tags || []).join(' ').toLowerCase();
                    return title.includes(kw) || description.includes(kw) || tags.includes(kw);
                });
            }
        }

        // Apply query search if active
        if (searchQuery && searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            const queryWords = query.split(/\s+/).filter(word => word.length > 0);

            filtered = filtered.filter(publication => {
                const title = (publication.title || '').toLowerCase();
                const description = (publication.description || '').toLowerCase();
                const authors = (publication.authors || []).join(' ').toLowerCase();
                const conference = (publication.conference || '').toLowerCase();
                const tags = (publication.tags || []).join(' ').toLowerCase();

                return queryWords.some(word =>
                    title.includes(word) ||
                    description.includes(word) ||
                    authors.includes(word) ||
                    conference.includes(word) ||
                    tags.includes(word)
                );
            });
        }

        return filtered;
    }, [searchQuery, selectedType, activeFilter, selectedOnly]);

    return (
        <div className="publications-container">
            {/* Hidden anchor targets for native deep linking */}
            <div id="all" className="pub-hash-anchor" />
            <div id="papers" className="pub-hash-anchor" />
            <div id="conference" className="pub-hash-anchor" />
            <div id="conferences" className="pub-hash-anchor" />
            <div id="workshops" className="pub-hash-anchor" />
            <div id="workshop" className="pub-hash-anchor" />
            <div id="preprints" className="pub-hash-anchor" />
            <div id="preprint" className="pub-hash-anchor" />
            <div id="posters" className="pub-hash-anchor" />
            <div id="poster" className="pub-hash-anchor" />

            {/* Title section */}
            {selectedOnly ? (
                <div className="editorial-section-head">
                    <h2 id="publications">{heading}</h2>
                    <span className="editorial-section-index">Featured Research</span>
                </div>
            ) : (
                <Row className="align-items-center pb-3 mb-4" style={{ borderBottom: '1px solid var(--border)' }}>
                    <Col>
                        <h1 className="mb-0" id="publications">
                            {heading}
                        </h1>
                    </Col>
                    
                    {/* View Mode Switcher */}
                    {!hideGraph && (
                        <Col xs="auto" className="d-flex gap-2">
                            <Button
                                variant={viewMode === "graph" ? "primary" : "outline-secondary"}
                                size="sm"
                                onClick={() => handleViewModeChange("graph")}
                                className="viz-nav-btn"
                            >
                                Topic Graph
                            </Button>
                            <Button
                                variant={viewMode === "compact" ? "primary" : "outline-secondary"}
                                size="sm"
                                onClick={() => handleViewModeChange("compact")}
                                className="viz-nav-btn"
                            >
                                Standard Feed
                            </Button>
                        </Col>
                    )}
                </Row>
            )}

            {/* Interactive Panel wrapper */}
            {viewMode === "graph" && (
                <div className="mb-4 viz-card border rounded p-3 shadow-sm">
                    <ResearchGraph activeFilter={activeFilter} onSelectFilter={handleSelectFilter} />
                </div>
            )}

            {/* Active filters display & Standard type buttons */}
            <Row className="align-items-center mb-4">
                <Col>
                    {activeFilter ? (
                        <div className="d-flex align-items-center gap-2">
                            <Badge 
                                bg="secondary" 
                                className="active-filter-badge"
                                onClick={clearFilters}
                                style={{ cursor: "pointer" }}
                            >
                                Active Filter: <strong>{activeFilter.name}</strong> 
                                <i className="bi bi-x-circle ms-2"></i> (Clear)
                            </Badge>
                        </div>
                    ) : (
                        !selectedOnly && (
                            <div className="d-flex flex-wrap gap-2">
                                {publicationTypes.map((type, index) => (
                                    <Button
                                        key={index}
                                        variant={selectedType === type ? "primary" : "outline-secondary"}
                                        size="sm"
                                        onClick={() => handleTypeSelect(type)}
                                        className="viz-nav-btn"
                                    >
                                        {getTypeLabel(type)}
                                    </Button>
                                ))}
                            </div>
                        )
                    )}
                </Col>
            </Row>

            {/* Main Publications Feed */}
            {filteredPublications.length === 0 ? (
                <div className="text-center text-muted mt-5">
                    <p>No publications found {searchQuery ? `matching "${searchQuery}"` : ''}.</p>
                    <Button variant="outline-secondary" size="sm" onClick={clearFilters} className="mt-2">
                        Clear All Filters
                    </Button>
                </div>
            ) : (
                <>
                    {(initialVisibleCount !== null && !expanded && filteredPublications.length > initialVisibleCount
                        ? filteredPublications.slice(0, initialVisibleCount)
                        : filteredPublications
                    ).map((publication, index) => (
                        <PublicationTile key={`${publication.title}-${index}`} publication={publication} />
                    ))}
                    {initialVisibleCount !== null && filteredPublications.length > initialVisibleCount && (
                        <ExpandToggle
                            expanded={expanded}
                            onToggle={() => setExpanded((v) => !v)}
                            remainingCount={filteredPublications.length - initialVisibleCount}
                            label={heading}
                        />
                    )}
                </>
            )}

            {/* Slide-in notification toast */}
            <div className={`copied-alert ${showToast ? 'show' : ''}`}>
                ✨ Citation copied to clipboard!
            </div>
        </div>
    )
}

function PublicationTile({ publication }) {
    function popover(publication) {
        return (
            <Popover id="popover-basic">
                <Popover.Header as="h3">Cite</Popover.Header>
                <Popover.Body>
                    <Col>
                        <Row>
                            <h6>BibTeX</h6>
                            <CopyIcon>
                                <div className="bibtex-container">
                                    <pre className="bibtex-content">
                                        {generateBibtexCitation(publication)}
                                    </pre>
                                </div>
                            </CopyIcon>
                        </Row>
                    </Col>
                </Popover.Body>
            </Popover>
        )
    };

    return (
        <article className="pub-card mb-3">
            <div className="pub-card-header">
                <h3 className="pub-title">{publication.title}</h3>
                <div className="pub-badges">
                    {(publication.badge || publication.spotlight) && (
                        <span className="spotlight-badge">
                            {publication.badge || (typeof publication.spotlight === "string" ? publication.spotlight : "Spotlight")}
                        </span>
                    )}
                    <span className={`editorial-pill ${publication.type === "preprint" ? "editorial-pill-new" : "editorial-pill-venue"}`}>
                        {publication.type}
                    </span>
                </div>
            </div>

            <div className="pub-authors">
                {publication.authors.map((author, index) => {
                    const isMe = isSiteOwner(author);
                    return (
                        <span key={index}>
                            <span className={isMe ? "pub-author-self" : undefined}>
                                {author}
                            </span>
                            {index < publication.authors.length - 1 ? ", " : ""}
                        </span>
                    );
                })}
            </div>

            {publication.conference && (
                <div className="pub-venue">{publication.conference}</div>
            )}

            {publication.description && (
                <p className="pub-desc">{publication.description}</p>
            )}

            <div className="pub-footer-row mt-3">
                <div className="pub-tags-group">
                    {publication.tags ? publication.tags.map((tag, index) => (
                        <span className="swiss-chip" key={index}>
                            {tag}
                        </span>
                    )) : null}
                </div>
                <div className="pub-actions-group">
                    <OverlayTrigger
                        rootClose
                        trigger="click"
                        placement="bottom"
                        overlay={popover(publication)}
                    >
                        <Button variant="outline-secondary" size="sm" className="pub-action-btn d-inline-flex align-items-center">
                            <CiteQuoteIcon />
                            <span>Cite</span>
                        </Button>
                    </OverlayTrigger>

                    {publication.links && Object.keys(publication.links).map((key, index) => {
                        const url = publication.links[key];
                        const meta = getLinkMeta(key, url);
                        const isInternal = typeof url === 'string' && url.startsWith('/') && !url.endsWith('.pdf');
                        if (isInternal) {
                            return (
                                <Link
                                    key={index}
                                    href={url}
                                    className="btn btn-outline-secondary btn-sm pub-action-btn d-inline-flex align-items-center text-decoration-none"
                                >
                                    {meta.icon}
                                    <span>{meta.label}</span>
                                    <span className="ms-1" aria-hidden="true">→</span>
                                </Link>
                            );
                        }
                        return (
                            <Button
                                key={index}
                                variant="outline-secondary"
                                size="sm"
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pub-action-btn d-inline-flex align-items-center"
                            >
                                {meta.icon}
                                <span>{meta.label}</span>
                                <ExternalArrowIcon />
                            </Button>
                        );
                    })}
                </div>
            </div>
        </article>
    )
}