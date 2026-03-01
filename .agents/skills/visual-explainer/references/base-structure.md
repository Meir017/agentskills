# Base Structure

Every diagram — regardless of type — follows this canonical page shell. Read this file before generating any HTML.

## HTML Skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Descriptive Title</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=...&display=swap" rel="stylesheet">
  <style>
    /* 1. CSS Variables (theme) */
    /* 2. Reset + base */
    /* 3. Animation */
    /* 4. Layout */
    /* 5. Typography */
    /* 6. Components (ve-card, ve-callout, etc.) */
    /* 7. Diagram-specific styles */
    /* 8. Responsive overrides */
  </style>
</head>
<body>
  <!-- Content -->
  <!-- Scripts (if needed) -->
</body>
</html>
```

## CSS Reset + Base (required in every template)

```css
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  padding: 40px;
  min-height: 100vh;
  line-height: 1.6;
}
```

Always add a background atmosphere (see `./css-patterns.md` — Background Atmosphere section). Never leave the body as a flat solid color.

## Required CSS Variables

Every template must define at minimum these variables in `:root` and in the `prefers-color-scheme: dark` media query:

```css
:root {
  /* Typography */
  --font-body: '...', system-ui, sans-serif;
  --font-mono: '...', 'SF Mono', Consolas, monospace;

  /* Surfaces */
  --bg: ...;
  --surface: ...;
  --surface2: ...;

  /* Borders */
  --border: rgba(...);
  --border-bright: rgba(...);

  /* Text */
  --text: ...;
  --text-dim: ...;

  /* Accent (minimum 1, typically 3-5) */
  --accent: ...;
  --accent-dim: ...;
}

@media (prefers-color-scheme: dark) {
  :root { /* all of the above, dark values */ }
}
```

Architecture reports additionally require: `--surface-elevated`, `--green`, `--green-dim`, `--red`, `--red-dim`, `--orange`, `--orange-dim`, `--accent-link`, and `--domain-1` through `--domain-5` with their `-dim` variants. See `./palette-registry.md` for pre-built palettes.

## Typography Contract

Consistent sizing across all diagram types:

```css
h1 {
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -0.5px;
  margin-bottom: 6px;
  text-wrap: balance;
}

.subtitle {
  color: var(--text-dim);
  font-family: var(--font-mono);
  font-size: 12px;
  margin-bottom: 32px;
}
```

- `h1` is always **36px, weight 700**. The heading font comes from your chosen palette.
- `.subtitle` is always **12px monospace**, dimmed. Contains context like "architecture report — path/to/lib" or "data flow · github actions → staging → production".
- `h2` headings (section titles) use the `.sec-head` pattern when a sidebar TOC is present (see `./responsive-nav.md`).

## Animation Class: `.ve-animate`

One animation class for staggered fade-in on page load. Use on every visible element.

```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

.ve-animate {
  animation: fadeUp 0.4s ease-out both;
  animation-delay: calc(var(--i, 0) * 0.06s);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Usage: `<div class="ve-card ve-animate" style="--i:3">`. Increment `--i` for each element to create the staggered effect.

**Do NOT use** `.animate`, `.ve-section`, or element-selector animations (`.section { animation: ... }`). Always use `.ve-animate`.

## Layout Wrappers

### Without sidebar TOC (most diagram types)

```css
.container {
  max-width: 1000px;
  margin: 0 auto;
}
```

### With sidebar TOC (architecture reports, multi-section pages with 4+ sections)

```css
.wrap {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 0 40px;
}
.main { min-width: 0; max-width: 960px; }
```

See `./responsive-nav.md` for the full TOC pattern including mobile collapse.

## Standard Component Classes

### `.ve-card` — Section / card component

```css
.ve-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px 24px;
  margin-bottom: 16px;
}
```

Depth variants:
- `.ve-card--hero` — elevated, accent-tinted border, for executive summaries / key sections
- `.ve-card--recessed` — inset shadow, for secondary content
- `.ve-card--elevated` — subtle drop shadow, for KPIs and focal elements

Color accent variants (colored left border):
- `.ve-card--accent` — uses `var(--accent)`
- `.ve-card--green`, `.ve-card--orange`, `.ve-card--red` — semantic colors
- `.ve-card--domain-1` through `.ve-card--domain-5` — library-specific (architecture reports)

See `./css-patterns.md` for full CSS of each variant.

### `.ve-card__label` — Section label (inside card)

```css
.ve-card__label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.ve-card__label .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  background: currentColor;
}
```

### `.ve-inner-grid` + `.ve-inner-card` — Component cards inside a section

```css
.ve-inner-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
}
.ve-inner-card {
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 14px 16px;
  min-width: 0;
}
.ve-inner-card .title { font-weight: 600; font-size: 13px; margin-bottom: 4px; }
.ve-inner-card .desc { color: var(--text-dim); font-size: 12px; line-height: 1.5; overflow-wrap: break-word; }
```

### `.ve-callout` — Accent-bordered info box

```css
.ve-callout {
  background: var(--surface2);
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  padding: 14px 18px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-dim);
}
.ve-callout strong { color: var(--text); font-weight: 600; }
.ve-callout code {
  font-family: var(--font-mono);
  font-size: 11px;
  background: var(--accent-dim);
  color: var(--accent);
  padding: 1px 5px;
  border-radius: 3px;
}
```

### `.ve-legend` — Color legend row

```css
.ve-legend {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}
.ve-legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dim);
}
.ve-legend-swatch {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}
```

### `.ve-badge` — Status / category badge

```css
.ve-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 6px;
  white-space: nowrap;
  letter-spacing: 0.3px;
}
.ve-badge::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.ve-badge--green  { background: var(--green-dim);  color: var(--green); }
.ve-badge--red    { background: var(--red-dim);    color: var(--red); }
.ve-badge--orange { background: var(--orange-dim); color: var(--orange); }
.ve-badge--accent { background: var(--accent-dim); color: var(--accent); }
```

### `.ve-table-wrap` + `.ve-table` — Data tables

```css
.ve-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 10px;
  margin: 12px 0;
}
.ve-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.ve-table thead { background: var(--surface2); }
.ve-table th {
  padding: 10px 14px;
  text-align: left;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text-dim);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  background: var(--surface2);
}
.ve-table td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--border);
  overflow-wrap: break-word;
}
.ve-table tr:nth-child(even) td { background: var(--surface2); }
.ve-table tr:hover td { background: var(--accent-dim); }
```

### `.ve-list` — Item list with marker

```css
.ve-list {
  list-style: none;
  font-size: 13px;
  line-height: 1.8;
}
.ve-list li {
  padding-left: 16px;
  position: relative;
  min-width: 0;
  overflow-wrap: break-word;
}
.ve-list li::before {
  content: '›';
  color: var(--text-dim);
  font-weight: 600;
  position: absolute;
  left: 0;
}
```

### `.ve-kpi` — KPI summary card

```css
.ve-kpi-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 14px;
  margin-bottom: 20px;
}
.ve-kpi {
  background: var(--surface-elevated, var(--surface));
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 18px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
.ve-kpi__value {
  font-size: 32px;
  font-weight: 400;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
.ve-kpi__label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  color: var(--text-dim);
  margin-top: 6px;
}
```

## Inline `code` in Components

Consistent styling for `<code>` inside any component:

```css
.ve-card code, .ve-inner-card code, .ve-callout code, .ve-table td code {
  font-family: var(--font-mono);
  font-size: 11px;
  background: var(--accent-dim);
  color: var(--accent);
  padding: 1px 5px;
  border-radius: 3px;
}
```

## Responsive Breakpoints

```css
@media (max-width: 768px) {
  body { padding: 16px; }
  h1 { font-size: 24px; }
  .ve-inner-grid { grid-template-columns: 1fr; }
  .ve-kpi-row { grid-template-columns: 1fr 1fr; }
}
```

For pages with sidebar TOC, add the 1000px breakpoint from `./responsive-nav.md`.

## Collapsible Sections (`<details>`)

```css
details.ve-collapsible {
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
}
details.ve-collapsible summary {
  padding: 14px 20px;
  background: var(--surface);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
  transition: background 0.15s ease;
}
details.ve-collapsible summary:hover { background: var(--surface-elevated, var(--surface)); }
details.ve-collapsible summary::-webkit-details-marker { display: none; }
details.ve-collapsible summary::before {
  content: '▸';
  font-size: 11px;
  color: var(--text-dim);
  transition: transform 0.15s ease;
}
details.ve-collapsible[open] summary::before { transform: rotate(90deg); }
details.ve-collapsible .ve-collapsible__body {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-dim);
}
```

## Checklist

Before generating any diagram, verify your HTML includes:
- [ ] CSS variables (at minimum: `--font-body`, `--font-mono`, `--bg`, `--surface`, `--border`, `--border-bright`, `--text`, `--text-dim`, `--accent`, `--accent-dim`)
- [ ] Dark theme via `@media (prefers-color-scheme: dark)`
- [ ] `.ve-animate` on all visible elements with staggered `--i`
- [ ] `prefers-reduced-motion` respect
- [ ] h1 at 36px, `.subtitle` at 12px mono
- [ ] Background atmosphere (not flat solid)
- [ ] All component classes use `ve-*` namespace
- [ ] No `.node` CSS class (Mermaid collision)
