# Agent Skills Repository

This repository contains reusable agent skills.

## Supported Skills

| Skill | What it does | Requirements | Details |
|---|---|---|---|
| `youtube-search` | Searches YouTube by query and returns structured JSON results (title, video ID, channel, duration, views, publish info, thumbnails, and URL). | Node.js 18+ and network access to YouTube | [Skill docs](.agents/skills/youtube-search/SKILL.md) |
| `visual-explainer` | Generates beautiful, self-contained HTML pages for visualizing C# / .NET architecture, library internals, dependency graphs, and project structure. Includes slide deck mode and anti-slop guardrails. | Node.js 18+ (for validation script) | [Skill docs](.agents/skills/visual-explainer/SKILL.md) |

## Skills in this repo

### youtube-search

- Path: `.agents/skills/youtube-search`
- Script: `.agents/skills/youtube-search/scripts/search.mjs`
- Example:

```bash
node .agents/skills/youtube-search/scripts/search.mjs "typescript tutorial" --max-results=5 --upload-date=week --duration=medium
```

![youtube search example](/assets/youtube-search.png)

For full usage, options, output schema, and rendering guidance, see [`.agents/skills/youtube-search/SKILL.md`](.agents/skills/youtube-search/SKILL.md).

### visual-explainer

Inspired by [nicobailon/visual-explainer](https://github.com/nicobailon/visual-explainer).

- Path: `.agents/skills/visual-explainer`
- Validation script: `.agents/skills/visual-explainer/scripts/validate-diagram.mjs`
- Reference templates: `.agents/skills/visual-explainer/assets/`
- Prompt templates: `.agents/skills/visual-explainer/prompts/`
- Example validation:

```bash
node .agents/skills/visual-explainer/scripts/validate-diagram.mjs diagrams/my-diagram.html
```

For full workflow, diagram types, styling guide, and reference material, see [`.agents/skills/visual-explainer/SKILL.md`](.agents/skills/visual-explainer/SKILL.md).
