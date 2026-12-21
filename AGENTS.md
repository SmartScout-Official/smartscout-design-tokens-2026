# SmartScout design rules for coding agents

**Updated: Dec 2026 · Version: v2026.12**

Grok Bot, Claude Code, and other coding agents must enforce these rules on every SmartScout UI, token, or Webflow change.

Read first:

- `DESIGN.md`
- `tokens/tokens.resolved.json`
- `tokens/tokens.css`
- `tokens/tokens.json`

## Source of truth

Figma (`2026 SmartScout Design System`, file `VFLgwrw3wXmMXPaoTxopzS`) → this GitHub repo → Webflow, Claude, and Grok Bot.

Do not invent values. Resolve tokens from `tokens/tokens.resolved.json` and implement with `tokens/tokens.css`.

## Locked rules

**Colour.** No black (`#121212` / `#1E1E1E`) for non-text UI controls or outlines. Use `purple/800` (`#2C1A5F`) on light mode. `border/inverse` Light = `purple/800`, Dark = `#FFFFFF`. Dark dividers use `white/25`. Dark logo uses `purple/450` (`#8257FD`). Tags use semantic `tag/on-base` and `tag/on-sunken`. Chart series 1–7 order: Purple, Coral/Red, Lime, Sky, Amber, Magenta, Mint, with `400` fills and `700` light ink (`chart/1-ink`–`7-ink`). Rare `accent/Neon` (`#D6F26B`) spotlight, dark mode only.

**Typography.** Poppins Medium across ALL display sizes (18–96px), never SemiBold or Bold. Inter for body. JetBrains Mono Medium uppercase, never IBM Plex Mono.

**Corner radii.** Strictly 5 tokens: `0`, `3px`, `5px`, `10px` MAX for rectangular boxes, `9999px` pills/tags only. Never > 10px on any rectangular box. `15px` and `20px` are retired.

**Lines and dividers.** Universal `1.5px` top or left borders only (tables only exception), square ends. `2px` reserved strictly for light-mode optical button outlines and article link underlines.

**Buttons and links.** 36px height, 8px 14px padding, 5px radius, Inter SemiBold 14px ALL CAPS. Exact square arrow SVG only when opening a new tab. Optical compensation: 2px light / 1.5px dark outlines, 2px light / 3px dark split-arrow gap. Primary Purple / Dark CTA White + Neon arrow / Outline Invert (`purple/800` light / `#FFFFFF` dark).

Run `npm run validate` after token edits.
