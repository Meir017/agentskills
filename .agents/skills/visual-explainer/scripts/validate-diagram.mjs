#!/usr/bin/env node
/**
 * validate-diagram.mjs — Validates HTML diagram files against the library-report
 * and service-report contracts, plus base checks that apply to all diagram types.
 * Usage: node .agents/skills/visual-explainer/scripts/validate-diagram.mjs [--type=library|service|diagram|auto] <files or glob>
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, basename, join } from 'node:path';

// ── Colors (ANSI) ──────────────────────────────────────────────
const green = (s) => `\x1b[32m${s}\x1b[0m`;
const red = (s) => `\x1b[31m${s}\x1b[0m`;
const dim = (s) => `\x1b[2m${s}\x1b[0m`;
const bold = (s) => `\x1b[1m${s}\x1b[0m`;

// ── Constants ──────────────────────────────────────────────────
const LIBRARY_SECTION_IDS = [
  'overview', 'architecture', 'components',
  'code-sample', 'design-principles', 'alternatives', 'file-inventory'
];

const SERVICE_SECTION_IDS = [
  'overview', 'request-flow', 'endpoints', 'middleware',
  'code-sample', 'configuration', 'file-inventory'
];

const REQUIRED_CSS_VARS = [
  '--font-body', '--font-mono',
  '--bg', '--surface', '--surface-elevated',
  '--border', '--border-bright',
  '--text', '--text-dim',
  '--accent', '--accent-dim',
  '--green', '--green-dim',
  '--red', '--red-dim',
  '--orange', '--orange-dim'
];

const BASE_CSS_VARS = [
  '--font-body', '--font-mono',
  '--bg', '--surface',
  '--border', '--border-bright',
  '--text', '--text-dim',
  '--accent', '--accent-dim'
];

// ── Glob expansion (simple Windows-compatible) ─────────────────
function expandArgs(args) {
  const files = [];
  for (const arg of args) {
    if (arg.includes('*') || arg.includes('?')) {
      // Simple glob: split into dir + pattern
      const sep = arg.lastIndexOf('\\') !== -1 ? '\\' : '/';
      const lastSep = Math.max(arg.lastIndexOf('\\'), arg.lastIndexOf('/'));
      const dir = lastSep >= 0 ? arg.substring(0, lastSep) : '.';
      const pattern = lastSep >= 0 ? arg.substring(lastSep + 1) : arg;
      // Convert glob pattern to regex
      const regexStr = '^' + pattern
        .replace(/\./g, '\\.')
        .replace(/\*/g, '.*')
        .replace(/\?/g, '.') + '$';
      const regex = new RegExp(regexStr, 'i');
      try {
        const entries = readdirSync(resolve(dir));
        for (const entry of entries) {
          if (regex.test(entry)) {
            const full = resolve(dir, entry);
            try {
              if (statSync(full).isFile()) files.push(full);
            } catch { /* skip */ }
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

// ── Validators ─────────────────────────────────────────────────

function checkRequiredSections(html, sectionIds) {
  const issues = [];
  for (const id of sectionIds) {
    // Match id="..." on any element
    const pattern = new RegExp(`id=["']${id}["']`, 'i');
    if (!pattern.test(html)) {
      issues.push(`Missing required section id="${id}"`);
    }
  }
  return issues;
}

function checkSidebarTOC(html, sectionIds) {
  const issues = [];
  // Check for <nav class="toc"> (class may contain other classes too)
  const navMatch = html.match(/<nav[^>]*class=["'][^"']*\btoc\b[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i);
  if (!navMatch) {
    issues.push('Missing <nav class="toc"> element for sidebar TOC');
    return issues;
  }
  const navContent = navMatch[1];
  // Check that TOC links reference the required section IDs
  for (const id of sectionIds) {
    const linkPattern = new RegExp(`href=["']#${id}["']`, 'i');
    if (!linkPattern.test(navContent)) {
      issues.push(`TOC missing link to #${id}`);
    }
  }
  return issues;
}

function checkCSSVariables(html) {
  const issues = [];
  // Extract :root block(s) from <style> — grab the first one (light theme)
  // We look for :root { ... } but need to handle nested braces
  const rootMatch = html.match(/:root\s*\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/);
  if (!rootMatch) {
    issues.push('No :root CSS block found');
    return issues;
  }
  const rootBlock = rootMatch[1];
  for (const v of REQUIRED_CSS_VARS) {
    // Check the variable is defined (not just referenced)
    const varPattern = new RegExp(`${v.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\s*:`);
    if (!varPattern.test(rootBlock)) {
      issues.push(`Missing CSS variable: ${v}`);
    }
  }
  return issues;
}

function checkDarkTheme(html) {
  if (!/prefers-color-scheme:\s*dark/.test(html)) {
    return ['Missing dark theme support (no prefers-color-scheme: dark media query)'];
  }
  return [];
}

function checkMonacoEditor(html) {
  // Only required if #code-sample section exists
  const hasCodeSample = /id=["']code-sample["']/i.test(html);
  if (!hasCodeSample) return [];

  const hasMonacoContainer = /monaco-editor/i.test(html);
  const hasMonacoScript = /monaco/i.test(html);
  if (!hasMonacoContainer && !hasMonacoScript) {
    return ['#code-sample section exists but no Monaco Editor container or script reference found'];
  }
  return [];
}

function checkVSCodeLinks(html) {
  if (!/href=["']vscode:\/\/file\//i.test(html)) {
    return ['No VS Code file links found (expected <a href="vscode://file/...">)'];
  }
  return [];
}

function checkMermaidZoom(html) {
  // Only check if mermaid diagrams exist
  const hasMermaid = /<pre[^>]*class=["'][^"']*\bmermaid\b/i.test(html);
  if (!hasMermaid) return [];

  // Look for zoom controls: buttons with zoom-related class, aria-label, or text
  const hasZoomControls =
    /zoom/i.test(html) && (
      /class=["'][^"']*zoom/i.test(html) ||
      /aria-label=["'][^"']*zoom/i.test(html) ||
      /id=["'][^"']*zoom/i.test(html) ||
      /data-[^=]*zoom/i.test(html) ||
      /<button[^>]*>[^<]*[\+\-][^<]*<\/button>/i.test(html)
    );

  if (!hasZoomControls) {
    return ['Mermaid diagrams found but no zoom controls detected'];
  }
  return [];
}

function checkNoNodeCSS(html) {
  const issues = [];
  // Extract all <style> blocks
  const styleBlocks = [];
  const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let m;
  while ((m = styleRegex.exec(html)) !== null) {
    styleBlocks.push(m[1]);
  }

  for (const block of styleBlocks) {
    // Find CSS rules targeting .node that are NOT scoped under .mermaid
    // Split into individual rules (roughly by looking at selectors before {)
    const ruleRegex = /([^{}]+)\{[^}]*\}/g;
    let rule;
    while ((rule = ruleRegex.exec(block)) !== null) {
      const selector = rule[1].trim();
      // Check if selector contains .node as an exact class (not .node-list, .node-card, etc.)
      if (/\.node(?![-\w])/.test(selector)) {
        // Check if it's scoped under .mermaid
        if (!/\.mermaid/.test(selector)) {
          issues.push(`CSS rule targets .node without .mermaid scope: "${selector.substring(0, 80)}"`);
          break; // One report is enough
        }
      }
    }
  }
  return issues;
}

function checkBaseCSS(html) {
  const issues = [];
  const rootMatch = html.match(/:root\s*\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/);
  if (!rootMatch) {
    issues.push('No :root CSS block found');
    return issues;
  }
  const rootBlock = rootMatch[1];
  for (const v of BASE_CSS_VARS) {
    const varPattern = new RegExp(`${v.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\s*:`);
    if (!varPattern.test(rootBlock)) {
      issues.push(`Missing base CSS variable: ${v}`);
    }
  }
  return issues;
}

function checkVeAnimateClass(html) {
  const issues = [];
  // Extract all <style> blocks
  const styleBlocks = [];
  const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let m;
  while ((m = styleRegex.exec(html)) !== null) {
    styleBlocks.push(m[1]);
  }
  const allStyles = styleBlocks.join('\n');

  if (!/\.ve-animate\s*\{|\.ve-animate\{/.test(allStyles)) {
    issues.push('Missing .ve-animate CSS class definition');
  }

  // Warn about old class names used as animation selectors
  if (/\.animate\s*[\{,]/.test(allStyles) && !/\.ve-animate/.test(allStyles.split(/\.animate\s*[\{,]/)[0] || '')) {
    // Check for bare .animate that is not .ve-animate
    const bareAnimatePattern = /(?<!\w)\.animate\s*[\{,]/g;
    let match;
    while ((match = bareAnimatePattern.exec(allStyles)) !== null) {
      const before = allStyles.substring(Math.max(0, match.index - 3), match.index);
      if (!/ve-/.test(before)) {
        issues.push('Found old .animate class — should be .ve-animate');
        break;
      }
    }
  }

  if (/\.ve-section\s*[\{,]/.test(allStyles)) {
    issues.push('Found old .ve-section class used as animation selector');
  }

  return issues;
}

function checkFocusOverlay(html) {
  const hasMermaid = /<pre[^>]*class=["'][^"']*\bmermaid\b/i.test(html);
  if (!hasMermaid) return [];

  const issues = [];

  if (!/id=["']focus-overlay["']/i.test(html) && !/class=["'][^"']*\bfocus-overlay\b/i.test(html)) {
    issues.push('Mermaid diagrams found but no focus overlay element detected (expected id="focus-overlay" or class="focus-overlay")');
    return issues;
  }
  if (!/id=["']focus-canvas["']/i.test(html)) {
    issues.push('Focus overlay found but missing focus-canvas element (expected id="focus-canvas" for fullscreen zoom/pan)');
  }
  if (!/focus-toolbar/i.test(html)) {
    issues.push('Focus overlay found but missing .focus-toolbar with zoom controls (+/−/fit/close)');
  }

  // Check for known bad CSS patterns that cause layout bugs
  if (/\.focus-canvas\s*\{[^}]*width:\s*100%/i.test(html)) {
    issues.push('focus-canvas uses width:100% — must use "position:absolute; inset:0; bottom:48px" to leave room for toolbar');
  }
  if (/\.focus-toolbar\s*\{[^}]*[^-]top:\s*\d+px/i.test(html)) {
    issues.push('focus-toolbar uses top positioning — must use "bottom:0; left:0; right:0" for centered bottom bar');
  }
  // Check that both .active and .is-active selectors exist
  if (!/\.focus-overlay\.active\b/.test(html) && !/\.focus-overlay\.is-active\b/.test(html)) {
    issues.push('focus-overlay missing .active/.is-active display:block selectors');
  }
  // Check for _openFocusSvg helper (prevents inline clone logic that diverges)
  if (/_openFocusSvg/.test(html) === false && /focusDiagram/.test(html)) {
    issues.push('focusDiagram exists but _openFocusSvg helper is missing — use shared helper to prevent divergence');
  }

  return issues;
}

function checkMermaidInner(html) {
  const hasMermaid = /<pre[^>]*class=["'][^"']*\bmermaid\b/i.test(html);
  if (!hasMermaid) return [];

  if (!/mermaid-inner/i.test(html)) {
    return ['Mermaid diagrams found but no .mermaid-inner wrapper detected'];
  }
  return [];
}

function checkEndpointsTable(html) {
  const match = html.match(/id=["']endpoints["']/i);
  if (!match) return [];
  const afterSection = html.substring(match.index, match.index + 500);
  if (!/<table/i.test(afterSection)) {
    return ['#endpoints section exists but no <table> element found nearby'];
  }
  return [];
}

function checkMiddlewarePipeline(html) {
  const match = html.match(/id=["']middleware["']/i);
  if (!match) return [];
  const afterSection = html.substring(match.index, match.index + 1500);
  if (!/pipeline/i.test(afterSection)) {
    return ['#middleware section exists but no pipeline-related content found nearby'];
  }
  return [];
}

// ── Main ───────────────────────────────────────────────────────

const rawArgs = process.argv.slice(2);

// Parse --type flag
let typeFlag = 'auto';
const fileArgs = [];
for (const arg of rawArgs) {
  const typeMatch = arg.match(/^--type=(library|service|report|diagram|table|auto)$/i);
  if (typeMatch) {
    typeFlag = typeMatch[1].toLowerCase();
    // Backward compatibility: treat 'report' as 'library'
    if (typeFlag === 'report') typeFlag = 'library';
  } else {
    fileArgs.push(arg);
  }
}

if (fileArgs.length === 0) {
  console.log(`Usage: node ${basename(import.meta.url)} [--type=library|service|diagram|auto] <files or glob>`);
  console.log(`Example: node .agents/skills/visual-explainer/scripts/validate-diagram.mjs --type=auto diagrams/*.html`);
  process.exit(1);
}

const files = expandArgs(fileArgs);
if (files.length === 0) {
  console.error(red('No files matched the given pattern(s).'));
  process.exit(1);
}

function detectType(html) {
  if (typeFlag !== 'auto') return typeFlag;
  // Check for service-specific IDs first (since 'overview' is shared)
  const serviceIds = ['endpoints', 'request-flow', 'middleware'];
  for (const id of serviceIds) {
    if (new RegExp(`id=["']${id}["']`, 'i').test(html)) return 'service';
  }
  // Check for library-specific IDs
  const libraryIds = ['architecture', 'components', 'alternatives'];
  for (const id of libraryIds) {
    if (new RegExp(`id=["']${id}["']`, 'i').test(html)) return 'library';
  }
  return 'diagram';
}

let passed = 0;
let failed = 0;
const fileSummaries = [];

for (const file of files) {
  let html;
  try {
    html = readFileSync(file, 'utf-8');
  } catch (e) {
    console.error(red(`✗ ${basename(file)}`));
    console.error(`  Could not read file: ${e.message}`);
    failed++;
    fileSummaries.push({ name: basename(file), type: '?', ok: false });
    continue;
  }

  const resolvedType = detectType(html);

  // Base checks (all diagram types)
  const allIssues = [
    ...checkBaseCSS(html),
    ...checkDarkTheme(html),
    ...checkNoNodeCSS(html),
    ...checkVeAnimateClass(html),
    ...checkFocusOverlay(html),
    ...checkMermaidInner(html),
  ];

  // Library-specific checks
  if (resolvedType === 'library') {
    allIssues.push(
      ...checkRequiredSections(html, LIBRARY_SECTION_IDS),
      ...checkSidebarTOC(html, LIBRARY_SECTION_IDS),
      ...checkCSSVariables(html),
      ...checkMonacoEditor(html),
      ...checkVSCodeLinks(html),
      ...checkMermaidZoom(html),
    );
  }

  // Service-specific checks
  if (resolvedType === 'service') {
    allIssues.push(
      ...checkRequiredSections(html, SERVICE_SECTION_IDS),
      ...checkSidebarTOC(html, SERVICE_SECTION_IDS),
      ...checkCSSVariables(html),
      ...checkMonacoEditor(html),
      ...checkVSCodeLinks(html),
      ...checkMermaidZoom(html),
      ...checkEndpointsTable(html),
      ...checkMiddlewarePipeline(html),
    );
  }

  if (allIssues.length === 0) {
    console.log(green(`✓ ${basename(file)}`) + dim(` [${resolvedType}]`));
    passed++;
    fileSummaries.push({ name: basename(file), type: resolvedType, ok: true });
  } else {
    console.log(red(`✗ ${basename(file)}`) + dim(` [${resolvedType}]`));
    for (const issue of allIssues) {
      console.log(`  ${dim('→')} ${issue}`);
    }
    failed++;
    fileSummaries.push({ name: basename(file), type: resolvedType, ok: false });
  }
}

// ── Summary ────────────────────────────────────────────────────
console.log();
console.log(bold('━━━ Summary ━━━'));
for (const f of fileSummaries) {
  const icon = f.ok ? green('✓') : red('✗');
  console.log(`  ${icon} ${f.name} ${dim(`[${f.type}]`)}`);
}
console.log();
if (passed > 0) console.log(green(`✓ ${passed} passed`));
if (failed > 0) console.log(red(`✗ ${failed} failed`));

process.exit(failed > 0 ? 1 : 0);
