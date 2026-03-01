# Palette Registry

Six curated color palettes for the visual-explainer skill. Each palette provides a complete set of CSS custom properties, a Google Fonts pairing, and both light and dark theme definitions.

## How to Use

1. **Pick one palette per diagram** — don't mix palettes within a single HTML page.
2. Copy the CSS variables into your `:root` block (light theme) and the `@media (prefers-color-scheme: dark)` block (dark theme).
3. Include the Google Fonts `<link>` tag in your `<head>`.
4. The **`--domain-*` slots** are intentionally generic. Rename them semantically for your diagram's domain (e.g., `--domain-1` → `--redis`, `--domain-2` → `--factory`). The dim variants follow the same pattern.
5. Every palette defines the **full variable contract** — you can swap palettes without changing any template code.

### Required Variable Contract

Every palette defines all of these variables:

| Variable | Purpose |
|---|---|
| `--font-body`, `--font-mono` | Typography pairing |
| `--bg` | Page background |
| `--surface` | Card / panel background |
| `--surface2` | Nested surface (slightly different from surface) |
| `--surface-elevated` | Elevated card / popover background |
| `--border`, `--border-bright` | Subtle and prominent borders |
| `--text`, `--text-dim` | Primary and secondary text |
| `--accent`, `--accent-dim` | Primary accent color and muted variant |
| `--green`, `--green-dim` | Success / added / positive |
| `--red`, `--red-dim` | Error / removed / negative |
| `--orange`, `--orange-dim` | Warning / caution |
| `--domain-1` … `--domain-5` | Domain-specific accents (with `-dim` variants) |

---

## 1. Warm Terracotta

Earthy, warm, editorial feel — like a beautifully typeset architecture book.

**Fonts:** Instrument Serif (body) + JetBrains Mono (code)

```html
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Light Theme

```css
:root {
  /* Typography */
  --font-body: 'Instrument Serif', Georgia, serif;
  --font-mono: 'JetBrains Mono', 'Cascadia Code', monospace;

  /* Surfaces */
  --bg: #faf6f1;
  --surface: #f2ebe3;
  --surface2: #ede4d9;
  --surface-elevated: #ffffff;

  /* Borders */
  --border: rgba(120, 80, 50, 0.12);
  --border-bright: rgba(120, 80, 50, 0.28);

  /* Text */
  --text: #3d2b1f;
  --text-dim: #8c7565;

  /* Accent — warm terracotta */
  --accent: #c2613a;
  --accent-dim: rgba(194, 97, 58, 0.15);

  /* Semantic */
  --green: #5a8a4a;
  --green-dim: rgba(90, 138, 74, 0.15);
  --red: #b84233;
  --red-dim: rgba(184, 66, 51, 0.15);
  --orange: #c87f2a;
  --orange-dim: rgba(200, 127, 42, 0.15);

  /* Domain slots — rename for your diagram */
  --domain-1: #c2613a;
  --domain-1-dim: rgba(194, 97, 58, 0.15);
  --domain-2: #7a6340;
  --domain-2-dim: rgba(122, 99, 64, 0.15);
  --domain-3: #9b5e4f;
  --domain-3-dim: rgba(155, 94, 79, 0.15);
  --domain-4: #6a7d5a;
  --domain-4-dim: rgba(106, 125, 90, 0.15);
  --domain-5: #8b6e4e;
  --domain-5-dim: rgba(139, 110, 78, 0.15);
}
```

### Dark Theme

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1e1714;
    --surface: #2a2220;
    --surface2: #342b28;
    --surface-elevated: #3a302c;

    --border: rgba(210, 180, 155, 0.12);
    --border-bright: rgba(210, 180, 155, 0.25);

    --text: #e8ddd3;
    --text-dim: #9c8b7e;

    --accent: #e07a52;
    --accent-dim: rgba(224, 122, 82, 0.18);

    --green: #7db86a;
    --green-dim: rgba(125, 184, 106, 0.18);
    --red: #e05a4a;
    --red-dim: rgba(224, 90, 74, 0.18);
    --orange: #e0a040;
    --orange-dim: rgba(224, 160, 64, 0.18);

    --domain-1: #e07a52;
    --domain-1-dim: rgba(224, 122, 82, 0.18);
    --domain-2: #c4a96e;
    --domain-2-dim: rgba(196, 169, 110, 0.18);
    --domain-3: #c88070;
    --domain-3-dim: rgba(200, 128, 112, 0.18);
    --domain-4: #8aad74;
    --domain-4-dim: rgba(138, 173, 116, 0.18);
    --domain-5: #bfa07a;
    --domain-5-dim: rgba(191, 160, 122, 0.18);
  }
}
```

---

## 2. Cool Slate

Clean, technical, blue-gray — for architecture diagrams and system overviews.

**Fonts:** Sora (body) + IBM Plex Mono (code)

```html
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Light Theme

```css
:root {
  --font-body: 'Sora', 'Segoe UI', sans-serif;
  --font-mono: 'IBM Plex Mono', 'Consolas', monospace;

  --bg: #f4f6f9;
  --surface: #eaecf1;
  --surface2: #e0e3ea;
  --surface-elevated: #ffffff;

  --border: rgba(60, 75, 100, 0.10);
  --border-bright: rgba(60, 75, 100, 0.24);

  --text: #1e293b;
  --text-dim: #64748b;

  --accent: #3b6fc2;
  --accent-dim: rgba(59, 111, 194, 0.12);

  --green: #1a9a5c;
  --green-dim: rgba(26, 154, 92, 0.12);
  --red: #dc3545;
  --red-dim: rgba(220, 53, 69, 0.12);
  --orange: #d97706;
  --orange-dim: rgba(217, 119, 6, 0.12);

  --domain-1: #3b6fc2;
  --domain-1-dim: rgba(59, 111, 194, 0.12);
  --domain-2: #7c5cbf;
  --domain-2-dim: rgba(124, 92, 191, 0.12);
  --domain-3: #2e8a8a;
  --domain-3-dim: rgba(46, 138, 138, 0.12);
  --domain-4: #c25a6e;
  --domain-4-dim: rgba(194, 90, 110, 0.12);
  --domain-5: #5a7a3a;
  --domain-5-dim: rgba(90, 122, 58, 0.12);
}
```

### Dark Theme

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f1724;
    --surface: #182038;
    --surface2: #1e2844;
    --surface-elevated: #243050;

    --border: rgba(148, 175, 220, 0.10);
    --border-bright: rgba(148, 175, 220, 0.22);

    --text: #e2e8f0;
    --text-dim: #7a8baa;

    --accent: #5b9cf5;
    --accent-dim: rgba(91, 156, 245, 0.16);

    --green: #34d888;
    --green-dim: rgba(52, 216, 136, 0.16);
    --red: #f56565;
    --red-dim: rgba(245, 101, 101, 0.16);
    --orange: #f5a623;
    --orange-dim: rgba(245, 166, 35, 0.16);

    --domain-1: #5b9cf5;
    --domain-1-dim: rgba(91, 156, 245, 0.16);
    --domain-2: #a78bfa;
    --domain-2-dim: rgba(167, 139, 250, 0.16);
    --domain-3: #4ecdc4;
    --domain-3-dim: rgba(78, 205, 196, 0.16);
    --domain-4: #f087a0;
    --domain-4-dim: rgba(240, 135, 160, 0.16);
    --domain-5: #8bc264;
    --domain-5-dim: rgba(139, 194, 100, 0.16);
  }
}
```

---

## 3. Forest

Deep greens, natural, organic — evokes forest canopy light and moss.

**Fonts:** DM Sans (body) + Fira Code (code)

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Fira+Code:wght@400;500;600&display=swap" rel="stylesheet">
```

### Light Theme

```css
:root {
  --font-body: 'DM Sans', 'Helvetica Neue', sans-serif;
  --font-mono: 'Fira Code', 'Cascadia Code', monospace;

  --bg: #f2f5f0;
  --surface: #e6ebe2;
  --surface2: #dce3d6;
  --surface-elevated: #fbfcfa;

  --border: rgba(45, 75, 40, 0.10);
  --border-bright: rgba(45, 75, 40, 0.22);

  --text: #1a2e18;
  --text-dim: #607a5a;

  --accent: #2d7a3f;
  --accent-dim: rgba(45, 122, 63, 0.12);

  --green: #2d8a4e;
  --green-dim: rgba(45, 138, 78, 0.12);
  --red: #c0392b;
  --red-dim: rgba(192, 57, 43, 0.12);
  --orange: #b8860b;
  --orange-dim: rgba(184, 134, 11, 0.12);

  --domain-1: #2d7a3f;
  --domain-1-dim: rgba(45, 122, 63, 0.12);
  --domain-2: #6a5a30;
  --domain-2-dim: rgba(106, 90, 48, 0.12);
  --domain-3: #4a7a7a;
  --domain-3-dim: rgba(74, 122, 122, 0.12);
  --domain-4: #8a5a3a;
  --domain-4-dim: rgba(138, 90, 58, 0.12);
  --domain-5: #5a6a8a;
  --domain-5-dim: rgba(90, 106, 138, 0.12);
}
```

### Dark Theme

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #111a10;
    --surface: #1a2818;
    --surface2: #223422;
    --surface-elevated: #2a3e28;

    --border: rgba(140, 190, 130, 0.10);
    --border-bright: rgba(140, 190, 130, 0.22);

    --text: #d4e4d0;
    --text-dim: #7a9a72;

    --accent: #4ec96a;
    --accent-dim: rgba(78, 201, 106, 0.16);

    --green: #4ec96a;
    --green-dim: rgba(78, 201, 106, 0.16);
    --red: #e76f5a;
    --red-dim: rgba(231, 111, 90, 0.16);
    --orange: #e0a840;
    --orange-dim: rgba(224, 168, 64, 0.16);

    --domain-1: #4ec96a;
    --domain-1-dim: rgba(78, 201, 106, 0.16);
    --domain-2: #c4b060;
    --domain-2-dim: rgba(196, 176, 96, 0.16);
    --domain-3: #60bab4;
    --domain-3-dim: rgba(96, 186, 180, 0.16);
    --domain-4: #c49060;
    --domain-4-dim: rgba(196, 144, 96, 0.16);
    --domain-5: #80a0cc;
    --domain-5-dim: rgba(128, 160, 204, 0.16);
  }
}
```

---

## 4. Ocean

Teals and blues, calm, spacious — inspired by open water and maritime charts.

**Fonts:** Plus Jakarta Sans (body) + Azeret Mono (code)

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Azeret+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Light Theme

```css
:root {
  --font-body: 'Plus Jakarta Sans', 'Helvetica Neue', sans-serif;
  --font-mono: 'Azeret Mono', 'Consolas', monospace;

  --bg: #f0f6f8;
  --surface: #e2eef2;
  --surface2: #d4e5ec;
  --surface-elevated: #fcfdfe;

  --border: rgba(30, 80, 110, 0.10);
  --border-bright: rgba(30, 80, 110, 0.22);

  --text: #0e2a3a;
  --text-dim: #5a7f94;

  --accent: #0d7c8c;
  --accent-dim: rgba(13, 124, 140, 0.12);

  --green: #0f8a5f;
  --green-dim: rgba(15, 138, 95, 0.12);
  --red: #c43e3e;
  --red-dim: rgba(196, 62, 62, 0.12);
  --orange: #c47a1a;
  --orange-dim: rgba(196, 122, 26, 0.12);

  --domain-1: #0d7c8c;
  --domain-1-dim: rgba(13, 124, 140, 0.12);
  --domain-2: #2a6ab8;
  --domain-2-dim: rgba(42, 106, 184, 0.12);
  --domain-3: #5e5aa0;
  --domain-3-dim: rgba(94, 90, 160, 0.12);
  --domain-4: #1a8a7a;
  --domain-4-dim: rgba(26, 138, 122, 0.12);
  --domain-5: #8a5a6a;
  --domain-5-dim: rgba(138, 90, 106, 0.12);
}
```

### Dark Theme

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0a1820;
    --surface: #12242e;
    --surface2: #1a303c;
    --surface-elevated: #22404e;

    --border: rgba(100, 190, 210, 0.10);
    --border-bright: rgba(100, 190, 210, 0.22);

    --text: #d0e8f0;
    --text-dim: #6a9ab0;

    --accent: #2cc4d4;
    --accent-dim: rgba(44, 196, 212, 0.16);

    --green: #34d89a;
    --green-dim: rgba(52, 216, 154, 0.16);
    --red: #f06060;
    --red-dim: rgba(240, 96, 96, 0.16);
    --orange: #f0a830;
    --orange-dim: rgba(240, 168, 48, 0.16);

    --domain-1: #2cc4d4;
    --domain-1-dim: rgba(44, 196, 212, 0.16);
    --domain-2: #5aa0f0;
    --domain-2-dim: rgba(90, 160, 240, 0.16);
    --domain-3: #9a8ae0;
    --domain-3-dim: rgba(154, 138, 224, 0.16);
    --domain-4: #30d4ba;
    --domain-4-dim: rgba(48, 212, 186, 0.16);
    --domain-5: #d490a8;
    --domain-5-dim: rgba(212, 144, 168, 0.16);
  }
}
```

---

## 5. Dusk

Warm purples and amber, sunset gradients — dramatic and expressive.

**Fonts:** Bricolage Grotesque (body) + Fragment Mono (code)

```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@300;400;500;600;700&family=Fragment+Mono&display=swap" rel="stylesheet">
```

### Light Theme

```css
:root {
  --font-body: 'Bricolage Grotesque', 'Georgia', sans-serif;
  --font-mono: 'Fragment Mono', 'Cascadia Code', monospace;

  --bg: #f8f4fa;
  --surface: #eee6f4;
  --surface2: #e4daea;
  --surface-elevated: #fdfcfe;

  --border: rgba(90, 50, 120, 0.10);
  --border-bright: rgba(90, 50, 120, 0.22);

  --text: #2a1840;
  --text-dim: #7a6890;

  --accent: #8a3ab0;
  --accent-dim: rgba(138, 58, 176, 0.12);

  --green: #3a8a5a;
  --green-dim: rgba(58, 138, 90, 0.12);
  --red: #c4384a;
  --red-dim: rgba(196, 56, 74, 0.12);
  --orange: #c87a20;
  --orange-dim: rgba(200, 122, 32, 0.12);

  --domain-1: #8a3ab0;
  --domain-1-dim: rgba(138, 58, 176, 0.12);
  --domain-2: #c45a30;
  --domain-2-dim: rgba(196, 90, 48, 0.12);
  --domain-3: #5a5ac0;
  --domain-3-dim: rgba(90, 90, 192, 0.12);
  --domain-4: #b04a80;
  --domain-4-dim: rgba(176, 74, 128, 0.12);
  --domain-5: #6a8a3a;
  --domain-5-dim: rgba(106, 138, 58, 0.12);
}
```

### Dark Theme

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #160e22;
    --surface: #221838;
    --surface2: #2e2248;
    --surface-elevated: #3a2c58;

    --border: rgba(180, 150, 220, 0.10);
    --border-bright: rgba(180, 150, 220, 0.22);

    --text: #e8daf4;
    --text-dim: #9480aa;

    --accent: #c470f0;
    --accent-dim: rgba(196, 112, 240, 0.16);

    --green: #5ad88a;
    --green-dim: rgba(90, 216, 138, 0.16);
    --red: #f06070;
    --red-dim: rgba(240, 96, 112, 0.16);
    --orange: #f0a840;
    --orange-dim: rgba(240, 168, 64, 0.16);

    --domain-1: #c470f0;
    --domain-1-dim: rgba(196, 112, 240, 0.16);
    --domain-2: #f09050;
    --domain-2-dim: rgba(240, 144, 80, 0.16);
    --domain-3: #8a8af0;
    --domain-3-dim: rgba(138, 138, 240, 0.16);
    --domain-4: #e070b0;
    --domain-4-dim: rgba(224, 112, 176, 0.16);
    --domain-5: #a0d060;
    --domain-5-dim: rgba(160, 208, 96, 0.16);
  }
}
```

---

## 6. Sand

Muted yellows and browns, desert — warm minimalism with a tactile feel.

**Fonts:** Crimson Pro (body) + Noto Sans Mono (code)

```html
<link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Noto+Sans+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Light Theme

```css
:root {
  --font-body: 'Crimson Pro', 'Georgia', serif;
  --font-mono: 'Noto Sans Mono', 'Consolas', monospace;

  --bg: #f8f4ec;
  --surface: #f0e8da;
  --surface2: #e8dece;
  --surface-elevated: #fefcf8;

  --border: rgba(100, 80, 50, 0.10);
  --border-bright: rgba(100, 80, 50, 0.24);

  --text: #3a3020;
  --text-dim: #8a7a62;

  --accent: #a0762a;
  --accent-dim: rgba(160, 118, 42, 0.14);

  --green: #5a8a40;
  --green-dim: rgba(90, 138, 64, 0.14);
  --red: #b84040;
  --red-dim: rgba(184, 64, 64, 0.14);
  --orange: #c0841a;
  --orange-dim: rgba(192, 132, 26, 0.14);

  --domain-1: #a0762a;
  --domain-1-dim: rgba(160, 118, 42, 0.14);
  --domain-2: #7a6a4a;
  --domain-2-dim: rgba(122, 106, 74, 0.14);
  --domain-3: #6a8a7a;
  --domain-3-dim: rgba(106, 138, 122, 0.14);
  --domain-4: #9a6a50;
  --domain-4-dim: rgba(154, 106, 80, 0.14);
  --domain-5: #6a6a8a;
  --domain-5-dim: rgba(106, 106, 138, 0.14);
}
```

### Dark Theme

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1a1610;
    --surface: #26201a;
    --surface2: #322a22;
    --surface-elevated: #3e3428;

    --border: rgba(200, 180, 140, 0.10);
    --border-bright: rgba(200, 180, 140, 0.22);

    --text: #e4d8c4;
    --text-dim: #9a8a72;

    --accent: #d4a040;
    --accent-dim: rgba(212, 160, 64, 0.18);

    --green: #7ac050;
    --green-dim: rgba(122, 192, 80, 0.18);
    --red: #e06060;
    --red-dim: rgba(224, 96, 96, 0.18);
    --orange: #e0a030;
    --orange-dim: rgba(224, 160, 48, 0.18);

    --domain-1: #d4a040;
    --domain-1-dim: rgba(212, 160, 64, 0.18);
    --domain-2: #b0a070;
    --domain-2-dim: rgba(176, 160, 112, 0.18);
    --domain-3: #80c0a8;
    --domain-3-dim: rgba(128, 192, 168, 0.18);
    --domain-4: #d09070;
    --domain-4-dim: rgba(208, 144, 112, 0.18);
    --domain-5: #9a9ac4;
    --domain-5-dim: rgba(154, 154, 196, 0.18);
  }
}
```

---

## Quick Reference

| # | Palette | Body Font | Mono Font | Vibe |
|---|---|---|---|---|
| 1 | Warm Terracotta | Instrument Serif | JetBrains Mono | Earthy, editorial |
| 2 | Cool Slate | Sora | IBM Plex Mono | Technical, precise |
| 3 | Forest | DM Sans | Fira Code | Natural, organic |
| 4 | Ocean | Plus Jakarta Sans | Azeret Mono | Calm, spacious |
| 5 | Dusk | Bricolage Grotesque | Fragment Mono | Dramatic, warm purple |
| 6 | Sand | Crimson Pro | Noto Sans Mono | Desert minimalism |
