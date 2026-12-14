---
name: summarize-paper
description: >-
  Summarizes a research paper (from an arXiv ID/URL, local PDF, or existing site publication)
  into a published Blog post on quentindelfosse.me with a bespoke Swiss Editorial Motivation/Problem
  illustration, exact data extracted from the paper, and modernized interactive SVG figures for each
  research question. Use when the user invokes /summarize-paper or asks to write a structured paper
  summary with recreated interactive figures for the website. Don't use for quick chat-only paper Q&A
  or editing unrelated site pages.
---

# Summarize Paper Skill (`/summarize-paper`)

Publish a structured, visual, interactive paper summary blog post on Quentin Delfosse's website (`/Users/kantoz/Documents/k4ntz.github.io`) with exact extracted data and modernized Swiss Editorial graphics.

## Input

Accepts any of:
- An arXiv URL or ID (e.g., `2603.23607` or `https://arxiv.org/abs/2603.23607`)
- A local PDF path
- A paper title already listed in `content/data/publications.json` (resolve its arXiv/PDF link first)

## Workflow

### 1. Acquire Paper & Extract Exact Ground Truth

Run the bundled extraction script (run `--help` first if unsure of flags):

```bash
python3 /Users/kantoz/Documents/k4ntz.github.io/.agents/skills/summarize-paper/scripts/fetch_paper.py \
  --source "<arxiv-id-or-url-or-pdf>" \
  --out "<scratch-dir>/paper_<slug>"
```

- Prefer `paper.html` (arXiv LaTeXML) and unpacked `src/` (`.tex` tables and vector matplotlib `.pdf` figures) over eyeballing raster plots.
- For vector matplotlib PDFs inside `src/figures/`, decompress their PDF streams (`zlib`) to extract exact numeric scatter points, line series, and `±std` bands; verify reported summary stats (e.g., Pearson `r`, means, win rates) against the extracted arrays.
- Record the exact submission date (`MM/DD/YYYY` from `abs.html`), full author list (bolding **Quentin Delfosse** if he is a co-author), venue/status, and external links (arXiv, PDF, code/dataset).

### 2. Generate Swiss Editorial Illustrations

Generate two 16:9 illustrations via `image-generator` (run sequentially or max 2 to avoid rate limits), visually inspect each with `read_file`, and copy them into `public/images/blogs/`:
1. **Cover illustration** (`public/images/blogs/<slug>.jpg`): Clean axonometric/architectural visual metaphor of the paper's core system/domain.
2. **Motivation & Problem illustration** (`public/images/blogs/<slug>-motivation.jpg`): Crisp visual depiction of the specific failure mode or core problem described in the opening paragraph (inspired by the paper's Fig. 1).

**Mandatory visual constraints:**
- Pure white (`#ffffff`) to faint cool slate (`#f8fafc`) architectural drafting grid background.
- Crisp charcoal ink linework (`#1e293b`), royal cobalt (`#2563eb`), teal (`#0d9488`), and burnt amber (`#ea580c` / `#d97706`) accents.
- **Strictly ZERO text, letters, numbers, labels, borders, or watermarks** inside raster images.

### 3. Build Modern Interactive Figures

Read [references/chart-patterns.md](./references/chart-patterns.md) before coding charts.

- Create `components/charts/<slug>Charts.js` (`'use client'`) implementing one modern interactive SVG component per **RQ** (plus an optional compact dataset/architecture chart for Method if helpful).
- Follow the site's zero-dependency Swiss Editorial design (`ChartCard`, `.sci-chart-*` CSS tokens, seamless Light & Dark modes, hover/drag readouts, tab switchers for multi-panel RQs or tables, toggleable series pills).
- Register every chart in `components/charts/index.js` inside both `SCIENTIFIC_CHARTS` and the explicit `switch` statement in `ScientificChartByName` (required for React 19 ESLint).
- Never eyeball plot values when exact `.tex` tables or vector PDF coordinates exist; label axes, units, and improvement directions (`↑` / `↓`) clearly and verify zero text label overlap.

### 4. Write the Paper Summary Post & Cross-Link

Create `content/blogs/<slug>.md` using **this exact five-part structure**:

1. **Frontmatter & Paper Callout:** `category: "Paper Summaries"`, original paper date (no "Updated" badge), cover `image`, concise `description`, and `<div class="paper-callout">...</div>` with authors and links.
2. **`## Motivation & Problem`:** **One single, tight paragraph** stating both the motivation and the core problem, immediately followed by `<figure class="blog-figure">` embedding `<slug>-motivation.jpg` with an explanatory `<figcaption>`.
3. **`## Method`:** Summarized concisely with the **main bullet points** (3–5 bold-led bullets), optionally followed by a compact interactive dataset/architecture visual.
4. **`## Experimental Evaluation`:** Contains **only each RQ** (`### RQ1: ...`, `### RQ2: ...`, etc.) paired directly with its modernized interactive figure (`<div data-scientific-chart="..."></div>`) answering that RQ. Avoid prose walls between RQs.
5. **`## Conclusion`:** One crisp synthesis paragraph summarizing the main findings and takeaways.
6. **`## Paper & Resources`:** Prominent callout card with direct links to the paper (arXiv, PDF) and public code/dataset repositories.

**CommonMark safety rule:** Always leave a blank line BEFORE and AFTER every raw HTML block (`<div>`, `<figure>`) so CommonMark never swallows subsequent Markdown syntax.

**Cross-linking (when applicable):** If the paper appears in `content/data/publications.json`, `content/data/alignment.json`, or `content/data/robotics.json`, add `"Paper Summary": "/blogs/<slug>/"` to its `links` object (and upgrade placeholder SVG art to the new cover if appropriate).

### 5. Build, Deploy, Sync & Visual Audit

Local Node.js is blocked by corporate macOS Santa; always build via GitHub Actions:

1. Validate modified JSON files, commit, and push to `origin main`.
2. Watch `.github/workflows/deploy.yml` for the pushed commit SHA:
   ```bash
   gh run watch <run-id> -R k4ntz/k4ntz.github.io --exit-status
   ```
3. Download `static-site-out` to a temp directory and sync **in-place** into `/Users/kantoz/Documents/k4ntz.github.io/out/` using `rsync -a --delete "$TMP/" /Users/kantoz/Documents/k4ntz.github.io/out/` (preserves directory inode for any running `python3 -m http.server 8000`).
4. Run the bundled audit script to verify zero raw Markdown leaks, verify all images load, and capture Light + Dark Chrome screenshots of every interactive figure:
   ```bash
   python3 /Users/kantoz/Documents/k4ntz.github.io/.agents/skills/summarize-paper/scripts/audit_post.py \
     --slug "<slug>" \
     --shots "<scratch-dir>/shots_<slug>"
   ```
5. **Visually inspect every captured screenshot with `read_file`**, checking specifically for label collisions, axis clipping, Dark mode contrast, and raw Markdown syntax. Fix any defect, re-deploy, and re-verify before reporting completion.
