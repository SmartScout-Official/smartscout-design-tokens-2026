# SmartScout design tokens (2026)

**Updated: Dec 2026 · Version: v2026.12**

Distribution layer for the **2026 SmartScout Design System**.

**Source of truth:** Figma (`2026 SmartScout Design System`, file `VFLgwrw3wXmMXPaoTxopzS`) → this GitHub repo → Webflow, Claude, and Grok Bot.

Nobody authors tokens here. Values change in Figma, then land in this repo.

## What is in this repo

| Path | What it is |
| --- | --- |
| `DESIGN.md` | Authoritative 2026 spec: colour, type, radius, components, content, motion |
| `tokens/tokens.json` | W3C DTCG export. Aliases kept. 168 variables, 24 text styles, 10 effect styles, 4 paint styles |
| `tokens/tokens.resolved.json` | Fully resolved Light and Dark values, with alias traces |
| `tokens/tokens.css` | CSS custom properties. Light `:root` / `[data-theme="light"]`, Dark `[data-theme="dark"]` / `.theme-dark` |
| `CLAUDE.md` | Locked rules for Claude |
| `AGENTS.md` | Locked rules for Grok Bot and other coding agents |
| `scripts/validate.mjs` | Zero-dependency token checks (`npm run validate`) |
| `dist/` | Generated companion output. Do not edit by hand |

## Figma ↔ GitHub sync

1. Change the value in the Figma file `2026 SmartScout Design System`.
2. Export `tokens.json`, `tokens.resolved.json`, and `tokens.css`.
3. Update those files under `tokens/`, and refresh `DESIGN.md` if a rule changed.
4. Run `npm run validate` and `npm run build`.
5. Open a pull request. After merge, pin Webflow and agents to the new release tag.

## Webflow

Link the published CSS from **Site Settings → Custom Code → Head**. Pin jsDelivr to a GitHub release tag so production does not float on `main`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SmartScout-Official/smartscout-design-tokens-2026@v2026.12/tokens/tokens.css">
```

Then use the custom properties in Webflow styles, for example `var(--surface-page)`, `var(--text-primary)`, `var(--brand-solid)`, `var(--border-inverse)`.

Dark mode is a page-level switch. Set it on the Webflow body or another page wrapper, never on a nested component:

```html
<body data-theme="dark">
```

or

```html
<body class="theme-dark">
```

Light is the default. `[data-theme="light"]` is also available if a subtree needs to reset.

## Claude and Grok Bot

**Claude Projects / Claude Code.** Add this repository as project knowledge, or clone it and keep `CLAUDE.md` at the repo root. Claude reads `CLAUDE.md` automatically and must follow `DESIGN.md`, `tokens/tokens.resolved.json`, and `tokens/tokens.css`.

**Grok Bot.** Connect or clone `SmartScout-Official/smartscout-design-tokens-2026`. Grok Bot reads `AGENTS.md` plus `DESIGN.md` and the token files, then applies the locked colour, type, radius, line, and button rules.

After a refresh, point both tools at the new commit or release tag so they do not keep a stale copy.

## Validate

```bash
npm run validate
```

This checks that both JSON files parse, semantic aliases resolve, radius stays on the five allowed values, `border/inverse` Light is `#2C1A5F`, all chart and ink tokens exist, and `tokens.css` has the theme selectors with balanced braces.
