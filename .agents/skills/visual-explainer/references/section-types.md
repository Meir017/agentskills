# Section Types Reference

This document defines every section type supported by the visual-explainer HTML template (`./assets/template.html`). When generating a diagram, your job is to produce a JSON object that the template renders — not raw HTML.

## How It Works

1. Copy `./assets/template.html` to the output location (e.g., `diagrams/my-report.html`)
2. Replace the `const DATA = {...};` line with your JSON payload
3. The template renders all sections client-side when opened in a browser

The output file remains **self-contained** — all CSS, JS, palette definitions, and the Mermaid CDN import are embedded in the template.

## Slide Mode

Every template-based page can be viewed as a slide deck by appending `?slides` to the URL. No changes to the JSON payload are needed — the same data renders as both a scrollable page and a presentation.

- **Activate:** Open `diagrams/my-report.html?slides` in a browser
- **Navigate:** Arrow keys (←→), Space, PageUp/PageDown, or click (left 30% = back, right 70% = forward)
- **Touch:** Swipe left/right on mobile
- **Exit:** Press Escape to return to page mode

Each section with a `heading` becomes its own slide. The page `title` + `subtitle` become the title slide. A progress bar and slide counter appear at the bottom.

## Top-Level JSON Schema

```json
{
  "title": "Module Name",
  "subtitle": "architecture report — path/to/module — category",
  "palette": "cool-slate",
  "sections": [ ... ]
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string | ✓ | Page heading (rendered as `<h1>` at 36px) |
| `subtitle` | string | ✓ | Mono-styled subheading below the title |
| `palette` | string | ✗ | Named palette: `cool-slate`, `warm-terracotta`, `forest`, `ocean`, `dusk`, `sand`. Defaults to `cool-slate`. |
| `sections` | array | ✓ | Ordered array of section objects |

### Palette Quick Reference

| Name | Vibe | Body Font | Mono Font |
|---|---|---|---|
| `cool-slate` | Technical, precise, blue-gray | Sora | IBM Plex Mono |
| `warm-terracotta` | Earthy, editorial | Instrument Serif | JetBrains Mono |
| `forest` | Natural, organic, green | DM Sans | Fira Code |
| `ocean` | Calm, spacious, teal | Plus Jakarta Sans | Azeret Mono |
| `dusk` | Dramatic, warm purple | Bricolage Grotesque | Fragment Mono |
| `sand` | Desert minimalism, golden | Crimson Pro | Noto Sans Mono |

## Section Object (common fields)

Every section object has these common fields:

```json
{
  "id": "s1",
  "type": "hero",
  "heading": "Overview"
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | ✗ | Anchor ID for TOC links (e.g., `"s1"`, `"overview"`). If omitted, auto-generated. |
| `type` | string | ✓ | Section type (see types below) |
| `heading` | string | ✗ | If present, renders a numbered `<h2>` section heading and adds a TOC entry. Sections without `heading` are inline (no TOC entry). |

---

## Section Types

### 1. `hero`

The primary overview card — elevated styling, supports KPIs, badges, and legend. Typically the first section.

```json
{
  "id": "s1",
  "type": "hero",
  "heading": "Overview",
  "label": "Module Summary",
  "color": "accent",
  "content": "The **Resource** module is the foundational infrastructure layer...",
  "badges": [
    { "text": "netstandard2.0", "color": "accent" },
    { "text": "Core Module", "color": "green" }
  ],
  "kpis": [
    { "value": "50+", "label": "Source Files", "color": "domain-1" },
    { "value": "3", "label": "Tier Architecture", "color": "domain-2" }
  ],
  "legend": [
    { "label": "Resource Base", "color": "domain-1" },
    { "label": "Manifest", "color": "domain-2" }
  ],
  "fileLinks": [
    { "href": "vscode://file/path/to/file.cs", "label": "File.cs" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `label` | string | Uppercase mono label at top of card (e.g., "MODULE SUMMARY") |
| `color` | string | Color for the label dot. Values: `accent`, `green`, `orange`, `red`, `domain-1` through `domain-5` |
| `content` | string | Markdown body text |
| `badges` | array | Inline badges. Each: `{ text, color }` |
| `kpis` | array | KPI metric cards. Each: `{ value, label, color }` |
| `legend` | array | Color legend row. Each: `{ label, color }` |
| `fileLinks` | array | VS Code file links. Each: `{ href, label }` or a plain string path |

---

### 2. `markdown`

General-purpose rich text card. Use for descriptions, explanations, dependency notes.

```json
{
  "id": "s2",
  "type": "markdown",
  "heading": "Dependencies",
  "label": "External References",
  "domain": "domain-2",
  "variant": "recessed",
  "content": "This module references `Interfaces.csproj` (core contracts) and `Newtonsoft.Json`.",
  "fileLinks": [
    { "href": "vscode://file/path/to/Project.csproj", "label": "Project.csproj" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `label` | string | Uppercase mono label |
| `domain` | string | Colored left border: `domain-1` through `domain-5`, `accent`, `green`, `orange`, `red` |
| `color` | string | Label dot color (defaults to `domain` if not set) |
| `variant` | string | `"recessed"` for dimmed background, `"hero"` for elevated |
| `content` | string | Markdown body text |
| `fileLinks` | array | VS Code file links |

---

### 3. `callout`

Accent-bordered info box for key notes, warnings, or important context.

```json
{
  "type": "callout",
  "content": "**Dependencies:** This module references `Interfaces.csproj` and `DataCenters.csproj`."
}
```

| Field | Type | Description |
|---|---|---|
| `content` | string | Markdown content. Use `**bold**` for the lead label. |

Callouts are inline — they typically don't have a `heading` or `id`.

---

### 4. `kpi-row`

Row of metric cards showing key numbers at a glance.

```json
{
  "id": "s2",
  "type": "kpi-row",
  "heading": "At a Glance",
  "kpis": [
    { "value": "12", "label": "Source Files", "color": "domain-1" },
    { "value": "4", "label": "Core Types", "color": "domain-2" },
    { "value": "6", "label": "Secondary Types", "color": "domain-3" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `kpis` | array | Each: `{ value: string, label: string, color: string }` |

---

### 5. `grid`

Card grid for showing multiple items (components, features, properties).

```json
{
  "type": "grid",
  "items": [
    { "title": "Deserialization", "desc": "Reads embedded `.json` resources via `Utils.GetTextFromAssemblyResource()`" },
    { "title": "Caching", "desc": "Static dictionary for cross-instance sharing" },
    { "title": "Translation", "desc": "`TranslateEnvironment()` and `TranslateDataCenter()` map external names" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `items` | array | Each: `{ title: string, desc: string }`. `desc` supports Markdown. |

Alias: `cards` can be used instead of `items`.

---

### 6. `card`

Domain-colored card with a label, description, inner grid, and file links. The workhorse section for describing types, classes, and components.

```json
{
  "type": "card",
  "domain": "domain-1",
  "label": "ResourceManifestProviderBase",
  "content": "The central class of this module. Extends `ResourceUsageScopeResolver`.",
  "items": [
    { "title": "Deserialization", "desc": "Reads embedded JSON resources" },
    { "title": "Caching", "desc": "Static cross-instance cache" }
  ],
  "fileLinks": [
    { "href": "vscode://file/path/to/ResourceManifestProviderBase.cs", "label": "ResourceManifestProviderBase.cs" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `domain` | string | Colored left border + label color |
| `label` | string | Uppercase mono label (typically the type/class name) |
| `content` | string | Markdown description |
| `items` | array | Inner card grid items. Each: `{ title, desc }` |
| `fileLinks` | array | VS Code file links |

---

### 7. `table`

Data table with headers and rows. Use for type inventories, comparisons, feature matrices.

```json
{
  "id": "s5",
  "type": "table",
  "heading": "Secondary Types",
  "headers": ["Type", "Kind", "Responsibility", "File"],
  "rows": [
    ["`ResourceManifestProviderExtensions`", "Static class", "DI extension methods", "[ProviderExtensions.cs](vscode://file/path)"],
    ["`ResourceManifestSubjectsAggregator`", "Class", "Aggregates manifest subjects", "[Aggregator.cs](vscode://file/path)"]
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `headers` | array | Column header strings |
| `rows` | array | Array of arrays. Each cell is a string (supports Markdown). |

---

### 8. `pipeline`

Horizontal step boxes connected by arrows. Use for lifecycles, workflows, data transformation chains.

```json
{
  "type": "pipeline",
  "label": "Definition → Materialization → Serialization",
  "color": "domain-1",
  "content": "Every Azure resource follows a three-phase lifecycle.",
  "steps": [
    { "num": "TIER 1", "name": "ResourceBase", "detail": "User-defined\\nTopology-independent", "color": "domain-1" },
    { "num": "EXPAND", "name": "ToResourceInfos()", "detail": "Per env/dc\\n+ Adjustments", "color": "accent" },
    { "num": "TIER 2", "name": "ResourceInfoBase", "detail": "Materialized\\nLocation-aware", "color": "domain-2" },
    { "num": "SERIALIZE", "name": "GetManifest()", "detail": "Cached\\nJSON-ready", "color": "accent" },
    { "num": "TIER 3", "name": "ResourceManifestBase", "detail": "Ev2 manifest\\nJSON output", "color": "domain-2" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `label` | string | Card label text |
| `color` | string | Label dot color |
| `content` | string | Markdown intro text above the pipeline |
| `steps` | array | Each: `{ num, name, detail, color }`. Use `\\n` for line breaks in `detail`. |

---

### 9. `mermaid`

Mermaid diagram with zoom controls and fullscreen focus mode. Use for class hierarchies, flowcharts, sequence diagrams, ER diagrams, state machines.

```json
{
  "id": "s3",
  "type": "mermaid",
  "heading": "Class Hierarchy",
  "label": "Inheritance Diagram",
  "color": "domain-1",
  "legend": [
    { "label": "Tier 1: ResourceBase", "color": "domain-1" },
    { "label": "Tier 2: ResourceInfoBase", "color": "domain-2" },
    { "label": "Tier 3: Manifests", "color": "domain-3" }
  ],
  "code": "graph TD\n  RB[\"ResourceBase\"]\n  CRB[\"CompositeResourceBase\"]\n  RB --> CRB\n\n  classDef tier1 fill:#3b6fc222,stroke:#3b6fc2,stroke-width:2px\n  class RB,CRB tier1"
}
```

| Field | Type | Description |
|---|---|---|
| `label` | string | Card label |
| `color` | string | Label dot color |
| `legend` | array | Color legend row |
| `code` | string | Raw Mermaid syntax. Use `\n` for newlines. |

**Tips for Mermaid code:**
- Use `graph TD` for top-down hierarchies, `graph LR` for left-right flows
- Use `classDiagram` for class relationships with members
- Use `sequenceDiagram` for request/response flows
- Use `erDiagram` for entity relationships
- Use `classDef` and `class` to apply custom colors matching domain slots
- **CRITICAL:** For color values in `classDef`, use literal hex colors (e.g., `fill:#dce6f5,stroke:#3b6fc2`), NOT CSS `var()` references. Mermaid's parser cannot resolve CSS variables and will throw a parse error. Match hex values to the chosen palette's domain colors.

---

### 10. `file-inventory`

Collapsible file lists with VS Code links. Use for source file inventories at the end of reports.

```json
{
  "id": "s9",
  "type": "file-inventory",
  "heading": "File Inventory",
  "groups": [
    {
      "title": "Root Files (24 files)",
      "files": [
        { "name": "ResourceBase.cs", "path": "D:/git/project/ResourceBase.cs" },
        { "name": "ResourceInfoBase.cs", "path": "D:/git/project/ResourceInfoBase.cs" }
      ]
    },
    {
      "title": "Subdirectories (12 directories)",
      "headers": ["Directory", "Key Types"],
      "files": [
        { "path": "D:/git/project/KeyVault", "columns": ["KeyVault/", "KeyVault, KeyVaultInfo, KeyVaultManifest"] },
        { "path": "D:/git/project/AadApp", "columns": ["AadApp/", "AadApp, AadAppInfo, AadAppManifest"] }
      ]
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `groups` | array | Collapsible groups. Each has: |
| `groups[].title` | string | Summary text shown on the collapsible header |
| `groups[].files` | array | Simple mode: `{ name, path }` or plain string paths. Table mode: `{ path, columns: [...] }` |
| `groups[].headers` | array | (Table mode only) Column headers for the table |

Every file entry automatically becomes a clickable `vscode://file/` link. Provide the **absolute path** in the `path` field — the template generates the VS Code URI automatically. You can also provide `href` directly if you need a custom URI.

**Simple mode** renders a `<ul>` list of file links.
**Table mode** (when files have `columns`) renders a `<table>` with the first column as a file link.

---

### 11. `collapsible`

Generic collapsible section for supplementary content.

```json
{
  "type": "collapsible",
  "title": "Implementation Notes",
  "content": "The observer pattern uses `ManifestObserverContext` — a static class with `AsyncLocal<ManifestObserverBase>` storage.",
  "open": false
}
```

| Field | Type | Description |
|---|---|---|
| `title` | string | Summary text on the header |
| `content` | string | Markdown body inside the collapsible |
| `open` | boolean | Whether to start expanded (default: `false`) |

---

## Composition Guidelines

### Typical Architecture Report Structure

```
hero → callout → mermaid → card × N → pipeline → table → file-inventory
```

1. **Start with `hero`** — module summary, KPIs, legend
2. **Follow with `callout`** — key dependencies or important context
3. **Mermaid diagrams** — class hierarchy, data flow, sequence diagrams
4. **Cards for each major type/component** — domain-colored, with inner grids
5. **Tables for comparisons** — type inventories, deployment configs
6. **Pipeline for workflows** — lifecycle, processing chains
7. **End with `file-inventory`** — collapsible source file listings

### Section Grouping

Multiple sections can share the same `heading` — only the first one with the heading creates the `<h2>` and TOC entry. Subsequent sections without `heading` are rendered inline under the previous heading.

```json
[
  { "id": "s1", "type": "hero", "heading": "Overview", ... },
  { "type": "callout", "content": "..." },
  { "id": "s2", "type": "mermaid", "heading": "Architecture", ... },
  { "type": "card", "domain": "domain-1", ... },
  { "type": "card", "domain": "domain-2", ... }
]
```

Here, the two `card` sections appear under the "Architecture" heading without creating new TOC entries.

### Color Slots

Use `domain-1` through `domain-5` consistently within a report to color-code different concerns:

```json
"legend": [
  { "label": "Providers", "color": "domain-1" },
  { "label": "Observers", "color": "domain-2" },
  { "label": "Writers", "color": "domain-3" },
  { "label": "Subjects", "color": "domain-4" },
  { "label": "Infrastructure", "color": "domain-5" }
]
```

Then use matching `domain` fields on cards:
```json
{ "type": "card", "domain": "domain-1", "label": "ResourceManifestProviderBase", ... }
```

### Semantic Colors

- `green` — success, added, positive
- `orange` — warning, deprecated, caution
- `red` — error, removed, breaking
- `accent` — primary highlight, default

---

## Complete Example

Here's a minimal but complete DATA object for a two-section report:

```json
{
  "title": "MyService API",
  "subtitle": "architecture report — src/MyService",
  "palette": "cool-slate",
  "sections": [
    {
      "id": "overview",
      "type": "hero",
      "heading": "Overview",
      "label": "Service Summary",
      "color": "accent",
      "content": "**MyService** is an ASP.NET Core 8 Web API that provides user management endpoints.",
      "kpis": [
        { "value": "8", "label": "Endpoints", "color": "domain-1" },
        { "value": "3", "label": "Services", "color": "domain-2" },
        { "value": "12", "label": "Source Files", "color": "domain-3" }
      ],
      "legend": [
        { "label": "Controllers", "color": "domain-1" },
        { "label": "Services", "color": "domain-2" },
        { "label": "Models", "color": "domain-3" }
      ]
    },
    {
      "type": "callout",
      "content": "**Target:** .NET 8 · **Auth:** JWT Bearer · **Database:** Entity Framework Core + SQL Server"
    },
    {
      "id": "endpoints",
      "type": "table",
      "heading": "Endpoints",
      "headers": ["Method", "Path", "Handler", "Auth"],
      "rows": [
        ["GET", "`/api/users`", "`UsersController.GetAll()`", "Admin"],
        ["POST", "`/api/users`", "`UsersController.Create()`", "Admin"],
        ["GET", "`/api/users/{id}`", "`UsersController.GetById()`", "User"]
      ]
    },
    {
      "id": "files",
      "type": "file-inventory",
      "heading": "File Inventory",
      "groups": [
        {
          "title": "Controllers (2 files)",
          "files": [
            { "href": "vscode://file/src/MyService/Controllers/UsersController.cs", "label": "UsersController.cs" },
            { "href": "vscode://file/src/MyService/Controllers/AuthController.cs", "label": "AuthController.cs" }
          ]
        }
      ]
    }
  ]
}
```
