---
name: summarize-paper
description: >-
  Summarizes a research paper (from an arXiv ID/URL, local PDF, or existing site publication)
  into a published Blog post on quentindelfosse.me with a bespoke Swiss Editorial hero illustration,
  exact data and second-order metrics extracted from the paper (or local reproductions), and
  modernized interactive SVG figures for each research question. Use when the user invokes
  /summarize-paper or asks to write a structured paper summary with recreated interactive figures
  for the website. Don't use for quick chat-only paper Q&A or editing unrelated site pages.
---

# Summarize Paper Skill (`/summarize-paper`)

Publish a structured, visual, interactive paper summary blog post on Quentin Delfosse’s website (`/Users/kantoz/Documents/k4ntz.github.io`) with exact extracted data, verified second-order metrics, and modernized Swiss Editorial graphics.

## Input

Accepts any of:
- An arXiv URL or ID (e.g., `2603.23607` or `https://arxiv.org/abs/2603.23607`)
- A local PDF path
- A paper title already listed in `content/data/publications.json` (resolve its arXiv/PDF link first)

## Workflow

### 1. Acquire Paper & Extract Exact Ground Truth (Including Second-Order Metrics)

Run the bundled extraction script (run `--help` first if unsure of flags):

```bash
python3 /Users/kantoz/Documents/k4ntz.github.io/.agents/skills/summarize-paper/scripts/fetch_paper.py \
  --source "<arxiv-id-or-url-or-pdf>" \
  --out "<scratch-dir>/paper_<slug>"
```

- Prefer `paper.html` (arXiv LaTeXML) and unpacked `src/` (`.tex` tables and vector matplotlib `.pdf` figures) over eyeballing raster plots.
- For vector matplotlib PDFs inside `src/figures/`, decompress their PDF streams (`zlib`) to extract exact numeric scatter points, bar heights, line series, and **second-order metrics** (`±1σ`, `± SE`, `95% CI`, `IQR [p25–p75]`); verify reported summary stats against the extracted arrays.
- Where exact `(k, N)` counts exist (e.g., binary success/shortcut rates), compute exact **95% Wilson binomial CIs**.
- **Zero fabricated numbers:** If an isolated baseline genuinely has only a single run (`n=1`) or deterministic sweep in the paper, record that explicitly and label it transparently on the chart/table.
- Record the exact submission date (`MM/DD/YYYY` from `abs.html`), full author list (bolding **Quentin Delfosse** if he is a co-author), venue/status, and external links (arXiv, PDF, code/dataset).

### 2. Generate One Cohesive Swiss Editorial Hero Illustration

Generate **one** 16:9 hero illustration via `image-generator`, visually inspect it with `read_file`, and copy it into `public/images/blogs/<slug>.jpg`. Use this single cohesive illustration as both the post cover and the listing thumbnail (avoid redundant dual cover + motivation raster images when Figure 1 is an interactive SVG diagram or live rollout player).

**Mandatory visual constraints:**
- Pure white (`#ffffff`) to faint cool slate (`#f8fafc`) architectural drafting grid background.
- Crisp charcoal ink linework (`#1e293b`), royal cobalt (`#2563eb`), teal (`#0d9488`), and burnt amber (`#ea580c` / `#d97706`) accents.
- **Strictly ZERO text, letters, numbers, labels, borders, or watermarks** inside raster images.

### 3. Build Modern Interactive Figures

Read [references/chart-patterns.md](./references/chart-patterns.md) before coding charts.

- Create `components/charts/<slug>Charts.js` (`'use client'`) implementing one interactive SVG/HTML component per **RQ** (plus an interactive Figure 1 / architecture diagram where helpful).
- Every `ChartCard` must include:
  - A concise one-line **`takeaway`** banner summarizing the finding.
  - **Verified second-order metrics** rendered visually (`±1σ` / `95% CI` whiskers, shaded uncertainty/IQR bands, or inline `±` cells) and echoed in hover readouts. Place bar value labels above upper whisker caps (`Math.min(yTop, yWhiskHi) - 4`).
  - `style={{ touchAction: 'pan-y' }}` on every `<svg>` so charts never trap vertical touch scrolling on mobile.
  - Real mathematical typography (`<MathSym>`, `<sup>`/`<sub>`, or SVG `<tspan dy>`) — never raw ASCII `L^OC` or `z_pres`.
- **Concrete visual examples:** Pair abstract regimes/concepts with real environment visuals (e.g., live JAXAtari frames via `AtariScenePlayer` with native aspect ratios, individual pause/step/speed controls, bounding boxes, saliency maps, or hover-linked animated caption arrows).
- **Control hierarchy & defaults:** Place broader selectors (e.g., Environment/Game, ordered alphabetically) above narrower toggles (e.g., Logic vs. Neural); default multi-scope benchmarks to the broadest complete scope; bold the best value(s) per row in comparison tables; default Atari/RL tables to **Human-Normalized Scores (HNS %)** with a toggle to **Raw Scores (+ Human column)**.
- **Local / Pure-JAX reproductions:** When reproducing experiments on `JAXAtari` (covering `JAXAtari-15` + original paper games), present the reproduction as the primary view with a clear disclaimer note, place original paper tables/figures in a **collapsed-by-default Appendix** (`#original-results`), and reuse shared cross-post components (`NeurosymbolicBenchmarkTable`) where applicable. If training-only reward shaping was crafted, report 100% unmodified sparse eval scores and document exact shaping terms in a Reward Shaping Appendix table.
- Register every chart in `components/charts/index.js` inside both `SCIENTIFIC_CHARTS` and the explicit `switch (name)` inside `ScientificChartByName`.

### 4. Write the Paper Summary Post & Cross-Link

Create `content/blogs/<slug>.md` with a **descriptive, takeaway-oriented title** (not a dry paper acronym; for non-robotics RL/alignment papers, highlight counterfactual modding & misalignment testing where relevant) using this structure:

1. **Frontmatter, Callout & Hero Image:** `category: "Paper Summaries"`, original paper date (no "Updated" badge), cover `image`, concise `description`. If an eye-catching upgrade banner applies (e.g., *"Use JAXAtari"*), place it **below the chips and above the hero image**. Include `<div class="paper-callout">...</div>` with authors and links.
2. **`## Motivation & Problem`:** **One tight paragraph** stating both the motivation and the core problem, paired with Figure 1 (interactive diagram or live scene).
3. **`## Method`:** Summarized concisely with **3–5 bold-led bullet points**, optionally paired with a compact interactive architecture/dataset diagram.
4. **`## Experimental Evaluation`:** Contains **only each RQ** (`### RQ1: ...`, `### RQ2: ...`, etc.) paired directly with its interactive figure (`<div data-scientific-chart="..."></div>`). Avoid prose walls between RQs.
5. **`## Conclusion`:** One crisp synthesis paragraph summarizing main findings and takeaways.
6. **`## Paper & Resources`:** Callout card with direct links (arXiv, PDF, code/dataset), followed by any collapsed-by-default Original Results / Reward Shaping appendix.

**CommonMark safety rule:** Always leave a blank line BEFORE and AFTER every raw HTML block (`<div>`, `<figure>`) so CommonMark never swallows subsequent Markdown syntax.

**Cross-linking:** If the paper appears in `content/data/publications.json`, `content/data/alignment.json`, or `content/data/robotics.json`, add `"Paper Summary": "/blogs/<slug>/"` (and sync its thumbnail/card image to the new hero cover).

### 5. Pre-Flight, Deploy, Sync & Visual Audit

Local Node.js is blocked by corporate macOS Santa; always build via GitHub Actions:

1. Run Python pre-flight checks on modified JSON/JS files (valid JSON, balanced delimiters, curly apostrophes `’` in JSX, no duplicate inline style keys), `git pull --rebase origin main`, commit, and push to `origin main`.
2. Watch `.github/workflows/deploy.yml` for the exact pushed commit SHA:
   ```bash
   gh run watch <run-id> -R k4ntz/k4ntz.github.io --exit-status
   ```
3. Download `static-site-out` to a temp directory and sync **in-place** into `/Users/kantoz/Documents/k4ntz.github.io/out/` via `rsync -a --delete "$TMP/" /Users/kantoz/Documents/k4ntz.github.io/out/`.
4. Run the bundled audit script (checks raw Markdown leaks, console errors, broken images, horizontal overflow, and captures Desktop Light/Dark + Mobile screenshots):
   ```bash
   python3 /Users/kantoz/Documents/k4ntz.github.io/.agents/skills/summarize-paper/scripts/audit_post.py \
     --slug "<slug>" \
     --shots "<scratch-dir>/shots_<slug>"
   ```
5. **Visually inspect every captured screenshot with `read_file`**, checking for label/whisker collisions, axis clipping, Dark mode contrast, mobile overflow, and raw Markdown syntax. Fix any defect, re-deploy, and re-verify before reporting completion.
