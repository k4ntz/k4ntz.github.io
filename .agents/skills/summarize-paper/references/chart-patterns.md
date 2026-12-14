# Scientific Chart Patterns & Website Conventions

Reference for building modern interactive figures for `quentindelfosse.me` inside `components/charts/`.

## 1. Existing Building Blocks

- **Continuous analytical curves (`y = f(x)` + sliders):** Reuse `<ScientificChart>` from `components/scientificChart.js` directly (see `StreufertDriverChart` in `components/charts/index.js`).
- **Empirical paper figures & tables (scatter, bar, dumbbell, sweep, multi-tab):** Build dedicated components in `components/charts/<slug>Charts.js` modeled on `components/charts/kitscenesCharts.js` and reuse the existing `.sci-chart-*` CSS classes in `styles/globals.css`.

## 2. Swiss Editorial Palette

Use restrained, colorblind-safe accents that maintain high contrast in both Light (`#ffffff`) and Dark (`#0d1016`) themes:

| Role | Hex | Usage |
| :--- | :--- | :--- |
| Primary / Ours / Positive | `#2563eb` | Royal cobalt — primary series, main metric, improved shift |
| Secondary / Upper Bound | `#0d9488` | Teal — secondary comparison, reference bound, favorable delta |
| Contrast / Warning / Alt | `#d97706` | Burnt amber — competing metric (`L2`), exception group |
| Third Series / Family | `#7c3aed` | Violet — third model family or comparison series |
| Alert / Negative Delta | `#e11d48` | Rose — threshold lines, degradation delta |
| Baseline / Neutral | `#64748b` | Slate — non-reasoning or legacy baselines |

Always bind card surfaces, borders, grid lines, and text to CSS variables (`var(--bg-elevated)`, `var(--bg-subtle)`, `var(--text)`, `var(--text-muted)`, `var(--text-subtle)`, `var(--border)`, `var(--accent-soft)`). Never hardcode `#000` or `#fff` on text or card backgrounds.

## 3. Choosing the Right Modern Chart Pattern

| Paper Figure / Table Type | Recommended Interactive Pattern | Key Interactions |
| :--- | :--- | :--- |
| Correlation scatter (Metric A vs. Metric B) | Dual-axis scatter + OLS fit + translucent 95% CI bands | Series toggle pills; hover/click scenario highlights vertical pair & exact readout |
| Method vs. baseline table (multiple metrics) | Horizontal grouped bars with hollow/diamond median markers | Metric tab switcher (`Metric A ↑` vs `Metric B ↓`); hover row readout |
| Trade-off across many models (2 metrics) | 2D Quadrant Scatter + Ranked Bar tab | Family color legend; alert region shading; non-overlapping per-point `(dx, dy, anchor)` |
| Before → After intervention + win rate | Split Dumbbell Shift + Win-Rate horizontal bars + GT bound line | Color-code improved vs. regressed; tab switch to secondary metric |
| Hyperparameter / temperature sweep | Dual-axis line + shaded `±std` bands + vertical pointer scrubber | Hover/drag snaps to step; live `% change from baseline` pills; model toggles |
| Ablation delta table (`Δ` around 0) | Centered diverging horizontal bar chart (`zero-line`) | Metric toggle (`ΔMetric 1` vs `ΔMetric 2`); green/teal favorable vs. rose unfavorable |
| Category breakdown / dataset split | Horizontal proportional bar list | Hover/click row updates bottom explanation strip |

## 4. Available `.sci-chart-*` CSS Classes (`styles/globals.css`)

- Container & header: `.sci-chart-card`, `.sci-chart-header`, `.sci-chart-title-row`, `.sci-chart-title`, `.sci-chart-subtitle`
- Tabs & legends: `.sci-chart-tabs`, `.sci-chart-tab` (`.is-active`), `.sci-chart-legend`, `.sci-legend-pill` (`.is-active` / `.is-hidden`), `.sci-legend-dot`, `.sci-legend-static`, `.sci-diamond-swatch`, `.sci-hollow-swatch`, `.sci-line-swatch` (`.is-dashed`)
- SVG canvas & labels: `.sci-chart-stage`, `.sci-chart-svg`, `.sci-axis-line`, `.sci-zero-line`, `.sci-grid-line`, `.sci-probe-line`, `.sci-tick-label`, `.sci-bar-label`, `.sci-point-label`, `.sci-axis-label`, `.sci-vline-label`, `.sci-group-kicker`, `.sci-region` (`.sci-region-negative`, `.sci-region-positive`, `.sci-region-positive-alt`)
- Footer readout: `.sci-chart-readout`, `.sci-readout-pills`, `.sci-readout-pill`, `.sci-readout-region`, `.sci-chart-footer-note`

## 5. React 19 ESLint & Markdown Gotchas

- **Registry wiring (`components/charts/index.js`):** Always dispatch chart names via an explicit `switch (name)` inside `ScientificChartByName` — dynamic `const Comp = REGISTRY[name]; return <Comp />` triggers React 19 static-component lint errors.
- **Quotes in JSX:** Use curly apostrophes (`’`) or JS string expressions to avoid `react/no-unescaped-entities`.
- **No `setState` inside `useEffect`:** Derive computed state with `useMemo` or directly during render.
- **CommonMark HTML blocks:** Separate every `<div data-scientific-chart="..."></div>`, `<div class="math-block">...</div>`, and `<figure>...</figure>` with blank lines above AND below so following Markdown (`**bold**`, `*italic*`, `- bullets`) is never swallowed as raw text.
- **Embed syntax in Markdown:** `<div data-scientific-chart="my-chart-id"></div>` (handled automatically by `MarkdownDiv` in `lib/markdown.js`).
