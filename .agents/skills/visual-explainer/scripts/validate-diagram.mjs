#!/usr/bin/env node
/**
 * validate-diagram.mjs — Validates template-based HTML diagram files.
 *
 * Detects whether a file uses the JSON template approach (const DATA = {...})
 * and validates the DATA payload: top-level schema, every section type, and
 * common mistakes (CSS vars in mermaid, missing required fields, etc.).
 *
 * Usage:
 *   node .agents/skills/visual-explainer/scripts/validate-diagram.mjs <files or glob>
 *   node .agents/skills/visual-explainer/scripts/validate-diagram.mjs diagrams/*.html
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, basename } from 'node:path';

// ── ANSI helpers ───────────────────────────────────────────────
const green  = (s) => `\x1b[32m${s}\x1b[0m`;
const red    = (s) => `\x1b[31m${s}\x1b[0m`;
const yellow = (s) => `\x1b[33m${s}\x1b[0m`;
const dim    = (s) => `\x1b[2m${s}\x1b[0m`;
const bold   = (s) => `\x1b[1m${s}\x1b[0m`;
const cyan   = (s) => `\x1b[36m${s}\x1b[0m`;

// ── Constants ──────────────────────────────────────────────────
const VALID_TYPES = [
  'hero', 'markdown', 'callout', 'kpi-row', 'grid',
  'card', 'table', 'pipeline', 'mermaid', 'file-inventory', 'collapsible'
];

const VALID_PALETTES = [
  'cool-slate', 'warm-terracotta', 'forest', 'ocean', 'dusk', 'sand'
];

const VALID_COLORS = [
  'accent', 'green', 'orange', 'red',
  'domain-1', 'domain-2', 'domain-3', 'domain-4', 'domain-5'
];

// ── Glob expansion (simple, Windows-compatible) ────────────────
function expandArgs(args) {
  const files = [];
  for (const arg of args) {
    if (arg.includes('*') || arg.includes('?')) {
      const lastSep = Math.max(arg.lastIndexOf('\\'), arg.lastIndexOf('/'));
      const dir = lastSep >= 0 ? arg.substring(0, lastSep) : '.';
      const pattern = lastSep >= 0 ? arg.substring(lastSep + 1) : arg;
      const regexStr = '^' + pattern.replace(/\./g, '\\.').replace(/\*/g, '.*').replace(/\?/g, '.') + '$';
      const regex = new RegExp(regexStr, 'i');
      try {
        for (const entry of readdirSync(resolve(dir))) {
          if (regex.test(entry)) {
            const full = resolve(dir, entry);
            try { if (statSync(full).isFile()) files.push(full); } catch { /* skip */ }
          }
        }
      } catch (e) {
        console.error(red(`✗ Cannot read directory: ${dir} — ${e.message}`));
      }
    } else {
      files.push(resolve(arg));
    }
  }
  return files;
}

// ── Issue collector ────────────────────────────────────────────
// Levels: 'error' (must fix) and 'warn' (should fix)
function issue(list, level, path, msg) {
  list.push({ level, path, msg });
}
function err(list, path, msg) { issue(list, 'error', path, msg); }
function warn(list, path, msg) { issue(list, 'warn', path, msg); }

// ── Helpers ────────────────────────────────────────────────────
function isStr(v)  { return typeof v === 'string'; }
function isArr(v)  { return Array.isArray(v); }
function isObj(v)  { return v !== null && typeof v === 'object' && !Array.isArray(v); }
function nonEmpty(v) { return isStr(v) && v.trim().length > 0; }

function checkColor(issues, path, value) {
  if (value == null) return; // optional
  if (!isStr(value)) { err(issues, path, `Expected color string, got ${typeof value}`); return; }
  if (!VALID_COLORS.includes(value)) {
    warn(issues, path, `Unknown color "${value}". Valid: ${VALID_COLORS.join(', ')}`);
  }
}

function checkBadges(issues, path, badges) {
  if (badges == null) return;
  if (!isArr(badges)) { err(issues, path, 'Expected array'); return; }
  badges.forEach((b, i) => {
    const p = `${path}[${i}]`;
    if (!isObj(b))         { err(issues, p, 'Each badge must be an object'); return; }
    if (!nonEmpty(b.text)) { err(issues, `${p}.text`, 'Required string'); }
    checkColor(issues, `${p}.color`, b.color);
  });
}

function checkKpis(issues, path, kpis) {
  if (kpis == null) return;
  if (!isArr(kpis)) { err(issues, path, 'Expected array'); return; }
  kpis.forEach((k, i) => {
    const p = `${path}[${i}]`;
    if (!isObj(k))          { err(issues, p, 'Each KPI must be an object'); return; }
    if (!nonEmpty(k.value)) { err(issues, `${p}.value`, 'Required string (the displayed number)'); }
    if (!nonEmpty(k.label)) { err(issues, `${p}.label`, 'Required string (metric description)'); }
    checkColor(issues, `${p}.color`, k.color);
  });
}

function checkLegend(issues, path, legend) {
  if (legend == null) return;
  if (!isArr(legend)) { err(issues, path, 'Expected array'); return; }
  legend.forEach((l, i) => {
    const p = `${path}[${i}]`;
    if (!isObj(l))          { err(issues, p, 'Each legend entry must be an object'); return; }
    if (!nonEmpty(l.label)) { err(issues, `${p}.label`, 'Required string'); }
    checkColor(issues, `${p}.color`, l.color);
  });
}

function checkFileLinks(issues, path, links) {
  if (links == null) return;
  if (!isArr(links)) { err(issues, path, 'Expected array'); return; }
  links.forEach((l, i) => {
    const p = `${path}[${i}]`;
    if (isStr(l)) return; // plain string path is allowed
    if (!isObj(l)) { err(issues, p, 'Each file link must be an object or string'); return; }
    if (!nonEmpty(l.href) && !nonEmpty(l.path) && !nonEmpty(l.name)) {
      err(issues, p, 'File link needs at least "href" or "path" or "name"');
    }
  });
}

function checkItems(issues, path, items) {
  if (items == null) return;
  if (!isArr(items)) { err(issues, path, 'Expected array'); return; }
  items.forEach((item, i) => {
    const p = `${path}[${i}]`;
    if (!isObj(item))          { err(issues, p, 'Each item must be an object'); return; }
    if (!nonEmpty(item.title)) { err(issues, `${p}.title`, 'Required string'); }
  });
}

// ── Section validators ─────────────────────────────────────────
// Each returns nothing — pushes to the issues array directly.

function validateHero(issues, sec, path) {
  if (!nonEmpty(sec.content) && !sec.kpis && !sec.badges) {
    warn(issues, path, 'Hero section has no content, KPIs, or badges — it will look empty');
  }
  checkBadges(issues, `${path}.badges`, sec.badges);
  checkKpis(issues, `${path}.kpis`, sec.kpis);
  checkLegend(issues, `${path}.legend`, sec.legend);
  checkFileLinks(issues, `${path}.fileLinks`, sec.fileLinks);
  checkColor(issues, `${path}.color`, sec.color);
}

function validateMarkdown(issues, sec, path) {
  if (!nonEmpty(sec.content)) {
    err(issues, `${path}.content`, 'Required — markdown section needs content text');
  }
  checkColor(issues, `${path}.color`, sec.color);
  checkFileLinks(issues, `${path}.fileLinks`, sec.fileLinks);
}

function validateCallout(issues, sec, path) {
  if (!nonEmpty(sec.content)) {
    err(issues, `${path}.content`, 'Required — callout needs content text');
  }
}

function validateKpiRow(issues, sec, path) {
  if (!isArr(sec.kpis) || sec.kpis.length === 0) {
    err(issues, `${path}.kpis`, 'Required non-empty array of KPI objects');
    return;
  }
  checkKpis(issues, `${path}.kpis`, sec.kpis);
}

function validateGrid(issues, sec, path) {
  const items = sec.items || sec.cards;
  if (!isArr(items) || items.length === 0) {
    err(issues, `${path}.items`, 'Required non-empty array (or use "cards" alias). Each: { title, desc }');
    return;
  }
  checkItems(issues, `${path}.items`, items);
}

function validateCard(issues, sec, path) {
  if (!nonEmpty(sec.label) && !nonEmpty(sec.content) && !sec.items) {
    warn(issues, path, 'Card has no label, content, or items — it will look empty');
  }
  checkColor(issues, `${path}.domain`, sec.domain);
  checkItems(issues, `${path}.items`, sec.items);
  checkFileLinks(issues, `${path}.fileLinks`, sec.fileLinks);
}

function validateTable(issues, sec, path) {
  if (!isArr(sec.headers) || sec.headers.length === 0) {
    err(issues, `${path}.headers`, 'Required non-empty array of column header strings');
  } else {
    sec.headers.forEach((h, i) => {
      if (!isStr(h)) err(issues, `${path}.headers[${i}]`, `Expected string, got ${typeof h}`);
    });
  }
  if (!isArr(sec.rows)) {
    err(issues, `${path}.rows`, 'Required array of row arrays');
  } else {
    const colCount = isArr(sec.headers) ? sec.headers.length : 0;
    sec.rows.forEach((row, i) => {
      const rp = `${path}.rows[${i}]`;
      if (!isArr(row)) { err(issues, rp, 'Each row must be an array of cell values'); return; }
      if (colCount > 0 && row.length !== colCount) {
        warn(issues, rp, `Row has ${row.length} cells but headers has ${colCount} columns`);
      }
    });
  }
}

function validatePipeline(issues, sec, path) {
  if (!isArr(sec.steps) || sec.steps.length === 0) {
    err(issues, `${path}.steps`, 'Required non-empty array of step objects');
    return;
  }
  sec.steps.forEach((step, i) => {
    const p = `${path}.steps[${i}]`;
    if (!isObj(step))         { err(issues, p, 'Each step must be an object'); return; }
    if (!nonEmpty(step.name)) { err(issues, `${p}.name`, 'Required string (step label)'); }
    checkColor(issues, `${p}.color`, step.color);
  });
  checkColor(issues, `${path}.color`, sec.color);
}

function validateMermaid(issues, sec, path) {
  if (!nonEmpty(sec.code)) {
    err(issues, `${path}.code`, 'Required — mermaid section needs diagram code');
    return;
  }

  // Check for CSS var() in classDef — fatal mermaid parse error
  if (/var\s*\(/.test(sec.code)) {
    err(issues, `${path}.code`,
      'Contains CSS var() references which cause mermaid parse errors. ' +
      'Use literal hex colors instead (e.g., fill:#dce6f5,stroke:#3b6fc2)');
  }

  // Check for basic mermaid syntax: must start with a diagram type keyword
  const firstLine = sec.code.trim().split('\n')[0].trim();
  const validStarts = [
    'graph', 'flowchart', 'sequenceDiagram', 'classDiagram', 'stateDiagram',
    'erDiagram', 'gantt', 'pie', 'gitGraph', 'mindmap', 'timeline',
    'sankey', 'block', 'packet', 'architecture', 'xychart',
    '---', '%%'  // front-matter or comment
  ];
  const startsOk = validStarts.some(k => firstLine.toLowerCase().startsWith(k.toLowerCase()));
  if (!startsOk) {
    warn(issues, `${path}.code`,
      `First line "${firstLine.substring(0, 40)}" doesn't look like a mermaid diagram type. ` +
      `Expected one of: ${validStarts.slice(0, 8).join(', ')}, ...`);
  }

  checkColor(issues, `${path}.color`, sec.color);
  checkLegend(issues, `${path}.legend`, sec.legend);
}

function validateFileInventory(issues, sec, path) {
  if (!isArr(sec.groups) || sec.groups.length === 0) {
    err(issues, `${path}.groups`, 'Required non-empty array of file groups');
    return;
  }
  sec.groups.forEach((group, i) => {
    const gp = `${path}.groups[${i}]`;
    if (!isObj(group))           { err(issues, gp, 'Each group must be an object'); return; }
    if (!nonEmpty(group.title))  { err(issues, `${gp}.title`, 'Required string (collapsible header text)'); }
    if (!isArr(group.files) || group.files.length === 0) {
      err(issues, `${gp}.files`, 'Required non-empty array of file entries');
    } else {
      group.files.forEach((f, j) => {
        const fp = `${gp}.files[${j}]`;
        if (isStr(f)) return; // plain string path — renders as vscode link
        if (!isObj(f)) { err(issues, fp, 'Each file must be an object or string'); return; }
        // Must have path or href for vscode link
        if (!nonEmpty(f.path) && !nonEmpty(f.href)) {
          err(issues, fp, 'File entry needs "path" (absolute disk path) or "href" (vscode://file/...) for VS Code link');
        }
        // Table mode: check columns
        if (f.columns) {
          if (!isArr(f.columns)) err(issues, `${fp}.columns`, 'Expected array of cell strings');
        }
      });
      // If any file has columns, group should have headers
      const hasColumns = group.files.some(f => isObj(f) && f.columns);
      if (hasColumns && !isArr(group.headers)) {
        warn(issues, `${gp}.headers`, 'Files use table mode (columns) but group has no headers array');
      }
    }
  });
}

function validateCollapsible(issues, sec, path) {
  if (!nonEmpty(sec.title)) {
    err(issues, `${path}.title`, 'Required string (collapsible header text)');
  }
  if (!nonEmpty(sec.content)) {
    err(issues, `${path}.content`, 'Required string (collapsible body content)');
  }
  if (sec.open != null && typeof sec.open !== 'boolean') {
    warn(issues, `${path}.open`, `Expected boolean, got ${typeof sec.open}`);
  }
}

// ── Dispatch map ───────────────────────────────────────────────
const sectionValidators = {
  'hero':           validateHero,
  'markdown':       validateMarkdown,
  'callout':        validateCallout,
  'kpi-row':        validateKpiRow,
  'grid':           validateGrid,
  'card':           validateCard,
  'table':          validateTable,
  'pipeline':       validatePipeline,
  'mermaid':        validateMermaid,
  'file-inventory': validateFileInventory,
  'collapsible':    validateCollapsible,
};

// ── Top-level DATA validator ───────────────────────────────────
function validateData(data) {
  const issues = [];
  const p = 'DATA';

  // Top-level fields
  if (!nonEmpty(data.title))    err(issues, `${p}.title`, 'Required string (page heading)');
  if (!nonEmpty(data.subtitle)) warn(issues, `${p}.subtitle`, 'Missing subtitle — recommended for context');

  if (data.palette != null) {
    if (!isStr(data.palette)) {
      err(issues, `${p}.palette`, `Expected string, got ${typeof data.palette}`);
    } else if (!VALID_PALETTES.includes(data.palette)) {
      err(issues, `${p}.palette`,
        `Unknown palette "${data.palette}". Valid: ${VALID_PALETTES.join(', ')}`);
    }
  }

  // Sections array
  if (!isArr(data.sections)) {
    err(issues, `${p}.sections`, 'Required array of section objects');
    return issues;
  }
  if (data.sections.length === 0) {
    warn(issues, `${p}.sections`, 'Empty sections array — page will be blank');
    return issues;
  }

  // Validate each section
  const seenIds = new Set();
  data.sections.forEach((sec, i) => {
    const sp = `sections[${i}]`;
    if (!isObj(sec)) {
      err(issues, sp, 'Each section must be an object');
      return;
    }

    // type is required
    if (!nonEmpty(sec.type)) {
      err(issues, `${sp}.type`, 'Required — must be one of: ' + VALID_TYPES.join(', '));
      return;
    }
    if (!VALID_TYPES.includes(sec.type)) {
      err(issues, `${sp}.type`,
        `Unknown section type "${sec.type}". Valid: ${VALID_TYPES.join(', ')}`);
      return;
    }

    // id uniqueness
    if (sec.id != null) {
      if (!isStr(sec.id)) {
        warn(issues, `${sp}.id`, `Expected string, got ${typeof sec.id}`);
      } else if (seenIds.has(sec.id)) {
        err(issues, `${sp}.id`, `Duplicate section id "${sec.id}" — IDs must be unique`);
      } else {
        seenIds.add(sec.id);
      }
    }

    // Dispatch to type-specific validator
    const validator = sectionValidators[sec.type];
    if (validator) validator(issues, sec, sp);
  });

  // TOC validation: if data.toc exists, check references
  if (isArr(data.toc)) {
    data.toc.forEach((entry, i) => {
      const tp = `toc[${i}]`;
      if (!isObj(entry)) { err(issues, tp, 'Each TOC entry must be an object'); return; }
      if (!nonEmpty(entry.id))    err(issues, `${tp}.id`, 'Required string (anchor ID)');
      if (!nonEmpty(entry.label)) err(issues, `${tp}.label`, 'Required string (display text)');
      if (nonEmpty(entry.id) && !seenIds.has(entry.id)) {
        warn(issues, `${tp}.id`, `TOC references id "${entry.id}" but no section has that id`);
      }
    });
  }

  // Cross-section checks
  const heroCount = data.sections.filter(s => s.type === 'hero').length;
  if (heroCount === 0) {
    warn(issues, p, 'No hero section found — recommended as the first section for overview/KPIs');
  }
  if (heroCount > 1) {
    warn(issues, p, `${heroCount} hero sections found — typically only one hero is needed`);
  }

  return issues;
}

// ── Template integrity checks ──────────────────────────────────
function validateTemplate(html) {
  const issues = [];
  const p = 'template';

  // Must have the render engine
  if (!/function\s+renderPage\s*\(/.test(html)) {
    err(issues, p, 'Missing renderPage() function — template may be corrupted or incomplete');
  }

  // Must have palette support
  if (!/PALETTES/.test(html)) {
    err(issues, p, 'Missing PALETTES object — template won\'t support named palettes');
  }

  // Must have dark theme
  if (!/prefers-color-scheme:\s*dark/.test(html)) {
    err(issues, p, 'Missing dark theme (prefers-color-scheme: dark media query)');
  }

  // Must have marked.js for markdown rendering
  if (!/marked/i.test(html)) {
    warn(issues, p, 'No reference to marked.js — Markdown content won\'t render correctly');
  }

  // Mermaid support
  if (!/mermaid/i.test(html)) {
    warn(issues, p, 'No reference to mermaid — mermaid diagram sections won\'t render');
  }

  // Zoom controls
  if (!/zoom-controls|zoomIn|zoomOut/.test(html)) {
    warn(issues, p, 'No zoom control functions found — mermaid diagrams won\'t have zoom');
  }

  // Focus overlay
  if (!/focus-overlay/.test(html)) {
    warn(issues, p, 'No focus overlay element — mermaid focus mode won\'t work');
  }

  return issues;
}

// ── Extract DATA JSON from HTML ────────────────────────────────
function extractData(html) {
  // Match: const DATA = {...};
  // The JSON can span multiple lines. We find the start and then brace-match.
  const marker = 'const DATA =';
  const idx = html.indexOf(marker);
  if (idx === -1) return null;

  const afterMarker = html.substring(idx + marker.length).trimStart();
  if (afterMarker[0] !== '{') return null;

  // Brace-matching to extract the full JSON object
  let depth = 0;
  let inString = false;
  let escape = false;
  let end = -1;
  for (let i = 0; i < afterMarker.length; i++) {
    const ch = afterMarker[i];
    if (escape) { escape = false; continue; }
    if (ch === '\\' && inString) { escape = true; continue; }
    if (ch === '"' && !escape) { inString = !inString; continue; }
    if (inString) continue;
    if (ch === '{') depth++;
    if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
  }

  if (end === -1) return null;
  return afterMarker.substring(0, end);
}

// ── Format output ──────────────────────────────────────────────
function formatIssue(iss) {
  const icon = iss.level === 'error' ? red('✗') : yellow('⚠');
  const tag = iss.level === 'error' ? red('ERROR') : yellow('WARN');
  const loc = cyan(iss.path);
  return `  ${icon} ${tag}  ${loc}  ${iss.msg}`;
}

// ── Main ───────────────────────────────────────────────────────
const fileArgs = process.argv.slice(2).filter(a => !a.startsWith('--'));
const flags = process.argv.slice(2).filter(a => a.startsWith('--'));
const jsonOnly = flags.includes('--json');

if (fileArgs.length === 0) {
  console.log(bold('validate-diagram.mjs') + ' — Validate template-based HTML diagrams\n');
  console.log(`Usage: node ${basename(import.meta.url)} [options] <files or glob>\n`);
  console.log('Options:');
  console.log('  --json    Output issues as JSON array (for tooling)\n');
  console.log('Examples:');
  console.log('  node .agents/skills/visual-explainer/scripts/validate-diagram.mjs diagrams/*.html');
  console.log('  node .agents/skills/visual-explainer/scripts/validate-diagram.mjs diagrams/my-report.html');
  process.exit(1);
}

const files = expandArgs(fileArgs);
if (files.length === 0) {
  console.error(red('No files matched the given pattern(s).'));
  process.exit(1);
}

let totalPassed = 0;
let totalFailed = 0;
let totalWarnings = 0;
const allResults = [];

for (const file of files) {
  let html;
  try {
    html = readFileSync(file, 'utf-8');
  } catch (e) {
    console.error(red(`✗ ${basename(file)}`) + ` — Could not read: ${e.message}`);
    totalFailed++;
    allResults.push({ file: basename(file), mode: 'unreadable', errors: 1, warnings: 0, issues: [] });
    continue;
  }

  // Detect mode: template-based (has const DATA) or legacy
  const jsonStr = extractData(html);
  const isTemplate = jsonStr !== null;

  if (!isTemplate) {
    // Legacy diagram — just report that it's not template-based
    console.log(dim(`⊘ ${basename(file)}`) + dim(' [legacy — not template-based, skipping]'));
    allResults.push({ file: basename(file), mode: 'legacy', errors: 0, warnings: 0, issues: [] });
    continue;
  }

  // Parse JSON
  let data;
  try {
    data = JSON.parse(jsonStr);
  } catch (e) {
    console.log(red(`✗ ${basename(file)}`) + dim(' [template]'));
    const parseMsg = `Invalid JSON in DATA object: ${e.message}`;
    console.log(formatIssue({ level: 'error', path: 'DATA', msg: parseMsg }));
    totalFailed++;
    allResults.push({ file: basename(file), mode: 'template', errors: 1, warnings: 0, issues: [{ level: 'error', path: 'DATA', msg: parseMsg }] });
    continue;
  }

  // Validate DATA payload + template integrity
  const issues = [
    ...validateData(data),
    ...validateTemplate(html),
  ];

  const errors = issues.filter(i => i.level === 'error');
  const warnings = issues.filter(i => i.level === 'warn');

  if (errors.length === 0 && warnings.length === 0) {
    console.log(green(`✓ ${basename(file)}`) +
      dim(` [template] `) +
      dim(`${data.sections.length} sections`) +
      (data.palette ? dim(` · palette: ${data.palette}`) : ''));
    totalPassed++;
  } else {
    const icon = errors.length > 0 ? red('✗') : yellow('⚠');
    const counts = [];
    if (errors.length > 0) counts.push(red(`${errors.length} error${errors.length > 1 ? 's' : ''}`));
    if (warnings.length > 0) counts.push(yellow(`${warnings.length} warning${warnings.length > 1 ? 's' : ''}`));
    console.log(`${icon} ${basename(file)}` + dim(' [template]') + `  ${counts.join(', ')}`);

    // Print errors first, then warnings
    for (const iss of errors) console.log(formatIssue(iss));
    for (const iss of warnings) console.log(formatIssue(iss));

    if (errors.length > 0) totalFailed++;
    else totalPassed++;  // warnings-only still counts as passed
    totalWarnings += warnings.length;
  }

  allResults.push({
    file: basename(file),
    mode: 'template',
    errors: errors.length,
    warnings: warnings.length,
    issues
  });
}

// ── Summary ────────────────────────────────────────────────────
console.log();
console.log(bold('━━━ Summary ━━━'));
for (const r of allResults) {
  if (r.mode === 'legacy') {
    console.log(`  ${dim('⊘')} ${r.file} ${dim('[legacy]')}`);
  } else if (r.mode === 'unreadable') {
    console.log(`  ${red('✗')} ${r.file} ${dim('[unreadable]')}`);
  } else if (r.errors === 0 && r.warnings === 0) {
    console.log(`  ${green('✓')} ${r.file}`);
  } else if (r.errors === 0) {
    console.log(`  ${yellow('⚠')} ${r.file} ${yellow(`${r.warnings} warning${r.warnings > 1 ? 's' : ''}`)}`);
  } else {
    console.log(`  ${red('✗')} ${r.file} ${red(`${r.errors} error${r.errors > 1 ? 's' : ''}`)}${r.warnings > 0 ? ` ${yellow(`${r.warnings} warning${r.warnings > 1 ? 's' : ''}`)}` : ''}`);
  }
}
console.log();
if (totalPassed > 0)   console.log(green(`✓ ${totalPassed} passed`));
if (totalFailed > 0)   console.log(red(`✗ ${totalFailed} failed`));
if (totalWarnings > 0) console.log(yellow(`⚠ ${totalWarnings} warning${totalWarnings > 1 ? 's' : ''}`));
const legacy = allResults.filter(r => r.mode === 'legacy').length;
if (legacy > 0) console.log(dim(`⊘ ${legacy} legacy (skipped)`));

// JSON output for tooling
if (jsonOnly) {
  console.log('\n' + JSON.stringify(allResults, null, 2));
}

process.exit(totalFailed > 0 ? 1 : 0);
