# Quentin Delfosse — Personal Website & CV (`quentindelfosse.me`)

Personal academic & robotics CV website built with Next.js 16 static export (adapted from [`kunpai/academic-site-template`](https://github.com/kunpai/academic-site-template)) and deployed to GitHub Pages.

## Structure

- **Home (`/`)**: Crisp CV (Hero, Alignment / Robotics / DIY Projects highlight cards, Work Experience, Education, Selected Publications, Skills & Languages)
- **Alignment (`/alignment/`)**: 9 flagship agent alignment, reasoning faithfulness, neurosymbolic RL, and benchmark works (`content/data/alignment.json`)
- **Robotics (`/robotics/` & `/robotics/[slug]/`)**: 6 robotics projects (`content/data/robotics.json`) + 5 migrated Markdown write-ups with self-hosted photos, videos, and 3D embeds (`content/robotics/*.md`)
- **Projects (`/projects/` & `/projects/[slug]/`)**: 6 DIY & maker projects (`content/data/projects.json`) + migrated Markdown build logs with self-hosted photos, video, and 3D embeds (`content/projects/*.md`)
- **Publications (`/publications/`)**: Full publication record with type filter tabs, BibTeX popovers, search, and interactive Research Topic Graph (`content/data/publications.json`)
- **Contact (`/contact/`)**: Obfuscated email with one-click copy, Munich location, and direct profile cards (Google Scholar, GitHub, LinkedIn, CV PDF)

## Updating Content

- **Profile & settings**: `content/config.json`
- **Experience / Education / Skills**: `content/data/work-experience.json`, `education.json`, `skills.json`
- **Alignment, Robotics & Projects cards**: `content/data/alignment.json`, `content/data/robotics.json`, `content/data/projects.json`, `content/robotics/*.md`, `content/projects/*.md`
- **Publications (`.bib` import)**:
  ```bash
  python3 scripts/import_bibtex.py path/to/your.bib
  ```
- **Regenerate LaTeX CV & 1-Page Resume PDFs**:
  ```bash
  python3 scripts/generate_resumes.py
  ```
  (Also runs automatically via `.github/workflows/build-resume.yml` on pushes to `content/` or `scripts/`.)

## Local Preview & Build (requires Node.js 22)

```bash
npm ci
npm run dev      # local development server
npm run build    # validate + generate llms.txt + static export to out/ + sitemap
```

## Deployment & OVH DNS Cutover

Pushes to `main` trigger `.github/workflows/deploy.yml`, which validates schemas, lints, builds the static export (`out/`), and deploys to GitHub Pages (`public/CNAME` = `quentindelfosse.me`).

To point `quentindelfosse.me` from OVH DNS to GitHub Pages, configure:
- `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- `CNAME` record for `www`: `k4ntz.github.io.`

The previous Sep 2024 Hugo draft is preserved on the `archive/hugo-2024` branch.
