---
name: visual-explainer
description: "Agent skill that generates beautiful, self-contained HTML pages for visualizing C# / .NET architecture, library internals, dependency graphs, namespace hierarchies, and project structure. Use this skill when asked to create visual HTML diagrams, architecture reports, diff reviews, NuGet dependency audits, or when complex .NET information needs to be presented as styled interactive HTML pages."
license: MIT
compatibility: Designed for C# / .NET codebases. Requires Node.js 18+ for the validation script.
---

# Visual Explainer — C# / .NET Edition

Generate self-contained HTML files for technical diagrams, visualizations, and data tables — optimized for C# applications, .NET libraries, and the broader .NET ecosystem. Always open the result in the browser. Never fall back to ASCII art when this skill is loaded.

**Proactive table rendering.** When you're about to present tabular data as an ASCII box-drawing table in the terminal (comparisons, audits, feature matrices, status reports, any structured rows/columns), generate an HTML page instead. The threshold: if the table has 4+ rows or 3+ columns, it belongs in the browser. Don't wait for the user to ask — render it as HTML automatically and tell them the file path. You can still include a brief text summary in the chat, but the table itself should be the HTML page.

## C# / .NET Domain Knowledge

This skill is optimized for visualizing C# and .NET codebases. When analyzing or diagramming .NET projects, apply this domain knowledge:

### Common Architecture Patterns to Recognize

| Pattern | What to diagram | Approach |
|---|---|---|
| Clean Architecture / Onion | Concentric layers (Domain → Application → Infrastructure → Presentation) | CSS Grid cards with colored rings or nested borders |
| CQRS + MediatR | Command/Query separation, handler pipeline, behaviors | Mermaid flowchart with parallel branches |
| Repository + Unit of Work | DbContext, repositories, service layer | Mermaid class diagram or ER diagram |
| Middleware pipeline | ASP.NET Core request pipeline, middleware chain | Horizontal CSS pipeline (step boxes + arrows) |
| Dependency Injection | Service registration, lifetime scopes (Singleton/Scoped/Transient) | Data table with lifetime badges |
| Options pattern | `IOptions<T>`, configuration binding, validation | Data table mapping config sections to classes |
| Background services | `IHostedService`, `BackgroundService`, channels, queues | Mermaid sequence diagram or flowchart |
| Minimal APIs / Controllers | Route mapping, endpoint groups, filters | Data table or flowchart |
| Vertical Slice Architecture | Feature folders, each slice self-contained (handler + model + validator) | Mermaid flowchart showing request → slice → response |
| API Versioning | URL/header/query-string versioned endpoints | Data table: version → endpoints → deprecation status |
| Health checks | `/health`, `/ready`, dependency checks | Data table with check name, status badge, dependency |
| Rate limiting | ASP.NET Core rate limiting middleware, policies | Mermaid flowchart or data table with policy definitions |

### .NET-Specific Diagram Types

**Project dependency graph.** Visualize `.csproj` → `.csproj` references and NuGet package dependencies. Use Mermaid `graph TD` with `subgraph` blocks for solution folders. Color-code: project references in one accent, NuGet packages in another, test projects dimmed.

**Namespace hierarchy.** Show the namespace tree of an assembly. Use Mermaid `mindmap` rooted at the assembly name, branching into top-level namespaces and their children. Leaf nodes can show class counts.

**Class/interface relationships.** Inheritance chains, interface implementations, decorator stacks. Use Mermaid `classDiagram` for simple cases. For complex hierarchies with many members, use CSS Grid cards grouped by namespace with interface badges.

**Entity Framework model.** DbContext, entity classes, relationships (1:1, 1:N, N:N), owned types, value objects. Use Mermaid `erDiagram` with navigation properties as relationship labels.

**NuGet dependency audit.** Package name, installed version, latest version, vulnerability status. Use the data table template with status badges (✓ up-to-date, ⚠ outdated, ✗ vulnerable).

**ASP.NET middleware pipeline.** Ordered chain of middleware components from request entry to response exit. Use the CSS horizontal pipeline pattern with step boxes. Color-code by concern: auth (purple), logging (blue), error handling (red), business logic (green).

**Configuration binding map.** Show which `appsettings.json` sections bind to which `IOptions<T>` classes and where they're registered. Use a two-column data table: JSON path → C# type.

### Service-Specific Diagram Types

**Request lifecycle.** Full HTTP request flow from Kestrel to response. Use Mermaid `sequenceDiagram` with participants: Client, Kestrel, Middleware, Router, Auth, Handler, Database. Show the happy path and one error path. Color-code middleware participants by concern.

**Endpoint route table.** All registered endpoints with HTTP method, path, handler reference, auth policy, and rate-limiting policy. Use the data table template with HTTP method badges (colored: GET=green, POST=accent, PUT=orange, DELETE=red). Group by controller/feature area.

**Middleware pipeline.** Ordered chain from `UseExceptionHandler()` to `MapControllers()`. Use the CSS horizontal pipeline pattern. Each step shows: order position, extension method name (e.g., `UseAuthentication()`), and the concern category. Critical ordering constraints (auth before authz, CORS before routing) should be called out with callout boxes.

**DI service registration map.** Which services are registered with which lifetime (Singleton/Scoped/Transient) and their implementation type. Use a data table with lifetime badges color-coded: Singleton=domain-1, Scoped=domain-2, Transient=domain-3.

**Configuration binding map.** Which `appsettings.json` sections bind to which `IOptions<T>` / `IOptionsSnapshot<T>` / `IOptionsMonitor<T>` classes. Use a two-column data table: JSON path → C# type, with a third column for environment variable overrides (`ASPNETCORE_*`, custom env vars).

**Health check dashboard.** Health check name, status (Healthy/Degraded/Unhealthy), dependencies checked, timeout. Use the data table template with status badges.

### C# Code in Diagrams

- **Monaco Editor default language**: Always use `data-language="csharp"` for code samples unless the code is explicitly another language (JSON, XML, YAML, SQL).
- **File extensions to expect**: `.cs`, `.csproj`, `.sln`, `.props`, `.targets`, `appsettings.json`, `Program.cs`, `Startup.cs`.
- **Namespace display**: Show fully qualified names in diagram nodes only when disambiguation is needed. Prefer short class names with namespace as a subtitle or badge.
- **Generic types**: Display `IRepository<Order>` not `IRepository<T>` when the concrete usage is known. In Monaco code samples, keep the generic form.
- **Access modifiers**: In class diagrams, use `+` public, `-` private, `#` protected, `~` internal as prefix markers on member lists.
- **NuGet packages**: When referencing packages, show the package name in `<code>` tags styled with the accent color. Link to nuget.org when useful.
- **Project files**: Reference `.csproj` files with VS Code links pointing to the project file, not the directory.
- **HTTP method badges**: In endpoint tables, show HTTP methods as colored inline badges: GET (green), POST (accent), PUT (orange), DELETE (red). Use `.http-method` class pattern from `./assets/service-report.html`.
- **Middleware ordering**: When showing middleware pipeline, always reflect the actual registration order from `Program.cs`. Incorrect ordering (e.g., auth after routing) is a critical visualization error.
- **Configuration paths**: Show `appsettings.json` paths in `<code>` with colon separators (e.g., `Logging:LogLevel:Default`). Show environment variable overrides with double-underscore format (e.g., `Logging__LogLevel__Default`).

## Workflow

### 0. Research (before you diagram)

Before generating any visualization, **research the .NET APIs and patterns** involved using the Microsoft Learn MCP tools. This ensures diagrams are accurate, use correct type names, and reflect current best practices.

**When to research:**
- Diagramming a library or framework you haven't fully read yet — search for its architecture overview on MS Learn
- Showing API surface (classes, interfaces, extension methods) — verify actual type names and namespaces
- Documenting configuration / options patterns — fetch the official configuration docs to get correct property names
- Comparing alternatives — search MS Learn for the recommended approach before listing trade-offs
- Explaining middleware, DI lifetimes, hosting models — fetch the authoritative docs rather than relying on memory

**How to research (MCP tools):**

1. **`microsoft_docs_search`** — Start here. Search for the .NET API, pattern, or concept. Returns up to 10 relevant content chunks with article titles and URLs. Use specific queries: `"IHttpClientFactory dependency injection"` beats `"http client"`.

2. **`microsoft_code_sample_search`** — Search for official code examples. Pass `language: "csharp"` to filter results. Use when you need realistic usage patterns for Monaco Editor code samples in your diagrams.

3. **`microsoft_docs_fetch`** — Follow up on high-value pages found by search. Fetches the complete page as markdown. Use when search results are truncated or when you need full step-by-step procedures, configuration tables, or API reference details.

**Research workflow:**
```
Search MS Learn for the topic
  → Identify 1-2 authoritative pages
  → Fetch full content of the best page
  → Extract: correct type names, namespaces, patterns, configuration keys
  → Use these in your diagram nodes, code samples, and descriptions
```

**What to extract for diagrams:**
- **Correct fully-qualified type names** (e.g., `Microsoft.Extensions.DependencyInjection.IServiceCollection` not a guess)
- **Extension method signatures** for DI registration code samples
- **Configuration section paths** (e.g., `"Logging:LogLevel:Default"`)
- **Recommended patterns** and anti-patterns noted in the docs
- **Version-specific behavior** — note which .NET version introduced an API if relevant

Do NOT skip research and generate diagrams from memory alone. A beautiful diagram with wrong type names or outdated patterns is worse than an ugly accurate one.

### 1. Think (5 seconds, not 5 minutes)

Before writing HTML, commit to a direction. Don't default to "dark theme with blue accents" every time.

**Who is looking?** A developer understanding a system? A PM seeing the big picture? A team reviewing a proposal? This shapes information density and visual complexity.

**What type of diagram?** Architecture, flowchart, sequence, data flow, schema/ER, state machine, mind map, data table, timeline, or dashboard. Each has distinct layout needs and rendering approaches (see Diagram Types below).

**Service or library?** If the codebase is a service (has HTTP endpoints, middleware pipeline, `Program.cs` with `WebApplication.CreateBuilder` or `Host.CreateBuilder`), use the service-report flow. If it's a library (exposes a public API surface, is consumed as a NuGet package, has no host builder), use the library-report flow. Mixed projects (e.g., a library that also ships a host) — pick the dominant concern or generate both reports.

**Visual is always default.** Even essays, blog posts, and articles get visual treatment — extract structure into cards, diagrams, grids, tables.

Prose patterns (lead paragraphs, pull quotes, callout boxes) are **accent elements** within visual pages, not a separate mode. Use them to highlight key points or provide breathing room, but the page structure remains visual.

For prose accents, see "Prose Page Elements" in `./references/css-patterns.md`. For everything else, use the standard freeform approach with aesthetic directions below.

**What aesthetic?** Pick one and commit. The constrained aesthetics (Blueprint, Editorial, Paper/ink) are safer — they have specific requirements that prevent generic output. The flexible ones (IDE-inspired) require more discipline.

**Constrained aesthetics (prefer these):**
- Blueprint (technical drawing feel, subtle grid background, deep slate/blue palette, monospace labels, precise borders)
- Editorial (serif headlines like Instrument Serif or Crimson Pro, generous whitespace, muted earth tones or deep navy + gold)
- Paper/ink (warm cream `#faf7f5` background, terracotta/sage accents, informal feel)
- Monochrome terminal (green/amber on near-black, monospace everything, CRT glow optional)

**Flexible aesthetics (use with caution):**
- IDE-inspired (borrow a real, named color scheme: Dracula, Nord, Catppuccin Mocha/Latte, Solarized Dark/Light, Gruvbox, One Dark, Rosé Pine) — commit to the actual palette, don't approximate
- Data-dense (small type, tight spacing, maximum information, muted colors)

**Explicitly forbidden:**
- Neon dashboard (cyan + magenta + purple on dark) — always produces AI slop
- Gradient mesh (pink/purple/cyan blobs) — too generic
- Any combination of Inter font + violet/indigo accents + gradient text

Vary the choice each time. If the last diagram was dark and technical, make the next one light and editorial. The swap test: if you replaced your styling with a generic dark theme and nobody would notice the difference, you haven't designed anything.

### 2. Structure

**Read the reference template** before generating. Don't memorize it — read it each time to absorb the patterns.
- For **library reports** (.NET library analysis, NuGet package walkthroughs): read `./assets/library-report.html` — template with sidebar TOC, Monaco Editor code viewer, and VS Code file links. Sections: overview, architecture, components, code-sample, design-principles, alternatives, file-inventory.
- For **service reports** (ASP.NET Core APIs, gRPC services, background workers): read `./assets/service-report.html` — template with sidebar TOC, Monaco Editor, VS Code file links, Mermaid request-flow diagram, middleware pipeline, endpoint table. Sections: overview, request-flow, endpoints, middleware, code-sample, configuration, file-inventory.
- For text-heavy architecture overviews (card content matters more than topology): read `./assets/architecture.html`
- For flowcharts, sequence diagrams, ER, state machines, mind maps: read `./assets/mermaid-flowchart.html`
- For data tables, comparisons, audits, feature matrices: read `./assets/data-table.html`
- For slide deck presentations (when `--slides` flag is present or `/generate-slides` is invoked): read `./assets/slide-deck.html` and `./references/slide-patterns.md`
- For prose-heavy publishable pages (READMEs, articles, blog posts, essays): read the "Prose Page Elements" section in `./references/css-patterns.md` and "Typography by Content Voice" in `./references/libraries.md`

**For the base page shell and component classes**, read `./references/base-structure.md`. Every diagram — regardless of type — follows this canonical structure: CSS reset, CSS variable contract, `.ve-animate` animation class, 36px h1 typography, and `ve-*` namespaced component classes. Read it before generating any HTML.

**For curated color palettes**, read `./references/palette-registry.md`. Pick one of the 6 pre-designed palettes instead of inventing colors from scratch. Each palette provides the full CSS variable contract for both light and dark themes.

**For CSS/layout patterns and SVG connectors**, read `./references/css-patterns.md`.

**Navigation: always use sidebar TOC.** For any page with 4+ sections, use the sticky sidebar TOC pattern from `./references/responsive-nav.md` — `<nav class="toc">` as the first child of `.wrap`, with scroll-spy active highlighting. On mobile (<1000px) it collapses to a horizontal sticky bar. **Never** use top nav bars, inline section links, or alternative nav class names like `section-nav` or `ve-nav`.

**Choosing a rendering approach:**

| Diagram type | Approach | Why |
|---|---|---|
| Architecture (text-heavy) | CSS Grid cards + flow arrows | Rich card content (descriptions, code, tool lists) needs CSS control |
| Architecture (topology-focused) | **Mermaid** | Visible connections between components need automatic edge routing |
| Flowchart / pipeline | **Mermaid** | Automatic node positioning and edge routing |
| Sequence diagram | **Mermaid** | Lifelines, messages, and activation boxes need automatic layout |
| Data flow | **Mermaid** with edge labels | Connections and data descriptions need automatic edge routing |
| ER / schema diagram | **Mermaid** | Relationship lines between many entities need auto-routing |
| State machine | **Mermaid** | State transitions with labeled edges need automatic layout |
| Mind map | **Mermaid** | Hierarchical branching needs automatic positioning |
| Data table | HTML `<table>` | Semantic markup, accessibility, copy-paste behavior |
| Timeline | CSS (central line + cards) | Simple linear layout doesn't need a layout engine |
| Dashboard | CSS Grid + Chart.js | Card grid with embedded charts |

**Mermaid theming:** Always use `theme: 'base'` with custom `themeVariables` so colors match your page palette. Use `layout: 'elk'` for complex graphs (requires the `@mermaid-js/layout-elk` package — see `./references/libraries.md` for the CDN import). Override Mermaid's SVG classes with CSS for pixel-perfect control. See `./references/libraries.md` for full theming guide.

**Mermaid zoom controls:** Always add zoom controls (+/−/reset/focus buttons) and a `.mermaid-inner` wrapper to every `.mermaid-wrap` container. Complex diagrams render at small sizes and need zoom to be readable. Include Ctrl/Cmd+scroll zoom on the container. The **focus button** (⛶) opens a fullscreen overlay with the SVG diagram at maximum size — essential for complex .NET dependency graphs and architecture diagrams. See the zoom controls + focus overlay pattern in `./references/css-patterns.md` and the reference template at `./assets/mermaid-flowchart.html`.

**Mermaid CSS class collision constraint:** Never define `.node` as a page-level CSS class. Mermaid.js uses `.node` internally on SVG `<g>` elements with `transform: translate(x, y)` for positioning. Page-level `.node` styles (hover transforms, box-shadows) leak into diagrams and break layout. Use the namespaced `.ve-card` class for card components instead. The only safe way to style Mermaid's `.node` is scoped under `.mermaid` (e.g., `.mermaid .node rect`).

**AI-generated illustrations (optional).** If image generation tools are available (e.g., via MCP servers or built-in capabilities), optionally generate illustrations and embed as base64 data URIs.

See `./references/css-patterns.md` for image container styles (hero banners, inline illustrations, captions).

**When to use:** Hero banners that establish the page's visual tone. Conceptual illustrations for abstract systems that Mermaid can't express (physical infrastructure, user journeys, mental models). Educational diagrams that benefit from artistic or photorealistic rendering. Decorative accents that reinforce the aesthetic.

**When to skip:** Anything Mermaid or CSS handles well. Generic decoration that doesn't convey meaning. Data-heavy pages where images would distract. Always degrade gracefully — if image generation isn't available, skip images without erroring. The page should stand on its own with CSS and typography alone.

**Prompt craft:** Match the image to the page's palette and aesthetic direction. Specify the style (3D render, technical illustration, watercolor, isometric, flat vector, etc.) and mention dominant colors from your CSS variables. Use landscape aspect ratios for hero banners, square for inline illustrations. Keep prompts specific — "isometric illustration of a message queue with cyan nodes on dark navy background" beats "a diagram of a queue."

### 3. Style

Apply these principles to every diagram:

**Typography is the diagram.** Pick a distinctive font pairing from Google Fonts. A display/heading font with character, plus a mono font for technical labels. Never use Inter, Roboto, Arial, or system-ui as the primary font. Load via `<link>` in `<head>`. Include a system font fallback in the `font-family` stack for offline resilience.

**Color tells a story.** Use CSS custom properties for the full palette. Define at minimum: `--bg`, `--surface`, `--border`, `--text`, `--text-dim`, and 3-5 accent colors. Each accent should have a full and a dim variant (for backgrounds). Name variables semantically when possible (`--pipeline-step` not `--blue-3`). Support both themes. Put your primary aesthetic in `:root` and the alternate in the media query:

```css
/* Light-first (editorial, paper/ink, blueprint): */
:root { /* light values */ }
@media (prefers-color-scheme: dark) { :root { /* dark values */ } }

/* Dark-first (neon, IDE-inspired, terminal): */
:root { /* dark values */ }
@media (prefers-color-scheme: light) { :root { /* light values */ } }
```

**Surfaces whisper, they don't shout.** Build depth through subtle lightness shifts (2-4% between levels), not dramatic color changes. Borders should be low-opacity rgba (`rgba(255,255,255,0.08)` in dark mode, `rgba(0,0,0,0.08)` in light) — visible when you look, invisible when you don't.

**Backgrounds create atmosphere.** Don't use flat solid colors for the page background. Subtle gradients, faint grid patterns via CSS, or gentle radial glows behind focal areas. The background should feel like a space, not a void.

**Visual weight signals importance.** Not every section deserves equal visual treatment. Executive summaries and key metrics should dominate the viewport on load (larger type, more padding, subtle accent-tinted background zone). Reference sections (file maps, dependency lists, decision logs) should be compact and stay out of the way. Use `<details>/<summary>` for sections that are useful but not primary — the collapsible pattern is in `./references/css-patterns.md`.

**Surface depth creates hierarchy.** Vary card depth to signal what matters. Hero sections get elevated shadows and accent-tinted backgrounds (`ve-card--hero` pattern). Body content stays flat (default `.ve-card`). Code blocks and secondary content feel recessed (`ve-card--recessed`). See the depth tiers in `./references/css-patterns.md`. Don't make everything elevated — when everything pops, nothing does.

**Animation earns its place.** Staggered fade-ins on page load are almost always worth it — they guide the eye through the diagram's hierarchy. Mix animation types by role: `fadeUp` for cards, `fadeScale` for KPIs and badges, `drawIn` for SVG connectors, `countUp` for hero numbers. Hover transitions on interactive-feeling elements make the diagram feel alive. Always respect `prefers-reduced-motion`. CSS transitions and keyframes handle most cases. For orchestrated multi-element sequences, anime.js via CDN is available (see `./references/libraries.md`).

### 4. Deliver

**Output location:** Write to `./diagrams/`. Use a descriptive filename based on content: `modem-architecture.html`, `pipeline-flow.html`, `schema-overview.html`.

**Open in browser:**
- macOS: `open ./diagrams/filename.html`
- Linux: `xdg-open ./diagrams/filename.html`
- Windows: `start ./diagrams/filename.html`

**Tell the user** the file path so they can re-open or share it.

## Diagram Types

### Architecture / System Diagrams
Two approaches depending on what matters more:

**Text-heavy overviews** (card content matters more than connections): CSS Grid with explicit row/column placement. Sections as rounded cards with colored borders and monospace labels. Vertical flow arrows between sections. Nested grids for subsystems. The reference template at `./assets/architecture.html` demonstrates this pattern. Use when cards need descriptions, code references, tool lists, or other rich content that Mermaid nodes can't hold.

**Topology-focused diagrams** (connections matter more than card content): **Use Mermaid.** A `graph TD` or `graph LR` with custom `themeVariables` produces proper diagrams with automatic edge routing. Use when the point is showing how components connect rather than describing what each component does in detail.

### Flowcharts / Pipelines
**Use Mermaid.** Automatic node positioning and edge routing produces proper diagrams with connecting lines, decision diamonds, and parallel branches — dramatically better than CSS flexbox with arrow characters. Use `graph TD` for top-down or `graph LR` for left-right. Color-code node types with Mermaid's `classDef` or rely on `themeVariables` for automatic styling.

### Sequence Diagrams
**Use Mermaid.** Lifelines, messages, activation boxes, notes, and loops all need automatic layout. Use Mermaid's `sequenceDiagram` syntax. Style actors and messages via CSS overrides on `.actor`, `.messageText`, `.activation` classes.

### Data Flow Diagrams
**Use Mermaid.** Data flow diagrams emphasize connections over boxes — exactly what Mermaid excels at. Use `graph LR` or `graph TD` with edge labels for data descriptions. Thicker, colored edges for primary flows. Source/sink nodes styled differently from transform nodes via Mermaid's `classDef`.

### Schema / ER Diagrams
**Use Mermaid.** Relationship lines between entities need automatic routing. Use Mermaid's `erDiagram` syntax with entity attributes. Style via `themeVariables` and CSS overrides on `.er.entityBox` and `.er.relationshipLine`.

### State Machines / Decision Trees
**Use Mermaid.** Use `stateDiagram-v2` for states with labeled transitions. Supports nested states, forks, joins, and notes. Decision trees can use `graph TD` with diamond decision nodes.

**`stateDiagram-v2` label caveat:** Transition labels have a strict parser — colons, parentheses, `<br/>`, HTML entities, and most special characters cause silent parse failures ("Syntax error in text"). If your labels need any of these (e.g., `cancel()`, `curate: true`, multi-line labels), use `flowchart LR` instead with rounded nodes and quoted edge labels (`|"label text"|`). Flowcharts handle all special characters and support `<br/>` for line breaks. Reserve `stateDiagram-v2` for simple single-word or plain-text labels.

### Mind Maps / Hierarchical Breakdowns
**Use Mermaid.** Use `mindmap` syntax for hierarchical branching from a root node. Mermaid handles the radial layout automatically. Style with `themeVariables` to control node colors at each depth level.

### Data Tables / Comparisons / Audits
Use a real `<table>` element — not CSS Grid pretending to be a table. Tables get accessibility, copy-paste behavior, and column alignment for free. The reference template at `./assets/data-table.html` demonstrates all patterns below.

**Use proactively.** Any time you'd render an ASCII box-drawing table in the terminal, generate an HTML table instead. This includes: NuGet dependency audits, API endpoint inventories, DI service registration tables, configuration binding maps, test result summaries, feature comparisons, requirement audits — any structured rows and columns.

Layout patterns:
- Sticky `<thead>` so headers stay visible when scrolling long tables
- Alternating row backgrounds via `tr:nth-child(even)` (subtle, 2-3% lightness shift)
- First column optionally sticky for wide tables with horizontal scroll
- Responsive wrapper with `overflow-x: auto` for tables wider than the viewport
- Column width hints via `<colgroup>` or `th` widths — let text-heavy columns breathe
- Row hover highlight for scanability

Status indicators (use styled `<span>` elements, never emoji):
- Match/pass/yes: colored dot or checkmark with green background
- Gap/fail/no: colored dot or cross with red background
- Partial/warning: amber indicator
- Neutral/info: dim text or muted badge

Cell content:
- Wrap long text naturally — don't truncate or force single-line
- Use `<code>` for technical references within cells
- Secondary detail text in `<small>` with dimmed color
- Keep numeric columns right-aligned with `tabular-nums`

### Timeline / Roadmap Views
Vertical or horizontal timeline with a central line (CSS pseudo-element). Phase markers as circles on the line. Content cards branching left/right (alternating) or all to one side. Date labels on the line. Color progression from past (muted) to future (vivid).

### Dashboard / Metrics Overview
Card grid layout. Hero numbers large and prominent. Sparklines via inline SVG `<polyline>`. Progress bars via CSS `linear-gradient` on a div. For real charts (bar, line, pie), use **Chart.js via CDN** (see `./references/libraries.md`). KPI cards with trend indicators (up/down arrows, percentage deltas).

## Slide Deck Mode

Generate magazine-quality slide deck presentations as self-contained HTML files. Use **only when explicitly requested** — `/generate-slides`, `--slides` flag on an existing prompt, or natural language like "as a slide deck." Never auto-select slide format.

**Before generating**, read `./assets/slide-deck.html` (reference template demonstrating all 10 slide types) and `./references/slide-patterns.md` (engine CSS, layouts, transitions, presets).

### Slide Types

| Type | Use for | Layout |
|------|---------|--------|
| Title | Opening slide | Centered display text + subtitle |
| Section Divider | New topic transitions | Large section number + heading |
| Content | Text + bullet points | Heading + body, optional aside |
| Split | Two-column comparisons | 50/50 or 60/40 grid |
| Diagram | Mermaid charts | Full-width diagram with caption |
| Dashboard | KPI metrics | Card grid with hero numbers |
| Table | Structured data | Scrollable table with header |
| Code | Code snippets | Mono code block with file header |
| Quote | Key insights | Large serif italic with attribution |
| Full-Bleed | Visual impact | Background image or gradient fills viewport |

### Slide Routing

When `--slides` is detected or `/generate-slides` is invoked:
1. Read `./assets/slide-deck.html` and `./references/slide-patterns.md`
2. Plan the deck (inventory → map → layout → images) per the planning workflow in slide-patterns.md
3. Pick a preset: Midnight Editorial, Warm Signal, Terminal Mono, or Swiss Clean
4. Typography is 2–3× larger than scrollable pages (80–120px display, 28–48px headings, 16–24px body)
5. Include the SlideEngine JS for keyboard/touch/wheel navigation, progress bar, and nav dots
6. Use cinematic transitions (fade + translateY + scale on entrance)
7. Vary composition across slides — don't repeat the same layout three times in a row

### Visual Richness

- **Per-slide background variation**: Shift gradient direction or glow position on each slide
- **Decorative SVG accents**: Corner marks, divider lines, quote marks — lightweight visual interest
- **Proactive imagery**: If `surf` CLI is available, generate images for title and full-bleed slides
- **Mermaid at presentation scale**: Use fontSize 18px, 2px edges, max 8 nodes per diagram
- **autoFit()**: Post-render function auto-scales Mermaid SVGs, KPI values, and long quotes

## File Path Links

When the generated HTML references local file paths (source files, configs, scripts, etc.), render them as **clickable VS Code links** using the `vscode://file/<absolute-path>` URI scheme. This lets the user click a file reference and jump straight into their editor.

- Link format: `<a href="vscode://file/{absolute_path}" class="ve-file-link">{display_name}</a>`
- With line number: `<a href="vscode://file/{absolute_path}:{line}" class="ve-file-link">{display_name}:{line}</a>`
- Resolve all paths to **absolute** using the repository root before generating the link.
- Style `.ve-file-link` with monospace font, a subtle underline, and a small icon or visual cue (e.g., a `↗` suffix or editor icon) so they look like actionable file references, not just code snippets.

```css
.ve-file-link {
  font-family: var(--font-mono), monospace;
  color: var(--accent-link, #58a6ff);
  text-decoration: underline;
  text-decoration-style: dotted;
  text-underline-offset: 2px;
  cursor: pointer;
}
.ve-file-link:hover {
  text-decoration-style: solid;
}
.ve-file-link::after {
  content: ' ↗';
  font-size: 0.75em;
  opacity: 0.6;
}
```

## Prose Accent Elements

Prose patterns (lead paragraphs, pull quotes, callout boxes) are **accent elements** within visual pages. Use them to highlight key points or provide breathing room between diagram-heavy sections. They are not a separate mode — the page structure remains visual.

**When to use:**
- **Lead paragraph**: Opening of a major section — larger text that draws the reader in
- **Pull quote**: Highlight a key insight or decision that readers might skim past
- **Callout boxes**: Warnings, tips, backward-compatibility notes — anything that needs visual separation from the flow
- **Section dividers**: Between major topic shifts within the same page

**When NOT to use**: Don't turn a technical diagram page into a blog post. If the page is primarily about architecture or data, keep prose minimal and use cards/tables instead.

See `./references/css-patterns.md` → "Prose Page Elements" for CSS patterns.

## Documentation

When generating pages that document C#/.NET features, APIs, or architecture, map content types to visual treatments:

| Content type | Visual treatment |
|---|---|
| Feature descriptions | Cards with accent borders, grouped by category |
| Step-by-step workflows | Mermaid flowchart or CSS pipeline with numbered steps |
| API reference | Data table with method signatures, parameters, return types |
| Configuration options | Two-column table: setting → description + default value |
| Comparison (before/after) | Side-by-side panels with colored headers |
| Migration guides | Timeline or numbered step cards with code snippets |
| Decision logs | Cards with decision, rationale, and alternatives |

## Implementation Plans

When generating pages that show implementation plans for C#/.NET features:

- **Don't dump full files** — show structure with function/method signatures and brief inline comments
- **Key snippets only** — 10-20 line C# code blocks that demonstrate the pattern, not the full implementation
- **Use pseudocode for complex logic** — real code for API surface (interfaces, DTOs, service contracts)
- **State machines for behavior** — if the feature has multiple modes or states, use a Mermaid stateDiagram or flowchart
- **Edge case tables** — tabular format with scenario, expected behavior, and handling approach
- **Code blocks must preserve whitespace** — always use `white-space: pre-wrap` and `word-break: break-word`

See the "Code Blocks" section in `./references/css-patterns.md` for patterns.

## File Structure

Every diagram is a single self-contained `.html` file. No external assets except CDN links (fonts, optional libraries). Structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Descriptive Title</title>
  <link href="https://fonts.googleapis.com/css2?family=...&display=swap" rel="stylesheet">
  <style>
    /* CSS custom properties, theme, layout, components — all inline */
  </style>
</head>
<body>
  <!-- Semantic HTML: sections, headings, lists, tables, inline SVG -->
  <!-- No script needed for static CSS-only diagrams -->
  <!-- Optional: <script> for Mermaid, Chart.js, or anime.js when used -->
</body>
</html>
```

See `./references/base-structure.md` for the required CSS variable contract, typography scale, and component class names.

## Quality Checks

Before delivering, verify:
- **The squint test**: Blur your eyes. Can you still perceive hierarchy? Are sections visually distinct?
- **The swap test**: Would replacing your fonts and colors with a generic dark theme make this indistinguishable from a template? If yes, push the aesthetic further.
- **Both themes**: Toggle your OS between light and dark mode. Both should look intentional, not broken.
- **Information completeness**: Does the diagram actually convey what the user asked for? Pretty but incomplete is a failure.
- **No overflow**: Resize the browser to different widths. No content should clip or escape its container. Every grid and flex child needs `min-width: 0`. Side-by-side panels need `overflow-wrap: break-word`. Never use `display: flex` on `<li>` for marker characters — it creates anonymous flex items that can't shrink, causing lines with many inline `<code>` badges to overflow. Use absolute positioning for markers instead. See the Overflow Protection section in `./references/css-patterns.md`.
- **Mermaid zoom controls**: Every `.mermaid-wrap` container must have a `.mermaid-inner` wrapper, zoom controls (+/−/reset buttons), a **focus button** (⛶) for fullscreen pop-out, Ctrl/Cmd+scroll zoom, and click-and-drag panning. The focus overlay must include: backdrop blur, Esc to close, click-outside to close, and a visible × close button. See `./references/css-patterns.md` for the full pattern.
- **Sidebar TOC present**: Every page with 4+ sections must have `<nav class="toc">` as a sticky sidebar. Check for scroll-spy active highlighting.
- **Monaco Editor for code**: Code samples must use embedded Monaco Editor (readonly via CDN), not `<pre><code>` blocks. See `./references/libraries.md` for CDN setup.
- **VS Code file links**: File references must use `vscode://file/` links with `.ve-file-link` class, not plain text paths.
- **File opens cleanly**: No console errors, no broken font loads, no layout shifts.
- **Base structure compliance**: All component classes use the `ve-*` namespace (`.ve-card`, `.ve-animate`, `.ve-callout`, `.ve-badge`, `.ve-table`, `.ve-legend`, `.ve-list`). h1 is 36px. Animation uses `.ve-animate` with staggered `--i` delays. See `./references/base-structure.md`.

### Automated Validation

For architecture reports, run the validator script after generating:

```bash
node .agents/skills/visual-explainer/scripts/validate-diagram.mjs diagrams/your-output.html
```

The validator auto-detects report type (library vs service) or you can specify `--type=library` or `--type=service`.

This checks: required section IDs, sidebar TOC, CSS variable contract, Monaco editor presence, VS Code file links, dark theme support, and Mermaid zoom controls. Fix any reported issues before delivering.

## Anti-Patterns (AI Slop)

These patterns are explicitly forbidden. They signal "AI-generated template" and undermine the skill's purpose of producing distinctive, high-quality diagrams. Review every generated page against this list.

### Typography

**Forbidden fonts as primary `--font-body`:**
- Inter — the single most overused AI default
- Roboto, Arial, Helvetica — generic system fallbacks promoted to primary
- system-ui, sans-serif alone — no character, no intent

**Required:** Pick from the font pairings in `./references/libraries.md`. Every generation should use a different pairing from the last.

### Color Palette

**Forbidden accent colors:**
- Indigo-500/violet-500 (`#8b5cf6`, `#7c3aed`, `#a78bfa`) — Tailwind's default purple range
- The cyan + magenta + pink neon gradient combination (`#06b6d4` → `#d946ef` → `#f472b6`)
- Any palette that could be described as "Tailwind defaults with purple/pink/cyan accents"

**Forbidden color effects:**
- Gradient text on headings (`background: linear-gradient(...); background-clip: text;`) — this screams AI-generated
- Animated glowing box-shadows on cards (`box-shadow: 0 0 20px var(--glow); animation: glow 2s...`)
- Multiple overlapping radial glows in accent colors creating a "neon haze"

**Required:** Build palettes from the reference templates (terracotta/sage, teal/cyan, rose/cranberry, slate/blue) or derive from real IDE themes (Dracula, Nord, Solarized, Gruvbox, Catppuccin). Accents should feel intentional, not default.

### Section Headers

**Forbidden:**
- Emoji icons in section headers (🏗️, ⚙️, 📁, 💻, 📅, 🔗, ⚡, 🔧, 📦, 🚀, etc.)
- Section headers that all use the same icon-in-rounded-box pattern

**Required:** Use styled monospace labels with colored dot indicators (see `.section-label` in templates), numbered badges (`section__num` pattern), or asymmetric section dividers. If an icon is genuinely needed, use an inline SVG that matches the palette — not emoji.

### Layout & Hierarchy

**Forbidden:**
- Perfectly centered everything with uniform padding
- All cards styled identically with the same border-radius, shadow, and spacing
- Every section getting equal visual treatment — no hero/primary vs. secondary distinction
- Symmetric layouts where left and right halves mirror each other

**Required:** Vary visual weight. Hero sections should dominate (larger type, more padding, accent-tinted background). Reference sections should feel compact. Use the depth tiers (hero → elevated → default → recessed). Asymmetric layouts create interest.

### Template Patterns

**Forbidden:**
- Three-dot window chrome (red/yellow/green dots) on code blocks — this is a cliché
- KPI cards where every metric has identical gradient text treatment
- "Neon Dashboard" as an aesthetic choice — it always produces generic results
- Gradient meshes with pink/purple/cyan blobs in the background

**Required:** Code blocks use a simple header with filename or language label. KPI cards vary by importance — hero numbers for the primary metric, subdued treatment for supporting metrics. Pick aesthetics with natural constraints: Blueprint (must feel technical/precise), Editorial (must have generous whitespace and serif typography), Paper/ink (must feel warm and informal).

### The Slop Test

Before delivering, apply this test: **Would a developer looking at this page immediately think "AI generated this"?** The telltale signs:

1. Inter or Roboto font with purple/violet gradient accents
2. Every heading has `background-clip: text` gradient
3. Emoji icons leading every section
4. Glowing cards with animated shadows
5. Cyan-magenta-pink color scheme on dark background
6. Perfectly uniform card grid with no visual hierarchy
7. Three-dot code block chrome

If two or more of these are present, the page is slop. Regenerate with a different aesthetic direction — Editorial, Blueprint, Paper/ink, or a specific IDE theme. These constrained aesthetics are harder to mess up because they have specific visual requirements that prevent defaulting to generic patterns.

## Library Reports

For .NET library analysis, NuGet package walkthroughs, and class library architecture:

1. **Research**: Use `microsoft_docs_search` and `microsoft_docs_fetch` to pull official documentation for the library. Verify type names, API surface, and recommended patterns.
2. **Template**: `./assets/library-report.html` — locks the section structure with sidebar TOC, Monaco Editor, and VS Code file links.
3. **Palette**: Pick from `./references/palette-registry.md`. Rename `--domain-*` slots to match the library's domain concepts (e.g., `--domain-1` → `--middleware`, `--domain-2` → `--di-container`).
4. **Validation**: Run `node .agents/skills/visual-explainer/scripts/validate-diagram.mjs --type=library diagrams/output.html`

### Library Report Section Conventions

- **Overview**: State the NuGet package name, target framework(s), and one-sentence purpose. Mention key dependencies.
- **Architecture**: Use Mermaid for topology if the library has 5+ interacting components. Use CSS Grid cards for libraries with rich per-component descriptions (configuration options, extension methods, etc.).
- **Components**: One card per major class/interface. Show the namespace, key public members, and the file path as a VS Code link. Group by namespace when there are 10+ components.
- **Code Sample**: Show a realistic usage example in C# via Monaco Editor. Use `microsoft_code_sample_search` with `language: "csharp"` to find official examples first — prefer adapting official samples over writing from scratch. Pick the most common entry point — typically `Program.cs` / `Startup.cs` registration code or the primary public API. Always use `data-language="csharp"`.
- **Design Principles**: Call out .NET-idiomatic patterns used — DI registration via extension methods, options pattern, decorator chains, `IAsyncDisposable`, `CancellationToken` threading, etc.
- **Alternatives**: Compare with competing NuGet packages or built-in .NET alternatives. Status badges: `current` (green), `alternative` (accent), `deprecated` (red).
- **File Inventory**: List all `.cs` files with VS Code links. Include line counts. Sort by namespace, then alphabetically.

## Service Reports

For ASP.NET Core APIs, gRPC services, background workers, and hosted services:

1. **Research**: Use `microsoft_docs_search` and `microsoft_docs_fetch` to pull official ASP.NET Core documentation for the patterns used. Verify middleware ordering, auth configuration, and endpoint routing conventions.
2. **Template**: `./assets/service-report.html` — locks the section structure with sidebar TOC, Monaco Editor, Mermaid request-flow diagram, endpoint table, and middleware pipeline.
3. **Palette**: Pick from `./references/palette-registry.md`. Rename `--domain-*` slots to match service concerns (e.g., `--domain-1` → `--auth`, `--domain-2` → `--logging`, `--domain-3` → `--cors`).
4. **Validation**: Run `node .agents/skills/visual-explainer/scripts/validate-diagram.mjs --type=service diagrams/output.html`

### Service Report Section Conventions

- **Overview**: State the service name, hosting model (Kestrel, IIS, Docker), target framework, listening ports/protocols, and the entry point file (`Program.cs`).
- **Request Flow**: Mermaid sequence diagram or flowchart showing the full request lifecycle: HTTP request → middleware chain → routing → auth → endpoint handler → response. Color-code middleware by concern. This is the hero section — make it prominent.
- **Endpoints**: Data table with columns: HTTP Method (colored badges — GET=green, POST=accent, PUT=orange, DELETE=red), Route Path, Handler, Auth Required (badge), Description. Group by controller/feature area if there are 10+ endpoints.
- **Middleware**: Horizontal CSS pipeline showing the ordered middleware chain. Each step box shows: order number, middleware name, and brief description. Color-code by concern: auth (domain-1), logging (domain-2), error handling (red), CORS (domain-3), routing (domain-4).
- **Code Sample**: Show a realistic `Program.cs` or endpoint handler via Monaco Editor. Include DI registration, middleware ordering, and at least one endpoint definition. Use `microsoft_code_sample_search` for official patterns.
- **Configuration**: Two-column table mapping `appsettings.json` paths to `IOptions<T>` classes. Include environment variable overrides where applicable. Show default values.
- **File Inventory**: List all `.cs` files with VS Code links. Include line counts. Group by feature/area (Controllers/, Services/, Middleware/, etc.).
