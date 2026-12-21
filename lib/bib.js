// Server-side BibTeX parser and build-time citation resolver for blog posts.
// Reads `public/bib/<slug>.bib` (when present) and replaces `[@key]` / `[@k1, @k2]`
// tokens with numbered inline links `[1]` / `[2, 3]` synced with the References list.
import fs from 'fs';
import path from 'path';

const BIB_DIR = path.join(process.cwd(), 'public', 'bib');

function decodeLatex(raw) {
  if (!raw) return '';
  return raw
    .replace(/\s+/g, ' ')
    .replace(/\$\\pi_\{0\.5\}\$/g, 'π₀.₅')
    .replace(/\$\\pi_\{0\}\$/g, 'π₀')
    .replace(/\$\\pi_0\$/g, 'π₀')
    .replace(/\$\\alpha\$/g, 'α')
    .replace(/\$\\partial\$/g, '∂')
    .replace(/\$Q\$/g, 'Q')
    .replace(/\\url\{([^}]*)\}/g, '$1')
    .replace(/\{\\'e\}|\\'\{e\}|\\'e/g, 'é')
    .replace(/\{\\`e\}|\\`\{e\}|\\`e/g, 'è')
    .replace(/\{\\\^e\}|\\\^\{e\}|\\\^e/g, 'ê')
    .replace(/\{\\"e\}|\\"\{e\}|\\"e/g, 'ë')
    .replace(/\{\\'E\}|\\'\{E\}|\\'E/g, 'É')
    .replace(/\{\\'a\}|\\'\{a\}|\\'a/g, 'á')
    .replace(/\{\\`a\}|\\`\{a\}|\\`a/g, 'à')
    .replace(/\{\\\^a\}|\\\^\{a\}|\\\^a/g, 'â')
    .replace(/\{\\"a\}|\\"\{a\}|\\"a/g, 'ä')
    .replace(/\{\\~a\}|\\~\{a\}|\\~a/g, 'ã')
    .replace(/\{\\"A\}|\\"\{A\}|\\"A/g, 'Ä')
    .replace(/\{\\'o\}|\\'\{o\}|\\'o/g, 'ó')
    .replace(/\{\\`o\}|\\`\{o\}|\\`o/g, 'ò')
    .replace(/\{\\\^o\}|\\\^\{o\}|\\\^o/g, 'ô')
    .replace(/\{\\"o\}|\\"\{o\}|\\"o/g, 'ö')
    .replace(/\{\\"O\}|\\"\{O\}|\\"O/g, 'Ö')
    .replace(/\{\\o\}|\\o\b/g, 'ø')
    .replace(/\{\\'u\}|\\'\{u\}|\\'u/g, 'ú')
    .replace(/\{\\`u\}|\\`\{u\}|\\`u/g, 'ù')
    .replace(/\{\\\^u\}|\\\^\{u\}|\\\^u/g, 'û')
    .replace(/\{\\"u\}|\\"\{u\}|\\"u/g, 'ü')
    .replace(/\{\\"U\}|\\"\{U\}|\\"U/g, 'Ü')
    .replace(/\{\\'\{\\i\}\}|\\'\s*\{\\i\}|\{\\'i\}|\\'\{i\}|\\'i/g, 'í')
    .replace(/\{\\"\{\\i\}\}|\\"\s*\{\\i\}|\{\\"i\}|\\"\{i\}|\\"i/g, 'ï')
    .replace(/\{\\~n\}|\\~\{n\}|\\~n/g, 'ñ')
    .replace(/\{\\c\{c\}\}|\\c\{c\}/g, 'ç')
    .replace(/\{\\c\{C\}\}|\\c\{C\}/g, 'Ç')
    .replace(/\{\\c\{s\}\}|\\c\{s\}/g, 'ş')
    .replace(/\{\\c\{S\}\}|\\c\{S\}/g, 'Ş')
    .replace(/\{\\v\{s\}\}|\\v\{s\}/g, 'š')
    .replace(/\{\\v\{S\}\}|\\v\{S\}/g, 'Š')
    .replace(/\{\\v\{c\}\}|\\v\{c\}/g, 'č')
    .replace(/\{\\v\{C\}\}|\\v\{C\}/g, 'Č')
    .replace(/\{\\v\{z\}\}|\\v\{z\}/g, 'ž')
    .replace(/\{\\v\{r\}\}|\\v\{r\}/g, 'ř')
    .replace(/\{\\v\{n\}\}|\\v\{n\}/g, 'ň')
    .replace(/\{\\'c\}|\\'\{c\}|\\'c/g, 'ć')
    .replace(/\{\\'s\}|\\'\{s\}|\\'s/g, 'ś')
    .replace(/\{\\ss\}|\\ss\b/g, 'ß')
    .replace(/\{\\l\}|\\l\b/g, 'ł')
    .replace(/\{\\L\}|\\L\b/g, 'Ł')
    .replace(/\\textemdash\b|---/g, '—')
    .replace(/\\textendash\b|--/g, '–')
    .replace(/\\&/g, '&')
    .replace(/\\_/g, '_')
    .replace(/\\%/g, '%')
    .replace(/~/g, ' ')
    .replace(/[{}]/g, '')
    .trim();
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function splitAuthors(rawAuthor) {
  if (!rawAuthor) return [];
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < rawAuthor.length; i += 1) {
    const ch = rawAuthor[i];
    if (ch === '{') depth += 1;
    else if (ch === '}') depth = Math.max(0, depth - 1);
    else if (depth === 0 && rawAuthor.slice(i, i + 5).toLowerCase() === ' and ') {
      parts.push(rawAuthor.slice(start, i).trim());
      start = i + 5;
      i += 4;
    }
  }
  parts.push(rawAuthor.slice(start).trim());
  return parts.filter(Boolean);
}

function isSingleBraced(raw) {
  if (!raw.startsWith('{') || !raw.endsWith('}')) return false;
  let depth = 0;
  for (let i = 0; i < raw.length; i += 1) {
    if (raw[i] === '{') depth += 1;
    else if (raw[i] === '}') depth -= 1;
    if (depth === 0 && i < raw.length - 1) return false;
  }
  return depth === 0;
}

function normalizeSingleAuthor(raw) {
  const isOrg = isSingleBraced(raw);
  const cleaned = decodeLatex(raw);
  if (!isOrg && cleaned.includes(',')) {
    const [last, first] = cleaned.split(',').map((s) => s.trim());
    return { display: `${first} ${last}`.trim(), last };
  }
  if (isOrg) return { display: cleaned, last: cleaned, isOrg: true };
  const tokens = cleaned.split(/\s+/);
  return { display: cleaned, last: tokens[tokens.length - 1] || cleaned, isOrg: false };
}

function formatAuthors(rawAuthor) {
  const rawList = splitAuthors(rawAuthor);
  const hasOthers = rawList.some((a) => a.toLowerCase() === 'others');
  const named = rawList
    .filter((a) => a.toLowerCase() !== 'others')
    .map(normalizeSingleAuthor);

  if (named.length === 0) return { display: '', shortAuthor: '' };

  let shortAuthor = named[0].last;
  if (!named[0].isOrg) {
    if (!hasOthers && named.length === 2) {
      shortAuthor = `${named[0].last} & ${named[1].last}`;
    } else if (hasOthers || named.length >= 3) {
      shortAuthor = `${named[0].last} et al.`;
    }
  }

  let display;
  if (!hasOthers && named.length <= 4) {
    display = named.map((a) => a.display).join(', ');
  } else {
    display = `${named.slice(0, 3).map((a) => a.display).join(', ')}, et al.`;
  }
  return { display, shortAuthor };
}

function formatVenue(fields) {
  const year = fields.year || '';
  const venue =
    fields.booktitle ||
    fields.journal ||
    fields.publisher ||
    fields.school ||
    fields.howpublished ||
    '';
  const eprint = fields.eprint || '';
  if (venue && eprint && !venue.includes(eprint)) {
    return `${venue}${year ? ` (${year})` : ''} · arXiv:${eprint}`;
  }
  if (venue) {
    return `${venue}${year ? ` (${year})` : ''}`;
  }
  if (eprint) {
    return `arXiv preprint arXiv:${eprint}${year ? ` (${year})` : ''}`;
  }
  return year;
}

export function parseBibtex(raw) {
  const entries = [];
  const n = raw.length;
  let i = 0;

  while (i < n) {
    const at = raw.indexOf('@', i);
    if (at === -1) break;
    const open = raw.indexOf('{', at + 1);
    if (open === -1) break;
    const type = raw.slice(at + 1, open).trim().toLowerCase();
    if (type === 'comment' || type === 'preamble' || type === 'string') {
      i = open + 1;
      continue;
    }

    // Match closing brace of the entry
    let depth = 1;
    let j = open + 1;
    while (j < n && depth > 0) {
      if (raw[j] === '{') depth += 1;
      else if (raw[j] === '}') depth -= 1;
      j += 1;
    }
    const body = raw.slice(open + 1, j - 1);
    const comma = body.indexOf(',');
    if (comma === -1) {
      i = j;
      continue;
    }
    const key = body.slice(0, comma).trim();
    const fieldsStr = body.slice(comma + 1);
    const fields = {};

    let p = 0;
    const fn = fieldsStr.length;
    while (p < fn) {
      while (p < fn && /[\s,]/.test(fieldsStr[p])) p += 1;
      if (p >= fn) break;
      const eq = fieldsStr.indexOf('=', p);
      if (eq === -1) break;
      const fname = fieldsStr.slice(p, eq).trim().toLowerCase();
      p = eq + 1;
      while (p < fn && /\s/.test(fieldsStr[p])) p += 1;
      if (p >= fn) break;

      let val = '';
      if (fieldsStr[p] === '{') {
        let fd = 1;
        const vs = p + 1;
        p += 1;
        while (p < fn && fd > 0) {
          if (fieldsStr[p] === '{') fd += 1;
          else if (fieldsStr[p] === '}') fd -= 1;
          p += 1;
        }
        val = fieldsStr.slice(vs, p - 1);
      } else if (fieldsStr[p] === '"') {
        const vs = p + 1;
        p += 1;
        while (p < fn) {
          if (fieldsStr[p] === '\\') {
            p += 2;
            continue;
          }
          if (fieldsStr[p] === '"') {
            p += 1;
            break;
          }
          p += 1;
        }
        val = fieldsStr.slice(vs, p - 1);
      } else {
        const vs = p;
        while (p < fn && fieldsStr[p] !== ',' && fieldsStr[p] !== '\n') p += 1;
        val = fieldsStr.slice(vs, p).trim();
      }
      fields[fname] = val.trim();
    }

    const decodedFields = {
      title: decodeLatex(fields.title || ''),
      year: decodeLatex(fields.year || ''),
      booktitle: decodeLatex(fields.booktitle || ''),
      journal: decodeLatex(fields.journal || ''),
      publisher: decodeLatex(fields.publisher || ''),
      school: decodeLatex(fields.school || ''),
      howpublished: decodeLatex(fields.howpublished || ''),
      eprint: (fields.eprint || '').replace(/[{}]/g, '').trim(),
      doi: (fields.doi || '').replace(/[{}]/g, '').trim(),
      url: (fields.url || '').replace(/[{}]/g, '').trim(),
    };
    const { display: authors, shortAuthor } = formatAuthors(fields.author || '');
    const url =
      decodedFields.url ||
      (decodedFields.doi ? `https://doi.org/${decodedFields.doi}` : '') ||
      (decodedFields.eprint ? `https://arxiv.org/abs/${decodedFields.eprint}` : '');

    entries.push({
      key,
      type,
      title: decodedFields.title,
      authors,
      shortAuthor,
      year: decodedFields.year,
      eprint: decodedFields.eprint,
      venue: formatVenue(decodedFields),
      url,
      rawFields: {
        title: fields.title || '',
        author: fields.author || '',
        year: fields.year || '',
        booktitle: fields.booktitle || '',
        journal: fields.journal || '',
        publisher: fields.publisher || '',
        howpublished: fields.howpublished || '',
      },
    });

    i = j;
  }

  return entries;
}

// Strictly emit the 4 requested fields: title, author, year, and venue (booktitle/journal/etc.).
function formatCitePaperBibtex(entry) {
  const rf = entry.rawFields || {};
  const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  const venueRow = rf.booktitle
    ? ['booktitle', clean(rf.booktitle)]
    : rf.journal
    ? ['journal', clean(rf.journal)]
    : rf.publisher
    ? ['publisher', clean(rf.publisher)]
    : rf.howpublished
    ? ['howpublished', clean(rf.howpublished)]
    : null;
  const rows = [
    rf.title ? ['title', clean(rf.title)] : null,
    rf.author ? ['author', clean(rf.author)] : null,
    rf.year ? ['year', clean(rf.year)] : null,
    venueRow,
  ].filter(Boolean);
  const pad = Math.max(...rows.map(([k]) => k.length), 6);
  const body = rows.map(([k, v]) => `  ${k.padEnd(pad)} = {${v}}`).join(',\n');
  return `@${entry.type || 'article'}{${entry.key},\n${body}\n}`;
}

function stripRawFields(entry) {
  const pub = { ...entry };
  delete pub.rawFields;
  return pub;
}

const CITE_RE = /\[(@[a-zA-Z0-9_:-]+(?:\s*[,;]\s*@[a-zA-Z0-9_:-]+)*)\]/g;

export function resolveBlogCitations(markdown, bibEntries, options = {}) {
  const excludeUncitedKeys = options.excludeUncitedKeys || null;
  const byKey = new Map(bibEntries.map((e) => [e.key, e]));
  const numByKey = new Map();
  const ordered = [];

  const getNum = (key) => {
    if (numByKey.has(key)) return numByKey.get(key);
    const entry = byKey.get(key);
    if (!entry) return null;
    const num = ordered.length + 1;
    numByKey.set(key, num);
    ordered.push({ ...stripRawFields(entry), num });
    return num;
  };

  // Skip fenced code blocks and inline code spans while resolving [@key]
  const segments = (markdown || '').split(/(```[\s\S]*?```|`[^`\n]+`)/g);
  const resolved = segments
    .map((seg, idx) => {
      if (idx % 2 === 1) return seg;
      return seg.replace(CITE_RE, (full, inner) => {
        const keys = inner
          .split(/[,;]/)
          .map((s) => s.trim().replace(/^@/, ''))
          .filter(Boolean);
        if (!keys.every((k) => byKey.has(k))) return full;
        const items = keys.map((k) => {
          const num = getNum(k);
          const e = byKey.get(k);
          const tip = escapeHtmlAttr(`${e.shortAuthor} (${e.year}) — ${e.title}`);
          return {
            num,
            html: `<a href="#ref-${k}" class="cite-link" data-cite-key="${k}" title="${tip}">${num}</a>`,
          };
        });
        items.sort((a, b) => a.num - b.num);
        return `<span class="cite-group">[${items.map((x) => x.html).join(', ')}]</span>`;
      });
    })
    .join('');

  // Append any remaining .bib entry (e.g. cited only inside an interactive chart),
  // excluding primary-paper entries reserved for "Cite This Paper" unless cited inline.
  for (const entry of bibEntries) {
    if (excludeUncitedKeys && excludeUncitedKeys.has(entry.key)) continue;
    getNum(entry.key);
  }

  const citationMap = {};
  for (const ref of ordered) {
    citationMap[ref.key] = ref;
  }

  return { content: resolved, references: ordered, citationMap };
}

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractCalloutLinks(markdown) {
  const block = String(markdown || '').match(
    /<div\s+class="paper-callout-links"[^>]*>([\s\S]*?)<\/div>/i
  );
  if (!block) return [];
  const links = [];
  const anchorRe = /<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let match = anchorRe.exec(block[1]);
  while (match) {
    const url = decodeHtmlEntities(match[1]);
    const label = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, ''));
    if (url && label) {
      links.push({ label, url });
    }
    match = anchorRe.exec(block[1]);
  }
  return links;
}

export function loadBlogReferences(slug, markdown, citePaperMeta = null) {
  const bibPath = path.join(BIB_DIR, `${slug}.bib`);
  if (!fs.existsSync(bibPath)) {
    return {
      content: markdown,
      references: [],
      citationMap: {},
      citePapers: [],
      bibUrl: null,
      rawBib: '',
    };
  }
  const rawBib = fs.readFileSync(bibPath, 'utf8');
  const entries = parseBibtex(rawBib);
  const byKey = new Map(entries.map((e) => [e.key, e]));
  const calloutLinks = extractCalloutLinks(markdown);
  const rawSpecs = Array.isArray(citePaperMeta)
    ? citePaperMeta
    : citePaperMeta
    ? [citePaperMeta]
    : [];
  const citePapers = rawSpecs
    .map((spec) => (typeof spec === 'string' ? { key: spec } : spec))
    .filter((spec) => spec && spec.key && byKey.has(spec.key))
    .map((spec) => {
      const entry = byKey.get(spec.key);
      const links = Array.isArray(spec.links)
        ? spec.links.filter((item) => item && item.url && item.label)
        : calloutLinks;
      return {
        key: entry.key,
        label: spec.label || null,
        title: entry.title,
        authors: entry.authors,
        year: entry.year,
        venue: entry.venue,
        url: spec.url || (links[0] && links[0].url) || entry.url || '',
        links,
        thirdParty: Boolean(spec.thirdParty),
        bibtex: formatCitePaperBibtex(entry),
      };
    });
  const excludeUncitedKeys = new Set(citePapers.map((p) => p.key));
  const { content, references, citationMap } = resolveBlogCitations(markdown, entries, {
    excludeUncitedKeys,
  });
  return {
    content,
    references,
    citationMap,
    citePapers,
    bibUrl: `/bib/${slug}.bib`,
    rawBib,
  };
}
