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
    .replace(/\\url\{([^}]*)\}/g, '$1')
    .replace(/\{\\'e\}|\\'\{e\}|\\'e/g, 'é')
    .replace(/\{\\`e\}|\\`\{e\}|\\`e/g, 'è')
    .replace(/\{\\~n\}|\\~\{n\}|\\~n/g, 'ñ')
    .replace(/\{\\"u\}|\\"\{u\}|\\"u/g, 'ü')
    .replace(/\{\\"o\}|\\"\{o\}|\\"o/g, 'ö')
    .replace(/\{\\"a\}|\\"\{a\}|\\"a/g, 'ä')
    .replace(/\{\\'a\}|\\'\{a\}|\\'a/g, 'á')
    .replace(/\{\\'o\}|\\'\{o\}|\\'o/g, 'ó')
    .replace(/\\&/g, '&')
    .replace(/--/g, '–')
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

function normalizeSingleAuthor(raw) {
  const isOrg = raw.startsWith('{') && raw.endsWith('}');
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
  const venue = fields.booktitle || fields.journal || fields.howpublished || '';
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
      howpublished: decodeLatex(fields.howpublished || ''),
      eprint: (fields.eprint || '').replace(/[{}]/g, '').trim(),
      url: (fields.url || '').replace(/[{}]/g, '').trim(),
    };
    const { display: authors, shortAuthor } = formatAuthors(fields.author || '');
    const url =
      decodedFields.url ||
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
    });

    i = j;
  }

  return entries;
}

const CITE_RE = /\[(@[a-zA-Z0-9_:-]+(?:\s*[,;]\s*@[a-zA-Z0-9_:-]+)*)\]/g;

export function resolveBlogCitations(markdown, bibEntries) {
  const byKey = new Map(bibEntries.map((e) => [e.key, e]));
  const numByKey = new Map();
  const ordered = [];

  const getNum = (key) => {
    if (numByKey.has(key)) return numByKey.get(key);
    const entry = byKey.get(key);
    if (!entry) return null;
    const num = ordered.length + 1;
    numByKey.set(key, num);
    ordered.push({ ...entry, num });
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

  // Append any remaining .bib entry (e.g. cited only inside an interactive chart)
  for (const entry of bibEntries) {
    getNum(entry.key);
  }

  const citationMap = {};
  for (const ref of ordered) {
    citationMap[ref.key] = ref;
  }

  return { content: resolved, references: ordered, citationMap };
}

export function loadBlogReferences(slug, markdown) {
  const bibPath = path.join(BIB_DIR, `${slug}.bib`);
  if (!fs.existsSync(bibPath)) {
    return { content: markdown, references: [], citationMap: {}, bibUrl: null, rawBib: '' };
  }
  const rawBib = fs.readFileSync(bibPath, 'utf8');
  const entries = parseBibtex(rawBib);
  const { content, references, citationMap } = resolveBlogCitations(markdown, entries);
  return {
    content,
    references,
    citationMap,
    bibUrl: `/bib/${slug}.bib`,
    rawBib,
  };
}
