---
name: website-deploy-qa
description: >-
  Guides general website edits, non-paper blog posts, CV updates, GitHub Actions builds, in-place
  out/ syncing, and Desktop + Mobile headless Chrome visual QA on quentindelfosse.me
  (/Users/kantoz/Documents/k4ntz.github.io). Use when editing site pages, projects, publications,
  styling, CV files, or deploying and previewing the website locally. Don't use for unrelated
  research repos or pure paper summarization (use summarize-paper for full paper summaries).
---

# Website Development, Deployment & QA Runbook (`quentindelfosse.me`)

Use this runbook whenever updating pages, styling, projects, publications, tutorials, or resumes in `/Users/kantoz/Documents/k4ntz.github.io` — including when starting a session from `/Users/kantoz/Documents`. Always follow [AGENTS.md](/Users/kantoz/Documents/k4ntz.github.io/AGENTS.md) as well.

## 1. Key Site Architecture & Reusable Components

- **Styling & Theme Tokens:** `styles/globals.css` — Swiss Editorial crisp light-by-default (`#ffffff` / cool slate), opt-in dark mode (`data-bs-theme="dark"`), compact `3–4px` border radius globally.
- **Structured Data:** `content/data/` (`publications.json`, `alignment.json`, `robotics.json`, `projects.json`, `home.json`, etc.).
- **Blog Posts:** `content/blogs/*.md` (category chips trigger client-side filtering with a dismissible `×` chip; full `article.editorial-split-card` clicks navigate to the post).
- **Interactive Charts:** `components/charts/index.js` (explicit `switch` in `ScientificChartByName` + `SCIENTIFIC_CHARTS`) and shared `NeurosymbolicBenchmarkTable.js`.
- **Reusable UI Components:** Diverse-sampling `Load more` lazy photo gallery (6 evenly spaced thumbnails by default → expands in place + lightbox), expandable homepage timelines (`Expand ▾` / `Collapse ▴`), and theme-switching rounded-square profile avatar.
- **LaTeX Resumes:** Built automatically by `.github/workflows/` (`Build Resumes`), which commits refreshed PDFs back to `main`.

## 2. Mandatory Local Pre-Flight Check (No Local Node.js)

Corporate macOS Santa blocks local Node.js (`npm`, `npx`, `next`). Before pushing:
1. Validate all edited `.json` files via `python3 -m json.tool`.
2. Verify edited `.js`/`.jsx` files have:
   - Balanced `()`, `[]`, `{}` delimiters.
   - Curly apostrophes (`’`) in JSX text (`react/no-unescaped-entities`).
   - Zero duplicate keys in inline `style={{ ... }}` objects (`no-dupe-keys`).
   - Zero `useMemo` calls depending on freshly allocated render-helper objects (`react-hooks/preserve-manual-memoization`).
3. Verify edited `.md` files have blank lines BEFORE and AFTER raw HTML blocks (`<div>`, `<figure>`).

## 3. Build, Deploy & In-Place Local Sync

1. Rebase onto `origin/main` first (picks up any CI-generated CV commits), commit, and push:
   ```bash
   cd /Users/kantoz/Documents/k4ntz.github.io
   git pull --rebase origin main
   git push origin main
   git rev-parse HEAD
   ```
2. Find and watch the `Build & Deploy Site (GitHub Pages)` run matching that exact SHA:
   ```bash
   gh run list -R k4ntz/k4ntz.github.io --limit 5 --json databaseId,headSha,status,workflowName
   gh run watch <run-id> -R k4ntz/k4ntz.github.io --exit-status
   ```
3. Download `static-site-out` to a temporary scratch folder and sync **in-place** into `out/`:
   ```bash
   gh run download <run-id> -R k4ntz/k4ntz.github.io -n static-site-out -D "$TMP_OUT"
   rsync -a --delete "$TMP_OUT/" /Users/kantoz/Documents/k4ntz.github.io/out/
   ```
4. To preview locally on port 8000:
   ```bash
   cd /Users/kantoz/Documents/k4ntz.github.io/out && python3 -m http.server 8000
   ```

## 4. Headless Chrome Visual QA (Desktop Light/Dark + Mobile)

Before reporting completion:
- For blog posts, run:
  ```bash
  python3 /Users/kantoz/Documents/k4ntz.github.io/.agents/skills/summarize-paper/scripts/audit_post.py \
    --slug "<slug>" \
    --shots "<scratch-dir>/shots_<slug>"
  ```
- For non-blog pages (`/`, `/alignment/`, `/projects/...`), run a headless Chrome CDP check using an isolated `--user-data-dir=<temp>` verifying:
  - Zero console exceptions (`Runtime.exceptionThrown` / `Log.entryAdded`).
  - Zero broken images after scrolling lazy content into view.
  - Zero horizontal overflow (`scrollWidth <= innerWidth + 2`) at both Desktop (`1280×960`) and Mobile (`390×844`).
  - Crisp Light (`data-bs-theme="light"`) and Dark (`data-bs-theme="dark"`) contrast, theme-switching avatar, and aligned buttons/cards.
- **Visually inspect every captured PNG with `read_file`** before declaring victory.
