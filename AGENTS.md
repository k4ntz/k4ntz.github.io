---
description: Core engineering, Swiss Editorial design, React 19 / Next.js 16, scientific integrity, and GitHub Actions deployment rules for quentindelfosse.me.
---

# Website Guardrails (`quentindelfosse.me` / `k4ntz.github.io`)

## 1. Build & Deployment (Corporate macOS Santa Constraint)
- **Never run Node.js, `npm`, `npx`, or `next` locally** — Santa blocks local Node binaries.
- Before pushing, run a fast Python static pre-flight check (valid JSON, balanced JS/JSX delimiters, no duplicate object/style keys, curly apostrophes `’` in JSX prose).
- Always run `git pull --rebase origin main` before `git push origin main` (CI workflows auto-commit updated CV PDFs).
- Build and deploy exclusively via GitHub Actions (`deploy.yml`), watching the exact pushed commit SHA:
  ```bash
  gh run watch <run-id> -R k4ntz/k4ntz.github.io --exit-status
  ```
- Download the `static-site-out` artifact to a temp directory and sync **in-place** into `out/`:
  ```bash
  rsync -a --delete "$TMP/" /Users/kantoz/Documents/k4ntz.github.io/out/
  ```
  *(In-place `rsync` preserves the directory inode for any running `python3 -m http.server 8000`.)*

## 2. Swiss Editorial Design System & UX Invariants
- **Theme:** Modern crisp white light theme by default (`#ffffff` / cool slate — never creamy or paper-ish); opt-in dark mode (`data-bs-theme="dark"`), no third "system default" option. Profile picture switches automatically between light and dark variants (rounded square).
- **Border radius:** Keep crisp, compact corners (`3–4px`) globally across tiles, chips, cards, and inner diagram boxes — avoid overly rounded pill-like tiles.
- **Theme-safe tokens:** Bind card surfaces, borders, grid lines, and SVG fills/text strictly to CSS variables (`var(--bg-elevated)`, `var(--bg-subtle)`, `var(--text)`, `var(--text-muted)`, `var(--text-subtle)`, `var(--border)`, `var(--accent-soft)`). Never hardcode dark/black boxes or `#000`/`#fff` text that break Light or Dark contrast.
- **Mobile usability:**
  - Always set `style={{ touchAction: 'pan-y' }}` on interactive `<svg>` elements so full-width charts never hijack vertical touch scrolling on mobile.
  - Keep cards, hero metadata, and CV/social action buttons evenly sized, centered, and free of horizontal overflow at `390×844`.
- **Navigation & discoverability:**
  - Featured editorial cards (`article.editorial-split-card`) must navigate cleanly on full-card click (not only on the image/title).
  - Category chips filter posts with an active filter banner and a dismissible `×` reset chip.
  - Homepage timeline sections (Work Experience, Education, Selected Publications) show the first item by default with `Expand ▾` / `Collapse ▴` controls.
- **Typography & math:** Use consistent site fonts across publications without forced awkward linebreaks. Render real mathematical superscripts/subscripts (`<sup>`/`<sub>`, `<MathSym>`, or SVG `<tspan dy>`) — never raw ASCII `L^OC` or `z_pres` in prose or charts.

## 3. React 19 / Next.js 16 & CommonMark Hygiene
- **React Compiler (`react-hooks/preserve-manual-memoization`):** Never pass freshly allocated objects/arrays (e.g., returned from a render helper) into `useMemo` dependencies — compute lightweight values directly during render or depend only on primitives (`scope`, `tab`, `id`).
- **Static chart dispatch:** Register every chart in `components/charts/index.js` inside both `SCIENTIFIC_CHARTS` and the explicit `switch (name)` inside `ScientificChartByName` (dynamic `const Comp = MAP[name]` triggers React 19 static-component lint errors).
- **JSX & hooks:** Use curly apostrophes (`’`) in JSX text (`react/no-unescaped-entities`); avoid `setState` inside `useEffect` for derived state; avoid duplicate keys in object/inline-style literals.
- **CommonMark safety:** Always leave a blank line BEFORE and AFTER every raw HTML block (`<div>`, `<figure>`) in `content/blogs/*.md` so subsequent Markdown (`**bold**`, `*italic*`, `- bullets`) is never swallowed as raw text.

## 4. Scientific Integrity & Bio Accuracy
- **Second-order metrics mandatory:** Every empirical chart and benchmark table must display verified uncertainty (`±1σ`, `± SE`, `95% CI` / Wilson binomial CI, or `IQR [Q1–Q3]`) extracted verbatim from paper LaTeX tables, decompressed vector PDFs, local JSONs, or exact analytical formulas. **Zero fabricated numbers:** explicitly mark isolated single-run (`n=1`) or deterministic point estimates.
- **Tables & benchmarks:** Bold the best value(s) per row; present **Human-Normalized Scores (HNS %)** by default on Atari/RL benchmarks with a toggle to **Raw Scores (+ Human column)**; reuse shared components (`NeurosymbolicBenchmarkTable`) with cross-links across related posts.
- **Bio accuracy:** Never overstate unfinished credentials (use accurate phrasing such as *"pursued a PhD"* / doctoral researcher).

## 5. Verification Before Reporting Done
- Visually audit rendered pages in `out/` with headless Chrome (`--user-data-dir=<temp>`) across Light mode, Dark mode (`data-bs-theme="dark"`), and Mobile (`390×844`), verifying zero console errors, zero broken images, zero horizontal overflow, and inspecting screenshots directly with `read_file`.
