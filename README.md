# Agent Skills Repository

This repository contains reusable agent skills.

## Supported Skills

| Skill | What it does | Requirements | Details |
|---|---|---|---|
| `youtube-search` | Searches YouTube by query and returns structured JSON results (title, video ID, channel, duration, views, publish info, thumbnails, and URL). | Node.js 18+ and network access to YouTube | [Skill docs](.agents/skills/youtube-search/SKILL.md) |

## Skill in this repo

### youtube-search

- Path: `.agents/skills/youtube-search`
- Script: `.agents/skills/youtube-search/scripts/search.mjs`
- Example:

```bash
node .agents/skills/youtube-search/scripts/search.mjs "typescript tutorial" --max-results=5 --upload-date=week --duration=medium
```

![youtube search example](/assets/youtube-search.png)

For full usage, options, output schema, and rendering guidance, see [`.agents/skills/youtube-search/SKILL.md`](.agents/skills/youtube-search/SKILL.md).
