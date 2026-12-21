# SmartScout Design System

**Updated: Dec 2026 · Version: v2026.12**

**Source of truth:** Figma library `2026 SmartScout Design System` (file key `VFLgwrw3wXmMXPaoTxopzS`)
**This document generated:** 21 December 2026, read directly from the live file after the Steps 1–4 system refresh
**Contents:** 168 variables across 8 collections · 24 text styles · 10 effect styles · 4 gradient styles · 9 component sets, 75 variants
**Token files:** `tokens/tokens.json` (W3C DTCG, aliases kept) · `tokens/tokens.resolved.json` (fully resolved Light and Dark values) · `tokens/tokens.css` (CSS custom properties for the web and Webflow)

Agents implementing SmartScout UI must also follow `CLAUDE.md` and `AGENTS.md`.

> **What changed in the December refresh (Steps 1–4).** New primitives `purple/450` and `white/25`.
> New semantic tokens: `tag/on-base-bg`, `tag/on-base-text`, `tag/on-sunken-bg`, `tag/on-sunken-text`,
> and `chart/1-ink` to `chart/7-ink`. Chart series reordered. Dark `brand/logo-on-dark` now aliases
> `purple/450`. `border/inverse` Light is now `purple/800`. Radius is capped at 10 (`lg` 15 and `xl` 20
> retired). Button and hover specs locked in Step 3. Badge, Progress/Bar, Link and outline buttons
> re-bound in Step 4.

Anything in here was read out of Figma, not recalled. Where a rule exists only as a convention
rather than as a token, it says so.

---

## 1. What SmartScout is

A B2B Amazon market intelligence SaaS platform. Sellers, brands and agencies use it to find
products, analyse competitors and track market share. Two surfaces: a marketing website and a
data-dense web app full of tables, charts and metrics. The audience is professional and
data-literate.

**Tone:** confident, precise, calm. Not playful, not startup-cute, not enterprise-stuffy.

**What we are aiming for visually:** competence, not luxury. Dense information handled well, easy to
scan, nothing decorative, numbers you can trust. The goal is that the system reads as *organised*
rather than *expensive*. Someone paying for a subscription should see that we have our act together.

---

## 2. The rules that matter most

These rules carry more weight than anything else in this document.

**1. Purple `#7531FB` is the brand, and the whole ramp is hue-locked to OKLCH 289.11.** Never invent
a purple. Take a step from the ramp. A purple that misses the line reads as a mistake next to the
ones that don't, even when nobody can say why.

**2. Surfaces are tinted; greys are pure.** Page backgrounds are `purple/15` and `purple/25`, which
are near-white with a cool cast. Text and borders come from the neutral ramp, which is zero-chroma.
Do not swap these roles.

**3. Pure `#FFFFFF` is never a page background.** White is for cards sitting on the tinted page. That
contrast is a signature of the brand. There is deliberately no near-white grey below `neutral/25`,
because the tinted purples own that job.

**4. Light and dark are modes of one design, not two designs.** Every semantic token carries both
values. Set the mode on a page-level frame and everything nested inherits it. **Never set a mode on a
component or an instance.** That is the single failure mode of this architecture.

**5. Buttons follow the locked Step 3 specs.** 36px height, 8×14 padding, 5px radius, Inter SemiBold
14px ALL CAPS. Primary is Purple. Dark CTA is White, with a Neon arrow on hover in dark mode only.
Outline Invert uses `border/inverse`: `purple/800` (`#2C1A5F`) in light, `#FFFFFF` in dark. Hover,
pressed, optical stroke, and split-arrow values are in 7.1.

**6. Poppins is Medium 500 only.** Every heading and display style is Poppins Medium, 18 to 96px.

**7. Corner radius is 3, 5 or 10px, or a full pill.** 3 for inner elements, 5 for outer elements and
buttons, 10 as the largest box radius, 9999 (pill) only for pills, tags and fully round elements.
There is no 15 or 20.

**8. Structural lines are 1.5px and sit on the top or left edge only.** Never a full box outline for a
structural divider or accent line.

**9. Outlines are `purple/800` in light mode and white in dark mode.** That is the `border/inverse`
token. Never use `#121212` or `#1E1E1E` for non-text UI controls or outlines.

**10. No black for non-text UI controls.** `#121212` and `#1E1E1E` are text and surface greys. Dark
dividers use `white/25`. The dark logo uses `purple/450` (`#8257FD`). Tags use `tag/on-base` and
`tag/on-sunken`. Chart series 1–7 stay in order. `accent/Neon` (`#D6F26B`) is a rare dark-mode
spotlight.

---

## 3. Colour

### 3.1 Purple ramp (15 steps, hue-locked to OKLCH 289.11)

| Token | Hex | Role |
| --- | --- | --- |
| `purple/15` | #FBFBFF | Off-white page base |
| `purple/25` | #F2F3FB | Cool secondary surface |
| `purple/50` | #EDECFF | |
| `purple/100` | #E0DDFF | Brand subtle chip |
| `purple/200` | #CCC6FF | Brand emphasis chip |
| `purple/300` | #B7A4FF | **Locked brand value.** Hover/pressed lightening step |
| `purple/400` | #9174FF | Dark-mode brand primary, chart series 1 |
| `purple/450` | #8257FD | **New in refresh.** Perceptual midpoint of 400 and 500; target of Dark `brand/logo-on-dark` (see 3.6) |
| `brand/logo-on-dark` | #8257FD | Primitive kept for continuity; same value as `purple/450` (see 3.6) |
| `purple/500` | #7531FB | **BRAND PRIMARY. Locked.** |
| `purple/600` | #5C23CA | Focus ring, content on tinted chips |
| `purple/700` | #441F94 | |
| `purple/800` | #2C1A5F | Dark sunken surface |
| `purple/850` | #211647 | True midpoint of 800 and 900 |
| `purple/900` | #1A1030 | **Locked brand value.** Dark page |

**Documented hue-lock exceptions, all deliberate:** `purple/300` is 3.6° off the line, `purple/15` is
2.8° off, `purple/25` is 8.6° off, and the `#2300BF` used in two glow shadows is 18.6° off. Nothing
else deviates.

### 3.2 Neutral ramp (15 steps, pure zero-chroma)

| Token | Hex | On white | Note |
| --- | --- | --- | --- |
| `neutral/25` | #F6F6F6 | 1.08:1 | Lightest. Card/panel fill on a tinted page |
| `neutral/50` | #EDEDED | 1.17:1 | |
| `neutral/75` | #E5E5E5 | 1.26:1 | |
| `neutral/100` | #DEDEDE | 1.35:1 | Original brand grey |
| `neutral/150` | #D7D7D7 | 1.44:1 | |
| `neutral/200` | #D0D0D0 | 1.54:1 | Original brand grey |
| `neutral/250` | #C4C4C4 | 1.74:1 | |
| `neutral/300` | #B8B8B8 | 1.98:1 | |
| `neutral/400` | #9A9A9A | 2.81:1 | |
| `neutral/500` | #7D7D7D | 4.12:1 | First step usable for large text |
| `neutral/600` | #626262 | 6.10:1 | **First AA-safe step for body text** |
| `neutral/700` | #484848 | 9.15:1 | |
| `neutral/800` | #303030 | 13.20:1 | |
| `neutral/900` | #1E1E1E | 16.67:1 | Original brand grey |
| `neutral/950` | #121212 | 18.73:1 | |

**Why 25, 75, 150 and 250 exist.** The original ramp was unevenly spaced: the middle ran a consistent
0.093–0.097 lightness per step while 50 through 200 ran only 0.043–0.046 and then accelerated. That
is why it felt like it "got dark fast". The four added steps are true perceptual midpoints and bring
the light end to a steady 0.021–0.027 per step, giving seven usable background tiers above
`neutral/300` instead of four.

### 3.3 Secondary families

Seven families. Each has three steps: `100` is a 25% alpha tint that composites against whatever sits
behind it, `400` is the fill and series colour, `700` is text and outlines.

| Family | 100 | 400 | 700 |
| --- | --- | --- | --- |
| purple *(borrows from the main ramp)* | `purple/50` #EDECFF | `purple/400` #9174FF | `purple/700` #441F94 |
| red | #FF8B8D 25% | #FF8B8D | #973A3F |
| amber | #FFD858 25% | #FFD858 | #916700 |
| lime | #84A600 25% | #84A600 | #435500 |
| sky | #59D5FF 25% | #59D5FF | #007493 |
| magenta | #E869CE 25% | #E869CE | #860E6E |
| green | #61DFAD 25% | #61DFAD | #007B57 |

**Guarantee: any family's `700` clears 4.5:1 on that family's own `100` tint.** `amber/700`,
`sky/700` and `green/700` were darkened specifically to make that true. If you see #A17300, #008EB2
or #0F976C anywhere, those are the stale pre-fix values.

### 3.4 Semantic tokens (55, every one carries Light and Dark)

**Reach for a semantic token before a primitive.** `brand/solid`, not `purple/500`.

| Token | Light | Dark |
| --- | --- | --- |
| `surface/page` | purple/15 | purple/900 |
| `surface/sunken` | purple/25 | purple/800 |
| `surface/card` | White | neutral/900 |
| `surface/inverse` | neutral/950 | White |
| `text/primary` | neutral/900 | White |
| `text/secondary` | neutral/600 | neutral/200 |
| `text/muted` | neutral/500 | neutral/300 |
| `text/brand` | purple/500 | purple/400 |
| `text/on-inverse` | White | Black |
| `text/on-subtle` | purple/600 | purple/300 |
| `text/on-emphasis` | purple/600 | purple/100 |
| `border/subtle` | neutral/100 | neutral/800 |
| `border/default` | neutral/200 | neutral/700 |
| `border/inverse` | purple/800 (#2C1A5F) | White |
| `brand/solid` | purple/500 | purple/400 |
| `brand/on-solid` | White | White |
| `brand/subtle` | purple/100 | purple/700 |
| `brand/emphasis` | purple/200 | purple/600 |
| `brand/logo-on-dark` | purple/500 | purple/450 (#8257FD) |
| `accent/solid` | purple/500 | accent/Neon |
| `interaction/hover` | purple/400 | purple/300 |
| `interaction/pressed` | purple/300 | purple/200 |
| `interaction/focus` | purple/600 | accent/Neon |
| `interaction/disabled-surface` | neutral/50 | neutral/800 |
| `interaction/disabled-content` | neutral/500 | neutral/500 |

Plus 12 status tokens, 7 chart tokens and 7 chart ink tokens (section 4), and 4 tag tokens below.

**Tag tokens (new in refresh).** Use these for pills, badges and tags; pick the pair by the surface the tag sits on.

| Token | Light | Dark |
| --- | --- | --- |
| `tag/on-base-bg` | purple/100 | purple/600 |
| `tag/on-base-text` | purple/600 | purple/200 |
| `tag/on-sunken-bg` | purple/200 | purple/900 |
| `tag/on-sunken-text` | purple/700 | purple/200 |

**Watch:** in dark mode `tag/on-sunken-bg` is `purple/900`, the same as the dark page (`surface/page`),
so a sunken-surface tag on the dark page has no fill contrast. Use `tag/on-base-*` there, or check the
placement.

### 3.5 The neon

`accent/Neon` is **#D6F26B and is dark mode only. Zero exceptions.** Neon green anywhere in light
mode is off brand.

### 3.6 Two special-purpose values

**`white/25` (rgba(255,255,255,0.25), #FFFFFF40).** White at 25% opacity, in `Primitives`. For subtle
overlays and translucent strokes on dark or photographic surfaces.

**`brand/logo-on-dark` (#8257FD).** The logo mark on dark surfaces only. It is the perceptual midpoint
of `purple/400` and `purple/500` on the hue line. It exists because `purple/500` only reaches 2.53:1
on `purple/800`, which is murky; this reaches 3.33:1 there and 4.08:1 on `purple/900`. **Not a ramp
step and not a general-purpose purple.** The semantic token uses the standard brand purple in light
mode and `purple/450` (#8257FD) in dark. A primitive named `brand/logo-on-dark` with the same #8257FD
value is kept alongside `purple/450`.

**`red/negative-text` (#FF3F42).** Negative or declining values set **as text**. Scoped to `TEXT_FILL`
only, so it cannot appear in a fill or stroke picker. **3.37:1 on the light page, so it passes for
18px and up only.** For negative text below 18px use `red/700` (#973A3F, 6.80:1). Not a status
colour, not a chart series, never a fill.

---

## 4. Status and charts

### 4.1 Status

Four families, each with a solid, a background and a text colour.

| | solid | bg (both modes) | text Light | text Dark |
| --- | --- | --- | --- | --- |
| success | green/400 | green/100 | green/700 | green/400 |
| error | red/400 | red/100 | red/700 | red/400 |
| warning | amber/400 | amber/100 | amber/700 | amber/400 |
| info | sky/400 | sky/100 | sky/700 | sky/400 |

**The `-bg` tokens use the same alpha tint in both modes on purpose.** The tint composites: pale over
the light page, deep over the dark page. Do not flip it. Earlier the dark badges were flipped and ran
at 1.24–1.37:1, which was unreadable. Current: 4.51–5.61:1 light, 5.00–6.89:1 dark.

### 4.2 Chart series

**Seven series in a fixed order. Use them in order. Never skip.**

`chart/1` purple → `chart/2` red (coral) → `chart/3` lime → `chart/4` sky → `chart/5` amber →
`chart/6` magenta → `chart/7` green (mint)

*(Reordered in the December refresh. The previous order was purple, red, amber, lime, sky, magenta, green.)*

The order was computed to maximise the minimum perceptual separation between every pair already on
screen, tested under normal vision plus deuteranopia and protanopia. Reordering or cherry-picking
degrades legibility for colour-blind viewers.

Two to five series separate cleanly. Six is usable. **At seven, red and green become hard to
distinguish under deuteranopia (dE 0.055), so a seventh series needs a shape or a direct label.**

**Status colours are never reused for categorical data.** Green means success, red error, amber
warning, sky info. If green also means "category 3", the meaning collapses.

### 4.3 Chart ink (added in refresh)

Each series has an ink token for text, labels, lines and 1.5px strokes on filled marks. Light ink is the
family's `700`; dark ink is the family's `400`.

| Token | Light | Dark |
| --- | --- | --- |
| `chart/1-ink` | purple/700 | purple/400 |
| `chart/2-ink` | red/700 | red/400 |
| `chart/3-ink` | lime/700 | lime/400 |
| `chart/4-ink` | sky/700 | sky/400 |
| `chart/5-ink` | amber/700 | amber/400 |
| `chart/6-ink` | magenta/700 | magenta/400 |
| `chart/7-ink` | green/700 | green/400 |

### 4.4 Chart contrast on light surfaces

**Six of the seven chart colours fall below 3:1 against the light page background.** Amber 1.34:1,
green 1.61:1, sky 1.64:1, red 2.18:1, lime 2.74:1, magenta 2.77:1. Only purple passes at 3.31:1. Dark
mode is fine at 5.3–13.1:1.

Use the `chart/N-ink` tokens (4.3) for labels, lines and strokes on light
surfaces, and **label chart series directly rather than relying on colour alone.**

Two alternatives were tested and rejected: darkening the fills collapses colour-blind separation from
dE 0.055 to 0.015, and an unconstrained optimisation produces off-brand colours (a near-black red,
an electric magenta).

---

## 5. Typography

Three families, one job each.

| Family | Use | Weights |
| --- | --- | --- |
| **Poppins** | All headings and display | **Medium 500 only** |
| **Inter** | All body copy and UI | Regular, Semi Bold, Italic |
| **JetBrains Mono** | Numbers, metrics, labels, badges | Medium, UPPERCASE |

**Poppins is never bold and never regular.** Medium 500 at every size, no exceptions.

**Body copy is 14px, not 16.** `Inter/Body` at 14px with 140% line height is the default for
everything. 16px is a large-body variant used sparingly. This is a deliberate density choice for a
data-heavy product.

**Every number is JetBrains Mono Medium uppercase.** Metric values, revenue figures, ranks, percentages,
short labels. In a product full of numbers this is the strongest brand signal we have. Numbers set in
Inter are off brand. IBM Plex Mono is not part of this system.

**Poppins is Medium across every display size from 18px to 96px.** SemiBold and Bold Poppins are off
brand. Body copy is Inter.

### 5.1 The 24 text styles

| Style | Size | Line height | Tracking |
| --- | --- | --- | --- |
| `Poppins/XL Main Caption` | 96 | 110% | -4% |
| `Poppins/Large Caption` | 64 | 110% | -3% |
| `Poppins/Quote` | 58 | 110% | -2.5% |
| `Poppins/Medium Header` | 52 | 110% | -2% |
| `Poppins/Main Caption` | 40 | 115% | -1.5% |
| `Poppins/Large Body Header` | 28 | 120% | -1% |
| `Poppins/Sub Header` | 24 | 125% | -1% |
| `Poppins/Body Header` | 22 | 125% | -1% |
| `Poppins/Small Header` | 18 | 130% | -0.5% |
| `Inter/Body XL` | 20 | 140% | 0 |
| `Inter/Body L` + Semibold | 18 | 140% | 0 |
| `Inter/Body M` + Semibold + Italic | 16 | 140% | 0 |
| `Inter/Body` + Semibold + Italic | 14 | 140% | 0 |
| `Inter/Body S` + Semibold + Italic | 12 | 145% | 0 |
| `Inter/Body XS` | 10 | 145% | 0 |
| `JetBrains Mono/LARGE MONO` | 18 | 140% | 0, UPPER |
| `JetBrains Mono/MONO` | 14 | 140% | 0, UPPER |

**Headings tighten as they grow:** 110% at 96px through 130% at 18px. Body holds 140%, 145% below
12px. Never apply a body line height to a display size; a 96px headline at 140% breaks into
disconnected lines.

All 24 styles bind fontFamily, fontStyle and fontSize to variables. **Line height and letter spacing
are deliberately not bound**, because binding a FLOAT to lineHeight silently converts percent to
pixels, which freezes the ratio and stops it tracking the font size.

`fontSize/6` and `fontSize/8` exist in the Typography collection for web design use. No text style
uses them.

### 5.2 Responsive type: specified, not built

A full responsive scale exists as a specification but is **not implemented** in Figma. Building it
means adding Desktop / Tablet / Mobile modes to the Typography collection, which first requires
renaming the font size variables, since `fontSize/96` cannot equal 40 on mobile.

Shape of the scale: body barely moves (14px stays 14px), all the compression happens above 20px.
`XL Main Caption` goes 96 → 62 → 40. Also unresolved: `fontSize/18` is shared by
`Poppins/Small Header` and `Inter/Body L`, which breaks the moment the heading should shrink while
body holds.

---

## 6. Layout and space

### 6.1 Spacing scale (17 values)

`0, 2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 32, 50, 64, 80, 96, 120`

Not a strict mathematical scale. These are values chosen for real situations.

- **Components use 4, 8, 12.** These were added after an audit found the component library already
  using them 153 times with no token to express it.
- **Page layout uses 20, 25, 32, 50, 64, 96, 120.**
- **Section padding on desktop is 96 or 120.**

Near-duplicates worth knowing about: 4 and 5, 10 and 12, 30 and 32 all coexist. Components tend to
the first of each pair, page layouts to the second.

### 6.2 Radius

`none 0 · xs 3 · sm 5 · md 10 · full 9999`

Five tokens only. **Maximum radius on any box is 10px.** `lg` 15 and `xl` 20 were retired in the refresh.

- **3px (`xs`):** inner elements, badges and small chips.
- **5px (`sm`):** outer elements, buttons, inputs and cards.
- **10px (`md`):** the largest boxes and panels.
- **9999 (`full`):** pills, tags, progress tracks and fully round icon buttons only.

A nested element takes a smaller radius than its container where both are visible.

### 6.3 Stroke

`hairline 1 · default 1.5 · thick 2`

**Structural lines and dividers are universally 1.5px (`stroke/default`), placed on the top or left
edge only, with square ends.** Tables are the only exception. Do not draw them as a full outline
around a box.

`2px` (`stroke/thick`) is reserved strictly for light-mode optical button outlines and article link
underlines. Hairline `1px` remains a token, not the default structural line.

On dark surfaces, subtle dividers use `white/25`. Inputs and the header inset use `border/default`.
The outline button border is `border/inverse`: `purple/800` in light, white in dark.

### 6.4 Breakpoints

`mobile 390 · tablet 810 · desktop 1440 · wide 1920`

**Design at 1440.** All 22 page designs in the library are 1440 wide.

### 6.5 Observed layout patterns

Measured across the 22 real page designs in the library, not prescribed:

- Every artboard is **1440** wide.
- The most common gaps are **10** (2,651 uses), then 5, 25, 15.
- The most common radii are **5** (854) and **3** (684), then 10.
- **96** is the dominant section padding (328 uses).
- Median section height is **651px**.
- **Card treatment leans to a border rather than a shadow:** 156 bordered, 64 bordered with a shadow,
  21 shadow only. If you are unsure which to use, a hairline border with no shadow is the house
  default.

### 6.6 Elevation

| Style | Offset | Blur | Spread | Colour |
| --- | --- | --- | --- | --- |
| `shadow/sm` | 0, 2 | 10 | 0 | black 8% |
| `shadow/md` | 0, 4 | 25 | -2 | black 10% |
| `shadow/lg` | 0, 8 | 24 | -4 | black 12% |
| `shadow/xl` | 0, 16 | 48 | -8 | black 14% |
| `shadow/purple-sm` | 0, 0 | 25 | 0 | #B7A4FF 30% |
| `shadow/purple-md` | 0, 0 | 50 | 0 | #B7A4FF 50% |
| `shadow/purple-left` | -7, 7 | 50 | 0 | #B7A4FF 50% |
| `shadow/purple-right` | 7, 7 | 50 | 0 | #B7A4FF 50% |
| `shadow/purple-dark-sm` | 0, 0 | 25 | 0 | #2300BF 30% |
| `shadow/purple-dark-md` | 0, 0 | 50 | 0 | #2300BF 50% |

Neutral shadows are subtle. Purple glows are generous and **used sparingly, for brand moments and
hover emphasis, never as general elevation.**

Note: the four purple glows are **not** variable-bound. A bound colour supplies its own alpha and
overrides the effect's, so binding them would have forced 100% opacity. They will not track
`purple/300` if it ever changes.

### 6.7 Gradients

Four paint styles: `gradient/brand-hover`, `gradient/corner-glow`, `gradient/center-glow`,
`gradient/hover-outline`.

`gradient/brand-hover` remains a paint style: linear, 90°, `purple/500` → `purple/300`. Locked button
hover is the solid Step 3 shift in 7.1.

---

## 7. Components

Nine sets, 75 variants, all on the Components page.

| Set | Variants | Properties |
| --- | --- | --- |
| `Button` | 18 | Style (Primary, Outline, Inverse) × Arrow (True, False) × State (Default, Hover, Pressed) |
| `Badge` | 8 | Type (Page, Number, Default, Small) × Style (Subtle, Emphasis, Outline) |
| `Button/Icon` | 6 | Size (Small, Default, Large) × Style (Subtle, Emphasis) |
| `Button/Carousel` | 4 | Style (Filled, Outline) × State (Default, Hover) |
| `Link` | 2 | State (Default, Hover) |
| `Icon` | 15 | name (15 Tabler glyphs) |
| `Progress/Bar` | 5 | Progress (0, 25, 50, 75, 100%) |
| `Progress/Circle` | 5 | Progress (0, 25, 50, 75, 100%) |
| `Chart/Pie` | 12 | Series (2–7) × Hole (True, False) |

Internal layer names are consistent across sets: `Container`, `Label Container`, `Label`, `Arrow`,
`Icon`. That is what keeps instance overrides alive across variant switches.

### 7.1 Button

**Locked Step 3 specs** (board `03 · Buttons & Links`):

- **Size:** 36px height, 8 × 14 padding, 5px radius.
- **Label:** always UPPERCASE Inter Semi Bold 14px.
- **Stroke:** optical 2px in light, 1.5px in dark. Split gap between button and arrow block: 2px light,
  3px dark.
- **Arrow:** exact square arrow SVG, and only when the action opens a new tab.

| Style | Default | Hover |
| --- | --- | --- |
| Primary (light) | `purple/500` fill, white label | `purple/700` |
| Primary (dark) | `brand/solid` fill | `purple/300` fill with `#121212` text |
| Dark CTA (white button) | solid white | `purple/500` |
| Split arrow on hover | | lights `accent/Neon` (#D6F26B), dark only |
| Outline (light) | `purple/800` 2px outline | |
| Outline (dark) | white 1.5px outline | |

White buttons are mostly for dark CTA sections. Future CTAs are white; a double CTA uses white plus a
white outline.

Primary is a Purple fill with a white label at radius 5. Dark CTA is a White button; on hover the
split arrow lights `accent/Neon` in dark mode only. Outline Invert is transparent with a
`border/inverse` border (`purple/800` light, `#FFFFFF` dark). The Arrow variant appends a 36px square
block containing the exact square arrow SVG, and only when the action opens a new tab.

*Component-set note:* in the `Button` and `Button/Carousel` sets the outline stroke weight is stored as
1.5px in both modes; the 2px light optical stroke is the Step 3 board spec.

**Known constraint:** `Style=Inverse, State=Hover` is **light mode only.** Its accent label is bound
to `purple/300`, which reads 8.4:1 on the dark light-mode fill but only 1.9:1 on the white dark-mode
fill. Use Inverse Default or Inverse Pressed in dark mode. The variant description says so in Figma.

### 7.2 Icon

**Tabler icons at the SmartScout grammar: 24×24, 1.5px stroke, round caps and joins, no fills.**

Tabler's own default is 2px, so **every glyph pulled from Tabler must have its weight changed to
1.5.** That is a house rule, not Tabler's.

Stroke is bound to `text/primary`, so icons follow the theme. Override the stroke on an instance to
recolour.

Current glyphs are the 15 arrows and chevrons. **This is thin.** Search, close, check, plus and the
data icons the app actually uses are all missing.

**Do not import all of Tabler.** It passed 6,000 icons; a 6,000-variant set would be unusable. Build
a curated set of 60–100 covering real product needs, and add rare glyphs to the set as they come up
so the 1.5px adjustment is captured once.

### 7.2.1 Badge, Link and Carousel (Step 4 bindings)

- **Badge** Subtle variants are bound to `tag/on-base-bg` (fill) and `tag/on-base-text` (label). Page
  badges are pill (`radius/full`); the others are 3px (`radius/xs`).
- **Link** hover underline is bound to `brand/solid` (`purple/500` light, `purple/400` dark); default
  underline is `text/secondary`.
- **Button** and **Button/Carousel** outline strokes are bound to `border/inverse`.

### 7.3 Progress and charts

`Progress/Bar` is a 320×8 track on `interaction/disabled-surface` with a `brand/solid` fill, both
bound to `radius/full`. Resize the instance and the fill scales with it.

`Progress/Circle` and `Chart/Pie` use **real arc geometry**, not stacked or masked shapes, so they
scale cleanly to any size. `Chart/Pie` slices follow the chart order `chart/1` to `chart/7`. Pie slices are equal by default; drag a slice's arc handles to set real
proportions without detaching.

### 7.4 Accent flavours are not variants

`outline/gradient`, `outlinearrow/hover/lilac` and the neon dark variants live on the **Accent
flavours** board, each documented with its base variant and the specific override needed. Making
Accent a variant property would take `Button` from 18 variants to 54, most of them meaningless.

### 7.5 Third-party components are excluded on purpose

The page designs were originally laid out with instances from Untitled UI. **Those are not part of
this design system and must never be used in SmartScout work.** Excluded families include Avatar,
Tag, Select, Tooltip, Pagination, Featured icon, Help icon, Star icon, Verified tick, Cursor, Scroll
bar, and the 384-variant library Badge (SmartScout's own 8-variant Badge is the real one).

If a design needs something the nine sets do not cover, **say so and flag it.** Do not substitute a
component from another library and do not invent one and present it as part of the system.

---

## 8. Accessibility

### 8.1 Verified pairs

| Pair | Light | Dark |
| --- | --- | --- |
| text/primary on surface/page | 16.2:1 | 16.4:1 |
| text/secondary on surface/page | 5.91:1 | 11.7:1 |
| text/muted on surface/page | 3.99:1 | 9.12:1 |
| brand/on-solid on brand/solid | 5.85:1 | 3.42:1 |
| text/on-subtle on brand/subtle | 6.42:1 | 5.22:1 |
| text/on-emphasis on brand/emphasis | 5.14:1 | 6.26:1 |
| text/on-inverse on surface/inverse | 18.7:1 | 21:1 |
| All four status badges | 4.51–5.61:1 | 5.00–6.89:1 |
| disabled-content on disabled-surface | 3.52:1 | 3.21:1 |

### 8.2 Floors

- Body text needs `neutral/600` or darker on a light surface. `neutral/500` is large text only.
- **Dark mode button labels must not go below 18px.** `brand/solid` on white is 5.85:1, but in dark
  mode it is 3.42:1, which passes for 18px and up only.
- Focus rings use `interaction/focus` and are never removed. **They need a 2px gap from the
  component**, otherwise `purple/600` sits against a `purple/500` fill at 1.4:1 and disappears.
- Never rely on colour alone to carry meaning.

### 8.3 Accepted exceptions

- Button **pressed** puts a white label on `purple/300` at 2.15:1. Deliberate brand choice; the state
  is transient.
- `text/muted` in light is 3.99:1. That is what the token is for.
- `red/negative-text` is 3.37:1, large text only.
- Chart series on light surfaces, see 4.4.

---

## 9. Content

**Voice.** Confident, precise, calm. Claims are specific and countable ("Every brand, every seller,
and 40,000+ subcategories in a single platform"), never vague enthusiasm. Copy names the job the
reader is doing, then states what the product does about it.

**Second person, never first.** "Track competitors, defend your listings, and see where your category
is heading next." The product is "SmartScout", not "we".

**Casing.** Title Case on marketing headlines, with small connecting words lower case. UI labels are
sentence case. Mono labels are UPPERCASE. **All button labels render uppercase.**

**Section structure.** Mono eyebrow badge → Title Case Poppins heading → one or two Inter paragraphs
at 14px → a link or button. Body paragraphs are allowed to be long and argumentative.

**Questions are hooks, answered immediately.** "Who is actually carrying your ASINs? Which sellers are
moving your category? Where is demand heading next?"

**Numbers carry the argument.** `$1,284,905`, `40,120`, `+12.4%`, `RANK 128`. Always mono, always
uppercase, never rounded into vagueness when the real figure is available.

**Product naming.** Features are proper nouns in Title Case: Brand Research, Seller Research,
Subcategory Research, Search Trends Explorer, Product Opportunity Finder, AI Visibility Monitor,
SmartScout University. Plan names are single words: Basic, Essentials, Business, Enterprise.

**No emoji. No exclamation marks. No em dashes.**

---

## 10. Imagery and motion

**The hero is a full-bleed purple halftone / dither bitmap** fading into `surface/sunken` at the
bottom. It is the file's own asset, not a CSS gradient. Copy it, don't fake it.

**Dark sections** use a radial gradient from `purple/900` at the centre-bottom out through `#3e2389`
to `purple/300` at the edges.

**Product photography** is bright, clean, single-object studio shots on warm neutral seamless
backgrounds. Customer logos sit in a quiet row at about 70% opacity.

**No illustration system, no hand-drawn marks, no patterns beyond the halftone.** Every illustration
is custom to its section's copy and is not reused from another page.

**Transparency and blur** are reserved for panels on dark gradients: `purple/850` at about 72% alpha
with `backdrop-filter: blur(10px)`. Never on light surfaces.

**Motion is fast and flat:** 120ms / 200ms / 320ms with `cubic-bezier(.2, 0, 0, 1)`. Fades and colour
transitions. No bounces, no parallax, no scroll-jacking. An emphasised curve exists and is used
rarely.

**Duration and easing are deliberately not Figma variables.** Figma cannot animate, so they live in
the token codebase only, in `motion.css`.

**Implementation note:** locked Step 3 button hover is a solid colour shift (see 7.1).
`interaction/hover` remains the token fallback where a more elaborate treatment is impractical or
motion is reduced. CSS still cannot transition a gradient if `gradient/brand-hover` is used as a
paint style elsewhere.

---

## 11. Brand marks

Four lockups, roughly 200×39: `logo-on-light-color.svg`, `logo-on-light.svg`,
`logo-on-dark-color.svg`, `logo-on-dark.svg`.

Colour lockups on tinted or white surfaces. Reversed lockups on `purple/900` and near-black.

**There is no icon-only mark, so never crop one out of the wordmark.**

Customer logos (Asus, Built, Dr. Squatch, Simple Modern) are the source's own SVGs.

---

## 12. Working rules

**Prefer semantic tokens over primitives.** If you reach for the same primitive repeatedly in the
same role, that is the signal to promote it to a semantic token.

**Never bake a variable mode into a component or an instance.** Set it on the containing frame. The
one deliberate exception is `Button/Carousel`, which is pinned to Light because it is only ever used
in light mode.

**No off-token padding or gaps.** Use the spacing presets, colour variables and text styles on every
page.

**Hex labels on reference boards are static text.** The swatches are bound and update themselves; the
hex strings underneath do not. They drifted for two months before being caught. If a token value
changes, correct the label in the same pass.

**Figma is the source of truth.** The token repo (`smartscout-design-tokens-2026`) is the
distribution layer. Values change in Figma, then land there.

---

## 13. Not in the system yet

**Components.** No input, select, checkbox, table, tooltip, avatar, pagination, modal, tabs or nav.
These are exactly the gaps that were previously filled with Untitled UI instances.

**Remaining chart types.** Radar, activity gauge, bar chart and legend are still Untitled UI
instances on the Components page, painting in a foreign monochrome purple ramp.

**Responsive type.** Specified, not built. See 5.2.

**Responsive spacing.** Section padding runs 96 and 120 on desktop with no smaller-screen equivalent.
Scaling type without scaling spacing gives correctly sized text in cramped layouts, so this is
arguably more urgent than responsive type.


**Document and presentation bases.** No grid, no type scale and no layout archetypes exist for either.
Both are open tasks.

**Code Connect.** No Figma-to-React mappings.

---

## 14. Known drift

This repository is the 21 December 2026 distribution of the Steps 1–4 refresh. Figma remains the
source of truth. Reconnect Claude Projects, Claude Code, and Grok Bot to this repo so they read
`DESIGN.md`, `tokens/tokens.resolved.json`, and `tokens/tokens.css`.

**Inside Figma, still to tidy (documentation only, no token effect):**

- `Variables › Secondary` still labels the old chart order.
- The original Block B panels on board `01 · Colors & Semantic Tokens` still show old text tokens.

**Known behaviours to keep in mind:**

- The Spacing collection lists `spacing/4`, `spacing/8` and `spacing/12` at the end in Figma. The set is
  complete and correct; the reference board and `tokens.css` show them in numeric order.
- In dark mode `tag/on-sunken-bg` equals the dark page colour (see 3.4).
