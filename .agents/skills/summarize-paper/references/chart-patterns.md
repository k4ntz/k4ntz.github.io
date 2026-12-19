# Scientific Chart Patterns & Website Conventions

Reference for building modern interactive figures for `quentindelfosse.me` inside `components/charts/`.

## 1. Existing Building Blocks

- **Continuous analytical curves (`y = f(x)` + sliders):** Reuse `<ScientificChart>` from `components/scientificChart.js` directly (see `StreufertDriverChart` in `components/charts/index.js`).
- **Empirical paper figures & tables:** Build dedicated components in `components/charts/<slug>Charts.js` reusing `.sci-chart-*` CSS classes in `styles/globals.css`.
- **Live Atari / JAXAtari rollouts:** Reuse `<AtariScenePlayer>` (`components/charts/AtariScenePlayer.js`) with native game aspect ratio (`aspectScaleX={1.0}`), per-pane Play/Pause, single-frame step (`‹`/`›`), and speed slider (`0.1×–1.0×`).
- **Shared Neurosymbolic Atari-19 Benchmark Table:** Reuse `<NeurosymbolicBenchmarkTable>` & `<SharedBenchmarkCaption>` (`components/charts/NeurosymbolicBenchmarkTable.js`) rather than duplicating tables across posts.

## 2. Swiss Editorial Palette & Theme Safety

Use restrained, colorblind-safe accents that maintain high contrast in both Light (`#ffffff`) and Dark (`#0d1016`, `data-bs-theme="dark"`) themes:

| Role | Hex | Usage |
| :--- | :--- | :--- |
| Primary / Ours / Positive | `#2563eb` | Royal cobalt — primary series, main metric, improved shift |
| Secondary / Upper Bound | `#0d9488` | Teal — secondary comparison, reference bound, favorable delta |
| Success / Aligned | `#059669` | Emerald — aligned/zero-shot gains, GT overlays |
| Contrast / Warning / Alt | `#d97706` / `#ea580c` | Amber / Orange — competing metric (`L2`), neural baseline, exception group |
| Third Series / Family | `#7c3aed` / `#c026d3` | Violet / Pink — third family, BlendRL accent |
| Alert / Negative Delta | `#e11d48` | Rose — threshold lines (`100% Human`), degradation delta |
| Baseline / Neutral | `#64748b` | Slate — non-reasoning or legacy baselines |

- Always bind card surfaces, borders, grid lines, and text to CSS variables (`var(--bg-elevated)`, `var(--bg-subtle)`, `var(--text)`, `var(--text-muted)`, `var(--text-subtle)`, `var(--border)`, `var(--accent-soft)`).
- Never hardcode black/dark fills (`#000`, `#111`) behind text or card backgrounds — they break Light mode readability.
- Keep border radii crisp and compact (`3–4px`) across cards, badges, and SVG pills.

## 3. Second-Order Metrics Patterns (Mandatory)

Every empirical chart and table must surface verified uncertainty (`±1σ`, `± SE`, `95% CI` / Wilson CI, or `IQR [Q1–Q3]`):

- **Vertical/Horizontal SVG Error Whiskers:** Draw stem + perpendicular end-caps (`stroke="var(--text)"` or series color, `strokeWidth="1.2–1.5"`).
  - Always place bar value labels at `Math.min(yTop, yWhiskHi) - 4` so numbers never overlap the upper cap.
  - When a wide upper CI exceeds the axis domain, draw a crisp open chevron arrow (`▸`) at the axis boundary instead of truncating silently, and show the full interval in the hover readout.
  - On dumbbell plots with overlapping spreads, offset Clean (`cy - 6`, dashed) vs. Shifted (`cy + 6`, solid) whiskers vertically so both intervals stay legible.
- **Exact 95% Wilson Binomial CI Helper** (for binary rates `k / N`):
  ```js
  function wilsonCI95(k, n) {
    if (!n) return [0, 0];
    const z = 1.959964, p = k / n, denom = 1 + (z * z) / n;
    const center = (p + (z * z) / (2 * n)) / denom;
    const half = (z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) / denom;
    return [Math.max(0, center - half), Math.min(1, center + half)];
  }
  ```
- **Shaded Uncertainty / IQR Ribbons (Curves):** Render translucent polygon bands (`fillOpacity="0.12–0.16"`) behind lines with a toggleable legend pill (`±1σ Std Bands` / `Cross-Game IQR [Q1–Q3]`, default ON).
- **CSS Whisker Overlays Inside `.atari-attr-track` Bars:** Set `style={{ position: 'relative', overflow: 'visible' }}` on the track, scale the bar domain to `Math.max(1, val + std) * 1.06`, and position a `paddingTop/Bottom: 4px; backgroundClip: 'content-box'; borderLeft/Right: '1.5px solid var(--text)'` overlay spanning `[loPct%, hiPct%]`.
- **Benchmark Tables:** Display `mean ± std` cleanly (muted smaller `.sci-pm` or inline `±`), **bold the best value(s) per row**, default Atari/RL scores to **HNS (%)** with a toggle to **Raw (+ Human)**, and add cross-game **IQR `[Q1–Q3]`** under Median and **`± SE`** under Mean summary rows.
- **Single-Run Transparency:** When an original paper genuinely reports single runs (`n=1`) or deterministic sweeps, omit whiskers for that series and explicitly state `(n=1)` or `mean only in paper` in the legend/readout.

## 4. Choosing the Right Interactive Chart Pattern

| Paper Figure / Table Type | Recommended Interactive Pattern | Key Interactions |
| :--- | :--- | :--- |
| Correlation scatter (Metric A vs. B) | Dual-axis scatter + OLS fit + 95% CI bands | Series toggle pills; hover/click highlights vertical pair + readout |
| Method vs. baseline table (multi-metric) | Horizontal grouped bars + `±1σ` whiskers + diamond medians | Metric tab switcher (`↑`/`↓`); hover row readout |
| Trade-off across many models (2 metrics) | 2D Quadrant Scatter with 2D `±1σ` / Wilson CI crosshairs + Ranked tab | Family color legend; alert region shading; non-overlapping `(dx, dy)` |
| Before → After intervention + win rate | Split Dumbbell Shift + Win-Rate bars with `±1σ` whiskers + GT bound | Color-code improved vs. regressed; tab switch to secondary metric |
| Sweep / training curve | Line plot + shaded `±1σ` / IQR bands + vertical pointer scrubber | Hover/drag snaps to step; live readout pills; band/series toggles |
| Ablation delta table (`Δ` around 0) | Centered diverging horizontal bars (`zero-line`) + CI whiskers | Metric toggle; green/teal favorable vs. rose unfavorable |
| Category breakdown / dataset split | Horizontal proportional bar list | Hover/click row updates bottom explanation strip |

## 5. UX, Typography & Available `.sci-chart-*` Classes

- **Takeaway banner:** Pass `takeaway="..."` on every `ChartCard` (renders `.sci-chart-takeaway` directly above the plot).
- **Mobile scroll safety:** Put `style={{ touchAction: 'pan-y' }}` on every `<svg>` element.
- **Mathematical symbols:** Use `<MathSym base="L" sup="OC" />` / `<sup>`/`<sub>` in JSX and `<tspan dy="-3.6" fontSize="7.6">OC</tspan><tspan dy="3.6">` in SVG — never raw ASCII `L^OC` or `z_pres`.
- **Selector hierarchy:** Place broader selectors (Game / Environment, sorted alphabetically) above narrower toggles (Mode / Metric).
- **CSS classes (`styles/globals.css`):**
  - Container & header: `.sci-chart-card`, `.sci-chart-header`, `.sci-chart-title-row`, `.sci-chart-title`, `.sci-chart-subtitle`, `.sci-chart-takeaway`, `.sci-chart-takeaway-label`
  - Tabs & legends: `.sci-chart-tabs`, `.sci-chart-tab` (`.is-active`), `.sci-chart-legend`, `.sci-legend-pill` (`.is-active` / `.is-hidden`), `.sci-legend-dot`, `.sci-legend-static`, `.sci-diamond-swatch`, `.sci-hollow-swatch`, `.sci-line-swatch` (`.is-dashed`)
  - SVG canvas & labels: `.sci-chart-stage`, `.sci-chart-svg`, `.sci-svg`, `.sci-svg-responsive`, `.sci-axis-line`, `.sci-zero-line`, `.sci-grid-line`, `.sci-probe-line`, `.sci-tick-label`, `.sci-bar-label`, `.sci-point-label`, `.sci-axis-label`, `.sci-vline-label`, `.sci-group-kicker`, `.sci-region`
  - Tables & footers: `.jax-parity-table` (`.is-dense`, `.is-best`, `.sci-pm`), `.sci-chart-readout`, `.sci-readout-pills`, `.sci-readout-pill`, `.sci-readout-region`, `.sci-chart-footer-note`

## 6. React 19 Compiler & Markdown Gotchas

- **Registry wiring (`components/charts/index.js`):** Always dispatch chart names via an explicit `switch (name)` inside `ScientificChartByName` — dynamic `const Comp = REGISTRY[name]; return <Comp />` fails React 19 static-component lint.
- **React Compiler (`react-hooks/preserve-manual-memoization`):** Never pass freshly constructed objects/arrays from a render-time helper into `useMemo` dependencies. Compute cheap arrays directly during render or depend strictly on primitives (`scope`, `tab`, `gameId`).
- **Quotes & objects in JSX:** Use curly apostrophes (`’`) in JSX text (`react/no-unescaped-entities`); never repeat a key inside an inline `style={{ ... }}` object (`no-dupe-keys`).
- **No `setState` inside `useEffect`:** Derive computed state during render instead.
- **CommonMark HTML blocks:** Leave blank lines BEFORE and AFTER every `<div data-scientific-chart="..."></div>`, `<div class="math-block">...</div>`, and `<figure>...</figure>` in Markdown files.
