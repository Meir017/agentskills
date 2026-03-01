# CSS Patterns for Diagrams

Reusable patterns for layout, connectors, theming, and visual effects in self-contained HTML diagrams. For the mandatory page shell and component class list, see `./base-structure.md`.

## Theme Setup

Always define both light and dark palettes via custom properties. Start with whichever fits the chosen aesthetic, ensure both work.

```css
:root {
  --font-body: 'Outfit', system-ui, sans-serif;
  --font-mono: 'Space Mono', 'SF Mono', Consolas, monospace;

  --bg: #f8f9fa;
  --surface: #ffffff;
  --surface-elevated: #ffffff;
  --border: rgba(0, 0, 0, 0.08);
  --border-bright: rgba(0, 0, 0, 0.15);
  --text: #1a1a2e;
  --text-dim: #6b7280;
  --accent: #0891b2;
  --accent-dim: rgba(8, 145, 178, 0.1);
  /* Semantic accents for diagram elements */
  --node-a: #0891b2;
  --node-a-dim: rgba(8, 145, 178, 0.1);
  --node-b: #059669;
  --node-b-dim: rgba(5, 150, 105, 0.1);
  --node-c: #d97706;
  --node-c-dim: rgba(217, 119, 6, 0.1);
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0d1117;
    --surface: #161b22;
    --surface-elevated: #1c2333;
    --border: rgba(255, 255, 255, 0.06);
    --border-bright: rgba(255, 255, 255, 0.12);
    --text: #e6edf3;
    --text-dim: #8b949e;
    --accent: #22d3ee;
    --accent-dim: rgba(34, 211, 238, 0.12);
    --node-a: #22d3ee;
    --node-a-dim: rgba(34, 211, 238, 0.12);
    --node-b: #34d399;
    --node-b-dim: rgba(52, 211, 153, 0.12);
    --node-c: #fbbf24;
    --node-c-dim: rgba(251, 191, 36, 0.12);
  }
}
```

## Background Atmosphere

Flat backgrounds feel dead. Use subtle gradients or patterns.

```css
/* Radial glow behind focal area */
body {
  background: var(--bg);
  background-image: radial-gradient(ellipse at 50% 0%, var(--accent-dim) 0%, transparent 60%);
}

/* Faint dot grid */
body {
  background-color: var(--bg);
  background-image: radial-gradient(circle, var(--border) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Diagonal subtle lines */
body {
  background-color: var(--bg);
  background-image: repeating-linear-gradient(
    -45deg, transparent, transparent 40px,
    var(--border) 40px, var(--border) 41px
  );
}

/* Gradient mesh (pick 2-3 positioned radials) */
body {
  background: var(--bg);
  background-image:
    radial-gradient(at 20% 20%, var(--node-a-dim) 0%, transparent 50%),
    radial-gradient(at 80% 60%, var(--node-b-dim) 0%, transparent 50%);
}
```

## Section / Card Components

The fundamental building block. A colored card representing a system component, pipeline step, or data entity.

**IMPORTANT: Never use `.node` as a CSS class name.** Mermaid.js internally uses `.node` on its SVG `<g>` elements with `transform: translate(x, y)` for positioning. Any page-level `.node` styles (hover transforms, box-shadows, transitions) will leak into Mermaid diagrams and break their layout. Use `.ve-card` instead (namespaced to avoid collisions with CSS frameworks like Bootstrap/Tailwind that also use `.card`).

```css
.ve-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 16px 20px;
  position: relative;
}

/* Colored accent border (left or top) */
.ve-card--accent-a {
  border-left: 3px solid var(--node-a);
}

/* --- Depth tiers: vary card depth to signal importance --- */

/* Elevated: KPIs, key sections, anything that should pop */
.ve-card--elevated {
  background: var(--surface-elevated);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04);
}

/* Recessed: code blocks, secondary content, detail panels */
.ve-card--recessed {
  background: color-mix(in srgb, var(--bg) 70%, var(--surface) 30%);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.06);
  border-color: var(--border);
}

/* Hero: executive summaries, focal elements — demands attention */
.ve-card--hero {
  background: color-mix(in srgb, var(--surface) 92%, var(--accent) 8%);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);
  border-color: color-mix(in srgb, var(--border) 50%, var(--accent) 50%);
}

/* Glass: special-occasion overlay effect (use sparingly) */
.ve-card--glass {
  background: color-mix(in srgb, var(--surface) 60%, transparent 40%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-color: rgba(255, 255, 255, 0.1);
}

/* Section label (monospace, uppercase, small) */
.ve-card__label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--node-a);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Colored dot indicator */
.ve-card__label::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
```

## Code Blocks

Code blocks need explicit whitespace preservation and a max-height constraint. Without these, code runs together and long files overwhelm the page.

### Basic Pattern

```css
.code-block {
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.5;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 16px;
  overflow-x: auto;
  /* CRITICAL: preserve line breaks and indentation */
  white-space: pre-wrap;
  word-break: break-word;
}

/* Constrain height for long code */
.code-block--scroll {
  max-height: 400px;
  overflow-y: auto;
}
```

```html
<pre class="code-block code-block--scroll"><code>// Your code here
public class MyService
{
    private readonly ILogger _logger;
}</code></pre>
```

### File Header Pattern

Show code with a filename header:

```css
.code-file {
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
}

.code-file__header {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-dim);
  background: color-mix(in srgb, var(--surface) 80%, var(--accent) 20%);
  padding: 8px 16px;
  border-bottom: 1px solid var(--border);
}

.code-file pre {
  margin: 0;
  padding: 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: auto;
}
```

```html
<div class="code-file">
  <div class="code-file__header">Program.cs</div>
  <pre><code>var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();</code></pre>
</div>
```

### Implementation Plan Guidance

When generating pages that show implementation plans or feature specs, don't dump full file contents into code blocks. Instead show the structure:
- Function/method signatures with brief inline comments
- Key 10-20 line snippets that demonstrate the pattern
- Pseudocode for complex logic, real code for API surface

## Overflow Protection

Grid and flex children default to `min-width: auto`, which prevents them from shrinking below their content width. Long text, inline code badges, and non-wrapping elements will blow out containers.

### Global rules

```css
/* Every grid/flex child must be able to shrink */
.grid > *, .flex > *,
[style*="display: grid"] > *,
[style*="display: flex"] > * {
  min-width: 0;
}

/* Long text wraps instead of overflowing */
body {
  overflow-wrap: break-word;
}
```

### Side-by-side comparison panels

```css
.comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.comparison > * {
  min-width: 0;
  overflow-wrap: break-word;
}

@media (max-width: 768px) {
  .comparison { grid-template-columns: 1fr; }
}
```

### Never use `display: flex` on `<li>` for marker characters

Using `display: flex` on a list item to position a `::before` marker creates an anonymous flex item for the remaining text content. That anonymous flex item gets `min-width: auto` and you **cannot** set `min-width: 0` on anonymous boxes. Lines with many inline `<code>` badges will overflow their container with no CSS fix possible.

Use absolute positioning for markers instead:

```css
/* WRONG — causes overflow with inline code badges */
li {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
li::before {
  content: '›';
  flex-shrink: 0;
}

/* RIGHT — text wraps normally */
li {
  padding-left: 14px;
  position: relative;
}
li::before {
  content: '›';
  position: absolute;
  left: 0;
}
```

### List markers overlapping container borders

When lists appear inside bordered containers (`.ve-card`, `.callout`, etc.), default `list-style-position: outside` places the bullet/number outside the padding box. If the container has no left padding, markers clip or overlap the border.

**Solution 1 — Move markers inside:**
```css
.ve-card ul, .ve-card ol {
  list-style-position: inside;
}
```

**Solution 2 — Add padding (preserves hanging indent):**
```css
.ve-card ul, .ve-card ol {
  padding-left: 2em;
}
```

**Solution 3 — Custom markers with absolute positioning** (most control):
```css
.ve-card li {
  list-style: none;
  padding-left: 1.5em;
  position: relative;
}
.ve-card li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--accent);
}
```

Rule of thumb: use `list-style-position: inside` or `padding-left: 2em` for lists in bordered containers.

## Mermaid Zoom Controls

Mermaid diagrams are often too small to read comfortably, especially complex flowcharts and sequence diagrams. Add zoom controls to every `.mermaid-wrap` container.

### CSS

```css
.mermaid-wrap {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 32px 24px;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}
.mermaid-wrap::-webkit-scrollbar { width: 6px; height: 6px; }
.mermaid-wrap::-webkit-scrollbar-track { background: transparent; }
.mermaid-wrap::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
.mermaid-wrap::-webkit-scrollbar-thumb:hover { background: var(--text-dim); }

.mermaid-inner {
  transform-origin: 0 0;
  cursor: grab;
}
.mermaid-inner.dragging { cursor: grabbing; }

.zoom-controls {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  gap: 2px;
  z-index: 10;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 2px;
}

.zoom-controls button {
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  color: var(--text-dim);
  font-family: var(--font-mono);
  font-size: 14px;
  cursor: pointer;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease, color 0.15s ease;
}

.zoom-controls button:hover {
  background: var(--border);
  color: var(--text);
}

@media (prefers-reduced-motion: reduce) {
  .mermaid-inner { transition: none; }
}

/* ── Focus / fullscreen overlay with zoom + pan ── */
.focus-overlay {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--bg);
}
.focus-overlay.active { display: block; }
.focus-overlay.is-active { display: block; }

/* Canvas fills viewport MINUS 48px toolbar at bottom */
.focus-canvas {
  position: absolute;
  inset: 0;
  bottom: 48px;
  overflow: hidden;
  cursor: grab;
}
.focus-canvas.is-dragging { cursor: grabbing; }
.focus-canvas svg {
  position: absolute;
  left: 0; top: 0;
  transform-origin: 0 0;
  will-change: transform;
}

/* Toolbar pinned to bottom center */
.focus-toolbar {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: var(--surface, #1e1e2e);
  border-top: 1px solid var(--border, #333);
}
.focus-toolbar button {
  background: var(--border, #444);
  color: var(--text);
  border: none;
  border-radius: 4px;
  width: 32px; height: 32px;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.focus-toolbar button:hover { background: var(--accent, #58a6ff); }
.focus-zoom-label {
  font-size: 13px;
  color: var(--text-dim, #aaa);
  min-width: 48px;
  text-align: center;
  font-family: var(--font-mono, monospace);
}
```

### HTML

```html
<div class="mermaid-wrap">
  <div class="zoom-controls">
    <button onclick="zoomIn(this)" title="Zoom in">+</button>
    <button onclick="zoomOut(this)" title="Zoom out">&minus;</button>
    <button onclick="zoomReset(this)" title="Reset zoom">&#8634;</button>
    <button onclick="focusDiagram(this)" title="Focus mode">&#x26F6;</button>
  </div>
  <div class="mermaid-inner">
    <pre class="mermaid">
      graph TD
        A --> B
    </pre>
  </div>
</div>

<!-- Focus overlay (one per page, placed before </body>) -->
<div class="focus-overlay" id="focus-overlay">
  <div class="focus-canvas" id="focus-canvas"></div>
  <div class="focus-toolbar">
    <button onclick="focusZoomBy(1.3)" title="Zoom in">+</button>
    <button onclick="focusZoomBy(0.7)" title="Zoom out">&minus;</button>
    <span class="focus-zoom-label" id="focus-zoom-label">100%</span>
    <button onclick="focusFit()" title="Fit to screen">&#8634;</button>
    <button onclick="closeFocus()" title="Close (Esc)">&times;</button>
  </div>
</div>
```

### JavaScript

Add once at the end of the page. Handles button clicks, scroll-to-zoom, and click-and-drag panning on all `.mermaid-wrap` containers via a translate+scale state object on `.mermaid-inner`:

```javascript
function getZoomState(btn) {
  const wrap = btn.closest('.mermaid-wrap');
  const inner = wrap.querySelector('.mermaid-inner');
  if (!inner._zoom) inner._zoom = { scale: 1, x: 0, y: 0 };
  return { wrap, inner, state: inner._zoom };
}

function applyZoom(inner, state) {
  inner.style.transform = 'translate(' + state.x + 'px, ' + state.y + 'px) scale(' + state.scale + ')';
}

function zoomIn(btn) {
  const { inner, state } = getZoomState(btn);
  state.scale = Math.min(state.scale * 1.2, 5);
  applyZoom(inner, state);
}

function zoomOut(btn) {
  const { inner, state } = getZoomState(btn);
  state.scale = Math.max(state.scale / 1.2, 0.3);
  applyZoom(inner, state);
}

function zoomReset(btn) {
  const { inner, state } = getZoomState(btn);
  state.scale = 1; state.x = 0; state.y = 0;
  applyZoom(inner, state);
}

document.querySelectorAll('.mermaid-wrap').forEach(function(wrap) {
  var inner = wrap.querySelector('.mermaid-inner');
  if (!inner) return;
  if (!inner._zoom) inner._zoom = { scale: 1, x: 0, y: 0 };

  wrap.addEventListener('wheel', function(e) {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    var state = inner._zoom;
    var delta = e.deltaY > 0 ? 0.9 : 1.1;
    state.scale = Math.min(Math.max(state.scale * delta, 0.3), 5);
    applyZoom(inner, state);
  }, { passive: false });

  var dragging = false, startX, startY;
  inner.addEventListener('mousedown', function(e) {
    if (inner._zoom.scale <= 1) return;
    dragging = true;
    startX = e.clientX - inner._zoom.x;
    startY = e.clientY - inner._zoom.y;
    inner.classList.add('dragging');
  });
  document.addEventListener('mousemove', function(e) {
    if (!dragging) return;
    inner._zoom.x = e.clientX - startX;
    inner._zoom.y = e.clientY - startY;
    applyZoom(inner, inner._zoom);
  });
  document.addEventListener('mouseup', function() {
    dragging = false;
    if (inner) inner.classList.remove('dragging');
  });
});

// ── Focus / fullscreen overlay with zoom + pan ──
var _focus = { scale: 1, x: 0, y: 0 };
var _focusDrag = { active: false, sx: 0, sy: 0 };

function _focusApply() {
  var svg = document.getElementById('focus-canvas').querySelector('svg');
  if (!svg) return;
  svg.style.transform = 'translate(' + _focus.x + 'px,' + _focus.y + 'px) scale(' + _focus.scale + ')';
  document.getElementById('focus-zoom-label').textContent = Math.round(_focus.scale * 100) + '%';
}

function _svgNaturalSize() {
  var svg = document.getElementById('focus-canvas').querySelector('svg');
  if (!svg) return { w: 800, h: 600 };
  var vb = svg.viewBox && svg.viewBox.baseVal;
  if (vb && vb.width > 0) return { w: vb.width, h: vb.height };
  try { var b = svg.getBBox(); if (b.width > 0) return { w: b.width, h: b.height }; } catch(e) {}
  return { w: svg.clientWidth || 800, h: svg.clientHeight || 600 };
}

function focusFit() {
  var canvas = document.getElementById('focus-canvas');
  var sz = _svgNaturalSize();
  var pad = 60;
  var s = Math.min((canvas.clientWidth - pad) / sz.w, (canvas.clientHeight - pad) / sz.h, 3);
  _focus.scale = s;
  _focus.x = (canvas.clientWidth - sz.w * s) / 2;
  _focus.y = (canvas.clientHeight - sz.h * s) / 2;
  _focusApply();
}

function focusZoomBy(factor) {
  var canvas = document.getElementById('focus-canvas');
  var cx = canvas.clientWidth / 2, cy = canvas.clientHeight / 2;
  var ns = Math.min(Math.max(_focus.scale * factor, 0.05), 20);
  var r = ns / _focus.scale;
  _focus.x = cx - r * (cx - _focus.x);
  _focus.y = cy - r * (cy - _focus.y);
  _focus.scale = ns;
  _focusApply();
}

// Shared helper — clones the SVG into the overlay and opens it
function _openFocusSvg(svg) {
  var canvas = document.getElementById('focus-canvas');
  canvas.innerHTML = '';
  var clone = svg.cloneNode(true);
  clone.removeAttribute('style');
  clone.removeAttribute('width');
  clone.removeAttribute('height');
  canvas.appendChild(clone);
  document.getElementById('focus-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(function() { focusFit(); });
}

// Called from the ⛶ button inside a .mermaid-wrap container
function focusDiagram(btn) {
  var wrap = btn.closest('.mermaid-wrap');
  var svg = wrap ? (wrap.querySelector('.mermaid svg') || wrap.querySelector('.mermaid-inner svg')) : null;
  if (!svg) return;
  _openFocusSvg(svg);
}

// Alternative entry point — pass a container ID to focus its SVG
function openFocus(id) {
  var el = id ? document.getElementById(id) : null;
  var svg = el ? el.querySelector('svg') : document.querySelector('.mermaid svg, .mermaid-inner svg');
  if (!svg) return;
  _openFocusSvg(svg);
}

function closeFocus() {
  var overlay = document.getElementById('focus-overlay');
  if (overlay) { overlay.classList.remove('active'); overlay.classList.remove('is-active'); }
  var canvas = document.getElementById('focus-canvas');
  if (canvas) canvas.innerHTML = '';
  document.body.style.overflow = '';
  _focus = { scale: 1, x: 0, y: 0 };
}

// Pan: mouse drag on focus canvas
(function() {
  var canvas = document.getElementById('focus-canvas');
  if (!canvas) return;
  canvas.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return;
    _focusDrag = { active: true, sx: e.clientX - _focus.x, sy: e.clientY - _focus.y };
    canvas.classList.add('is-dragging');
    e.preventDefault();
  });
  window.addEventListener('mousemove', function(e) {
    if (!_focusDrag.active) return;
    _focus.x = e.clientX - _focusDrag.sx;
    _focus.y = e.clientY - _focusDrag.sy;
    _focusApply();
  });
  window.addEventListener('mouseup', function() {
    _focusDrag.active = false;
    var c = document.getElementById('focus-canvas');
    if (c) c.classList.remove('is-dragging');
  });
  // Wheel zoom in focus overlay (no modifier needed)
  canvas.addEventListener('wheel', function(e) {
    e.preventDefault();
    var rect = canvas.getBoundingClientRect();
    var mx = e.clientX - rect.left, my = e.clientY - rect.top;
    var f = e.deltaY < 0 ? 1.12 : 0.88;
    var ns = Math.min(Math.max(_focus.scale * f, 0.05), 20);
    var r = ns / _focus.scale;
    _focus.x = mx - r * (mx - _focus.x);
    _focus.y = my - r * (my - _focus.y);
    _focus.scale = ns;
    _focusApply();
  }, { passive: false });
})();

// Close on Esc key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeFocus();
});

// Close on click outside the SVG (on the backdrop)
var _foEl = document.getElementById('focus-overlay');
if (_foEl) _foEl.addEventListener('click', function(e) {
  if (e.target === this) closeFocus();
});
```

The focus overlay occupies the full viewport (`position: fixed; inset: 0`) with the page's own `--bg` color as background. The `.focus-canvas` fills the viewport minus 48px at the bottom reserved for the toolbar. The SVG is positioned absolutely inside `.focus-canvas` and transformed via `translate() scale()` for smooth zoom/pan.

**Critical CSS rules:**
- `.focus-canvas` **must** use `position: absolute; inset: 0; bottom: 48px` — NOT `width: 100%; height: 100%` which would overlap the toolbar
- `.focus-toolbar` **must** use `position: absolute; bottom: 0; left: 0; right: 0` — a centered bottom bar, NOT `top: 14px; right: 14px`
- `.focus-overlay` must have both `.active` and `.is-active` selectors that set `display: block`
- Never place other CSS selectors (like a stray `.focus-toolbar`) on the line immediately before `.focus-overlay {` — this creates an unintended descendant selector (`.focus-toolbar .focus-overlay`) that breaks `display: none`

**Entry points:**
- `focusDiagram(btn)` — called from ⛶ button inside `.mermaid-wrap`, walks up to find SVG
- `openFocus(id)` — alternative for pages that pass a container ID (e.g., `onclick="openFocus('mermaid-container')"`)
- Both call `_openFocusSvg(svg)` which clones the SVG, appends to canvas, and auto-fits

**Controls:**
- **+/−** buttons zoom in/out centered on viewport middle
- **Zoom label** shows current percentage (e.g., `122%`)
- **↻** (fit) resets the diagram to fit within the screen with padding
- **×** closes the overlay (also Esc key)
- **Mouse wheel** zooms centered on cursor position (no Ctrl/Cmd modifier needed in focus mode)
- **Click-and-drag** pans the diagram (grab/grabbing cursor)

The zoom range is 5%–2000%. `focusFit()` calculates the optimal scale to show the full SVG within the viewport with 60px padding on each side.

## Scaling Small Diagrams

Complex Mermaid diagrams with 10+ nodes often render too small at default font size. Two solutions:

**1. Increase font size in themeVariables:**
```javascript
themeVariables: {
  fontSize: '18px', // or '20px' for very complex diagrams
}
```

**2. CSS scale transform on the container:**
```css
.mermaid-inner svg {
  transform: scale(1.2);
  transform-origin: top center;
}
```

Narrow vertical flowcharts must be centered, not left-aligned:
```css
.mermaid-inner {
  display: flex;
  justify-content: center;
}
```

## Grid Layouts

### Architecture Diagram (2-column with sidebar)
```css
.arch-grid {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-template-rows: auto;
  gap: 20px;
  max-width: 1100px;
  margin: 0 auto;
}

.arch-grid__sidebar { grid-column: 1; }
.arch-grid__main { grid-column: 2; }
.arch-grid__full { grid-column: 1 / -1; }
```

### Pipeline (horizontal steps)
```css
.pipeline {
  display: flex;
  align-items: stretch;
  gap: 0;
  overflow-x: auto;
  padding-bottom: 8px;
}

.pipeline__step {
  min-width: 130px;
  flex-shrink: 0;
}

.pipeline__arrow {
  display: flex;
  align-items: center;
  padding: 0 4px;
  color: var(--border-bright);
  font-size: 18px;
  flex-shrink: 0;
}

/* Parallel branch within a pipeline */
.pipeline__parallel {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
```

### Card Grid (dashboard / metrics)
```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
```

### Data Tables

Use real `<table>` elements for tabular data. Wrap in a scrollable container for wide tables.

```css
/* Scrollable wrapper for wide tables */
.table-wrap {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
}

.table-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* Base table */
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  line-height: 1.5;
}

/* Header */
.data-table thead {
  position: sticky;
  top: 0;
  z-index: 2;
}

.data-table th {
  background: var(--surface-elevated, var(--surface2, var(--surface)));
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--text-dim);
  text-align: left;
  padding: 12px 16px;
  border-bottom: 2px solid var(--border-bright);
  white-space: nowrap;
}

/* Cells */
.data-table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  vertical-align: top;
  color: var(--text);
}

/* Let text-heavy columns wrap naturally */
.data-table .wide {
  min-width: 200px;
  max-width: 500px;
}

/* Right-align numeric columns */
.data-table td.num,
.data-table th.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-family: var(--font-mono);
}

/* Alternating rows */
.data-table tbody tr:nth-child(even) {
  background: var(--accent-dim);
}

/* Row hover */
.data-table tbody tr {
  transition: background 0.15s ease;
}

.data-table tbody tr:hover {
  background: var(--border);
}

/* Last row: no bottom border (container handles it) */
.data-table tbody tr:last-child td {
  border-bottom: none;
}

/* Code inside cells */
.data-table code {
  font-family: var(--font-mono);
  font-size: 11px;
  background: var(--accent-dim);
  color: var(--accent);
  padding: 1px 5px;
  border-radius: 3px;
}

/* Secondary detail text */
.data-table small {
  display: block;
  color: var(--text-dim);
  font-size: 11px;
  margin-top: 2px;
}
```

#### Status Indicators

Styled spans for match/gap/warning states. Never use emoji.

```css
.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 6px;
  white-space: nowrap;
}

.status--match {
  background: var(--green-dim, rgba(5, 150, 105, 0.1));
  color: var(--green, #059669);
}

.status--gap {
  background: var(--red-dim, rgba(239, 68, 68, 0.1));
  color: var(--red, #ef4444);
}

.status--warn {
  background: var(--orange-dim, rgba(217, 119, 6, 0.1));
  color: var(--orange, #d97706);
}

.status--info {
  background: var(--accent-dim);
  color: var(--accent);
}

/* Dot variant (compact, no text) */
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.status-dot--match { background: var(--green, #059669); }
.status-dot--gap { background: var(--red, #ef4444); }
.status-dot--warn { background: var(--orange, #d97706); }
```

Usage in table cells:
```html
<td><span class="status status--match">Match</span></td>
<td><span class="status status--gap">Gap</span></td>
<td><span class="status status--warn">Partial</span></td>
```

#### Table Summary Row

For totals, counts, or aggregate status at the bottom:

```css
.data-table tfoot td {
  background: var(--surface-elevated, var(--surface2, var(--surface)));
  font-weight: 600;
  font-size: 12px;
  border-top: 2px solid var(--border-bright);
  border-bottom: none;
  padding: 12px 16px;
}
```

#### Sticky First Column (for very wide tables)

```css
.data-table th:first-child,
.data-table td:first-child {
  position: sticky;
  left: 0;
  z-index: 1;
  background: var(--surface);
}

.data-table tbody tr:nth-child(even) td:first-child {
  background: color-mix(in srgb, var(--surface) 95%, var(--accent) 5%);
}
```

## Connectors

### CSS Arrow (vertical, between stacked sections)
```css
.flow-arrow {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: var(--text-dim);
  font-family: var(--font-mono);
  font-size: 12px;
  padding: 6px 0;
}

/* Down arrow via SVG icon */
.flow-arrow svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: var(--border-bright);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
```

Down arrow SVG (reuse inline):
```html
<svg viewBox="0 0 20 20"><path d="M10 4 L10 16 M6 12 L10 16 L14 12"/></svg>
```

### CSS Arrow (horizontal, between inline steps)
Use `::after` or a literal arrow character:
```css
.h-arrow::after {
  content: '→';
  color: var(--border-bright);
  font-size: 18px;
  padding: 0 4px;
}
```

### SVG Curved Connector (between arbitrary nodes)
For connections that aren't simple vertical/horizontal, use an absolutely positioned SVG overlay:
```html
<svg class="connectors" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
  <path d="M 150,100 C 150,200 350,100 350,200" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <!-- Arrowhead -->
  <polygon points="348,195 352,205 356,195" fill="var(--accent)"/>
</svg>
```

Position the parent container as `position: relative` to scope the SVG overlay.

## Animations

### Staggered Fade-In on Load

Define the keyframe once, then stagger via a `--i` CSS variable set per element. This approach works regardless of DOM nesting or interleaved non-animated elements (unlike `nth-child` which breaks when siblings aren't all the same type).

```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.ve-card {
  animation: fadeUp 0.4s ease-out both;
  animation-delay: calc(var(--i, 0) * 0.05s);
}
```

Set `--i` per element in the HTML to control stagger order:

```html
<div class="ve-card" style="--i: 0">First</div>
<div class="connector">...</div>
<div class="ve-card" style="--i: 1">Second</div>
<div class="connector">...</div>
<div class="ve-card" style="--i: 2">Third</div>
```

### Hover Lift
```css
.ve-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.ve-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

### Scale-Fade (for KPI cards, badges, status indicators)

```css
@keyframes fadeScale {
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
}

.kpi-card {
  animation: fadeScale 0.35s ease-out both;
  animation-delay: calc(var(--i, 0) * 0.06s);
}
```

### SVG Draw-In (for connectors, progress rings, path elements)

```css
@keyframes drawIn {
  from { stroke-dashoffset: var(--path-length); }
  to { stroke-dashoffset: 0; }
}

/* Set --path-length to the path's getTotalLength() value */
.connector path {
  stroke-dasharray: var(--path-length);
  animation: drawIn 0.8s ease-in-out both;
  animation-delay: calc(var(--i, 0) * 0.1s);
}
```

### CSS Counter (for hero numbers without JS)

Uses `@property` to animate a custom property as an integer, then display it via `counter()`. No JS required. Falls back to showing the final value immediately in browsers without `@property` support.

```css
@property --count {
  syntax: '<integer>';
  initial-value: 0;
  inherits: false;
}

@keyframes countUp {
  to { --count: var(--target); }
}

.kpi-card__value--animated {
  --target: 247;
  counter-reset: val var(--count);
  animation: countUp 1.2s ease-out forwards;
}

.kpi-card__value--animated::after {
  content: counter(val);
}
```

### Choreography

Don't use the same animation for everything. Mix types by element role, with easing stagger (fast-then-slow, not linear):

- **Cards**: `fadeUp` — the default entrance, reliable and subtle
- **KPI / badges**: `fadeScale` — scale draws the eye to important numbers
- **SVG connectors**: `drawIn` — reveals flow direction, pairs with card stagger
- **Hero numbers**: `countUp` — counting motion signals "this number matters"
- **Stagger timing**: `calc(var(--i) * 0.06s)` with lower `--i` values on important elements so they appear first

### Respect Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Sparklines and Simple Charts (Pure SVG)

For simple inline visualizations without a library:

```html
<!-- Sparkline -->
<svg viewBox="0 0 100 30" style="width:100px;height:30px;">
  <polyline points="0,25 15,20 30,22 45,10 60,15 75,5 90,12 100,8"
    fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round"/>
</svg>

<!-- Progress bar -->
<div style="height:6px;background:var(--border);border-radius:3px;overflow:hidden;">
  <div style="height:100%;width:72%;background:var(--accent);border-radius:3px;"></div>
</div>
```

## Responsive Breakpoint

Include a single breakpoint for narrow viewports:

```css
@media (max-width: 768px) {
  .arch-grid { grid-template-columns: 1fr; }
  .pipeline { flex-wrap: wrap; gap: 8px; }
  .pipeline__arrow { display: none; }
  body { padding: 16px; }
}
```

## Badges and Tags

Small inline labels for categorizing elements:

```css
.tag {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--node-a-dim);
  color: var(--node-a);
}
```

## Lists Inside Nodes

For tool listings, feature lists, table columns:

```css
.ve-list {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  line-height: 1.8;
}

.ve-list li {
  padding-left: 14px;
  position: relative;
}

.ve-list li::before {
  content: '›';
  color: var(--text-dim);
  font-weight: 600;
  position: absolute;
  left: 0;
}

.ve-list code {
  font-family: var(--font-mono);
  font-size: 11px;
  background: var(--accent-dim);
  color: var(--accent);
  padding: 1px 5px;
  border-radius: 3px;
}
```

## KPI / Metric Cards

Large hero number with trend indicator and label. For dashboards, review summaries, and impact sections.

```css
.kpi-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.kpi-card {
  background: var(--surface-elevated);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.kpi-card__value {
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -1px;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.kpi-card__label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--text-dim);
  margin-top: 6px;
}

.kpi-card__trend {
  font-family: var(--font-mono);
  font-size: 12px;
  margin-top: 4px;
}

.kpi-card__trend--up { color: var(--node-b, #059669); }
.kpi-card__trend--down { color: var(--red, #ef4444); }
```

```html
<div class="kpi-row">
  <div class="kpi-card">
    <div class="kpi-card__value">247</div>
    <div class="kpi-card__label">Lines Added</div>
    <div class="kpi-card__trend kpi-card__trend--up">+34%</div>
  </div>
  <!-- ... more cards -->
</div>
```

## Before / After Panels

Two-column comparison with diff-colored headers. For review pages, migration docs, and feature comparisons.

```css
.diff-panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
}

.diff-panels > * { min-width: 0; overflow-wrap: break-word; }

.diff-panel__header {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 10px 16px;
}

.diff-panel__header--before {
  background: var(--red-dim, rgba(239, 68, 68, 0.08));
  color: var(--red, #ef4444);
  border-bottom: 2px solid var(--red, #ef4444);
}

.diff-panel__header--after {
  background: var(--green-dim, rgba(5, 150, 105, 0.08));
  color: var(--green, #059669);
  border-bottom: 2px solid var(--green, #059669);
}

.diff-panel__body {
  padding: 16px;
  background: var(--surface);
  font-size: 13px;
  line-height: 1.6;
}

/* Highlight changed items within a panel */
.diff-changed {
  background: var(--accent-dim);
  border-radius: 3px;
  padding: 0 3px;
}

@media (max-width: 768px) {
  .diff-panels { grid-template-columns: 1fr; }
}
```

```html
<div class="diff-panels">
  <div class="diff-panel__header diff-panel__header--before">Before</div>
  <div class="diff-panel__header diff-panel__header--after">After</div>
  <div class="diff-panel__body">Previous implementation...</div>
  <div class="diff-panel__body">New implementation...</div>
</div>
```

## Collapsible Sections

Native `<details>/<summary>` with styled disclosure. Zero JS, accessible. For lower-priority content: file maps, decision logs, reference sections.

```css
details.collapsible {
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
}

details.collapsible summary {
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

details.collapsible summary:hover {
  background: var(--surface-elevated, var(--surface));
}

details.collapsible summary::-webkit-details-marker { display: none; }

/* Chevron indicator */
details.collapsible summary::before {
  content: '▸';
  font-size: 11px;
  color: var(--text-dim);
  transition: transform 0.15s ease;
}

details.collapsible[open] summary::before {
  transform: rotate(90deg);
}

details.collapsible .collapsible__body {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  line-height: 1.6;
}
```

```html
<details class="collapsible">
  <summary>File Map (14 files changed)</summary>
  <div class="collapsible__body">
    <!-- content here -->
  </div>
</details>
```

## Generated Images

For AI-generated illustrations embedded as base64 data URIs via available image generation tools (e.g., MCP servers or built-in capabilities). Use sparingly — hero banners, conceptual illustrations, educational diagrams, decorative accents.

### Hero Banner

Full-width image cropped to a fixed height with a gradient fade into the page background. Place at the top of the page before the title, or between the title and the first content section.

```css
.hero-img-wrap {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 24px;
}

.hero-img-wrap img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  display: block;
}

/* Gradient fade into page background */
.hero-img-wrap::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: linear-gradient(to top, var(--bg), transparent);
  pointer-events: none;
}
```

```html
<div class="hero-img-wrap">
  <img src="data:image/png;base64,..." alt="Descriptive alt text">
</div>
```

Generate with `--aspect-ratio 16:9` for hero banners.

### Inline Illustration

Centered image with border, shadow, and optional caption. Use within content sections for conceptual or educational illustrations.

```css
.illus {
  text-align: center;
  margin: 24px 0;
}

.illus img {
  max-width: 480px;
  width: 100%;
  border-radius: 10px;
  border: 1px solid var(--border);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.illus figcaption {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 8px;
}
```

```html
<figure class="illus">
  <img src="data:image/png;base64,..." alt="Descriptive alt text">
  <figcaption>How the message queue routes events between services</figcaption>
</figure>
```

Generate with `--aspect-ratio 1:1` or `--aspect-ratio 4:3` for inline illustrations.

### Side Accent

Small image floated beside a section. Use when the illustration supports but doesn't dominate the content.

```css
.accent-img {
  float: right;
  max-width: 200px;
  margin: 0 0 16px 24px;
  border-radius: 10px;
  border: 1px solid var(--border);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

@media (max-width: 768px) {
  .accent-img {
    float: none;
    max-width: 100%;
    margin: 0 0 16px 0;
  }
}
```

```html
<img class="accent-img" src="data:image/png;base64,..." alt="Descriptive alt text">
```

## Prose Page Elements

Patterns for reading-first content. Use as **accent elements** within visual pages — lead paragraphs, pull quotes, and callouts add breathing room to diagram-heavy layouts. They are not a separate mode.

### Body Text Settings

```css
.prose {
  font-family: var(--font-body);
  font-size: 18px;
  line-height: 1.7;
  max-width: 65ch;
  color: var(--text);
}
```

### Lead Paragraph

First paragraph of a section, larger and bolder to draw the reader in:

```css
.lead {
  font-size: 1.25em;
  line-height: 1.5;
  color: var(--text);
  font-weight: 400;
  margin-bottom: 1.5em;
}

/* Drop cap variant */
.lead--drop-cap::first-letter {
  float: left;
  font-size: 3.5em;
  line-height: 0.8;
  font-weight: 700;
  margin-right: 0.1em;
  color: var(--accent);
}
```

### Pull Quotes

Prominent callout for key statements. Use sparingly — one per major section at most:

```css
/* Border-left variant */
.pull-quote {
  border-left: 3px solid var(--accent);
  padding: 16px 24px;
  margin: 2em 0;
  font-size: 1.15em;
  font-style: italic;
  color: var(--text-dim);
}

/* Centered variant with quotation mark */
.pull-quote--centered {
  border-left: none;
  text-align: center;
  max-width: 50ch;
  margin: 2em auto;
  position: relative;
  padding-top: 24px;
}

.pull-quote--centered::before {
  content: '"';
  font-size: 4em;
  line-height: 1;
  color: var(--accent-dim);
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
}
```

### Section Dividers

```css
/* Simple horizontal rule */
.divider {
  border: none;
  border-top: 1px solid var(--border);
  margin: 3em 0;
}

/* Ornamental divider */
.divider--ornament {
  border: none;
  text-align: center;
  margin: 3em 0;
}

.divider--ornament::before {
  content: '· · ·';
  color: var(--text-dim);
  letter-spacing: 0.5em;
  font-size: 1.2em;
}
```

### Article Hero

Centered header pattern for editorial-style pages:

```css
.article-hero {
  text-align: center;
  max-width: 55ch;
  margin: 0 auto 3em auto;
  padding-top: 3em;
}

.article-hero h1 {
  font-size: 2.5em;
  line-height: 1.15;
  margin-bottom: 0.5em;
}

.article-hero .subtitle {
  font-size: 1.2em;
  color: var(--text-dim);
  line-height: 1.5;
}
```

### Author Byline

```css
.byline {
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--text-dim);
  margin-top: 1em;
}
```

### Callout Boxes

Accent blocks for warnings, tips, and notes within prose:

```css
.callout {
  border-left: 3px solid var(--callout-border, var(--accent));
  background: var(--callout-bg, var(--accent-dim));
  border-radius: 0 8px 8px 0;
  padding: 16px 20px;
  margin: 1.5em 0;
}

.callout--warning {
  --callout-border: var(--node-c);
  --callout-bg: color-mix(in srgb, var(--node-c) 10%, transparent);
}

.callout--danger {
  --callout-border: #ef4444;
  --callout-bg: color-mix(in srgb, #ef4444 10%, transparent);
}

.callout--success {
  --callout-border: var(--node-b);
  --callout-bg: color-mix(in srgb, var(--node-b) 10%, transparent);
}

.callout__title {
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--callout-border);
}

/* Lists inside callouts need padding fix */
.callout ul, .callout ol {
  padding-left: 1.5em;
  margin: 8px 0 0 0;
}
```

### Theme Toggle

Use `data-theme` attribute for user-controllable light/dark modes:

```css
:root, [data-theme="light"] {
  --bg: #fafaf9;
  --surface: #ffffff;
  --text: #1c1917;
  --text-dim: #78716c;
  --border: #e7e5e4;
  --accent: #0d9488;
}

[data-theme="dark"] {
  --bg: #0c0a09;
  --surface: #1c1917;
  --text: #fafaf9;
  --text-dim: #a8a29e;
  --border: #292524;
  --accent: #14b8a6;
}
```

```javascript
// Random initial theme
const themes = ['light', 'dark'];
document.documentElement.setAttribute('data-theme', themes[Math.floor(Math.random() * 2)]);

// Toggle function
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  document.documentElement.setAttribute('data-theme', current === 'light' ? 'dark' : 'light');
}
```

### Prose Anti-Patterns

Avoid these in reading-first content:
- Body text smaller than 16px
- Line-height below 1.5
- Measure wider than 75ch (text spanning full viewport)
- Pull quotes every other paragraph
- Drop caps on every section
- Busy background patterns behind text
