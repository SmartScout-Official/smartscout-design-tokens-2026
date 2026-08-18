# SmartScout brand and design system

Companion to `tokens.json`. The JSON has exact values; this file has the rules values cannot express.
Both describe the published Figma library `Design System Build 2026` as of 17 August 2026.

---

## What SmartScout is

A B2B Amazon market intelligence SaaS platform. Sellers, brands, and agencies use it to find
products, analyse competitors, and track market share. The audience is professional and
data-literate. Screens are dense with tables, charts, and numbers.

**Tone:** confident, precise, calm. Not playful, not startup-cute, not enterprise-stuffy.

---

## The single most important rule

**Purple `#7531FB` is the brand.** Everything else exists to support it without competing.

The entire purple ramp is locked to OKLCH hue 289.11. Every step sits on that line. **Never invent a
purple.** Take a step from the ramp. A purple that misses the line reads as a mistake next to the
ones that don't, even when nobody can say why.

Two documented exceptions: `purple/300` is 3.6 degrees off, and the `#2300BF` used only in two glow
shadows is 18.6 degrees off. Both deliberate. Nothing else deviates.

---

## Colour

**Surfaces are tinted. Greys are pure.**

Page backgrounds use `purple/15` (#FBFBFF) and `purple/25` (#F2F3FB), near-white with a cool cast.
Text and borders use the neutral ramp, which is zero-chroma pure grey. Do not swap these roles.

**Never use pure #FFFFFF as a page background.** Use `surface/page`. White is for cards sitting on
top of the tinted page, and that contrast is a signature of the brand. There is deliberately no
near-white grey, because the tinted purples own that job.

**The neon `#D6F26B` is dark mode only.** Zero exceptions.

**Light and dark are modes, not separate designs.** Every semantic token carries both values.

### Which token to reach for

| Need | Token |
| --- | --- |
| Page background | `surface/page` |
| Alternating section | `surface/sunken` |
| Card or panel | `surface/card` |
| Inverted section | `surface/inverse` |
| Body and headings | `text/primary` |
| Supporting copy | `text/secondary` |
| De-emphasised, large text only | `text/muted` |
| Primary button, brand accents | `brand/solid` |
| Label on a brand fill | `brand/on-solid` |
| Tinted brand chip | `brand/subtle` + `text/on-subtle` |
| Heavier chip | `brand/emphasis` + `text/on-emphasis` |
| Divider | `border/subtle` |
| Input or card border | `border/default` |
| Outline button border | `border/inverse` |

**Prefer semantic tokens over raw primitives.** `brand/solid`, not `purple/500`.

---

## Typography

| Family | Use | Weight |
| --- | --- | --- |
| **Poppins** | All headings and display | Medium 500 **only** |
| **Inter** | All body copy and UI | Regular, Semi Bold, Italic |
| **JetBrains Mono** | Data, metrics, labels, badges | Medium, UPPERCASE |

**Poppins is never bold and never regular.** Medium 500 at every size.

**Body copy is 14px, not 16.** `Inter/Body` at 14px with 140% line height is the default for
everything. 16px is a large-body variant. A deliberate density choice for a data-heavy product.

**Every number is JetBrains Mono uppercase.** Metric values, revenue figures, ranks, percentages,
short labels. In a product full of numbers this is a strong brand signal.

**Headings tighten as they grow.** 110% line height at 96px through 130% at 18px, tracking from -4%
to -0.5%. Body holds at 140%, 145% below 12px. Never apply a body line height to a display size; a
96px headline at 140% breaks into disconnected lines.

Sizes: Poppins 96, 64, 58, 52, 40, 28, 24, 22, 18. Inter 20, 18, 16, 14, 12, 10. Mono 18, 14.

---

## Layout

Spacing: `2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 32, 50, 64, 80, 96, 120`. Not a strict mathematical
scale; values chosen for real situations. Components use 4, 8, 12. Page layout uses 20, 25, 32, 50,
64, 96, 120. Section padding on desktop is 96 or 120.

Radius: `3, 5, 10, 15, 20`, plus fully round. Buttons use 5. Cards use 10 to 20. Badges use 3. Pills
and icon buttons are fully round.

Stroke: `1` hairline, `1.5` default, `2` thick.

Breakpoints: 390 mobile, 810 tablet, 1440 desktop, 1920 wide. **Design at 1440.**

Shadows are subtle in neutral (8% to 14% black, small offsets) and generous in purple (30% to 50%
glow, zero offset, large blur). Use the purple glows sparingly, for brand moments and hover emphasis,
not general elevation.

---

## Components

Five sets. Build with these rather than inventing equivalents.

**Button** — Style (Primary, Outline, Inverse) × Arrow (True, False) × State (Default, Hover,
Pressed). Primary is a `brand/solid` fill with a white label at radius 5. Outline is transparent with
a `border/inverse` border. Inverse is a near-black fill with white content. The Arrow variant appends
a square block containing a diagonal arrow.

**Button/Icon** — Size (Small 32 circle, Default 40 rounded square, Large 48 circle) × Style
(Subtle, Emphasis). Icon only.

**Button/Carousel** — Style (Filled, Outline) × State (Default, Hover). Circular, light mode only.

**Badge** — Type (Page, Number, Default, Small) × Style (Subtle, Emphasis, Outline). Always JetBrains
Mono uppercase. Page is a pill; the rest are radius 3.

**Link** — State (Default, Hover). Inline underlined text with a trailing diagonal arrow.

### Button interaction is unusual and deliberate

States get **lighter**, not darker. Default is `brand/solid`, hover is a **linear gradient** from
`purple/500` to `purple/300`, pressed is flat `purple/300`. The label stays white throughout.

That gradient hover is a signature detail. Do not replace it with a solid colour shift.

---

## Charts and data visualisation

Seven series in a **fixed order**: purple, red, amber, lime, sky, magenta, green. **Use them in order
and do not skip.** The order maximises separation against everything already on screen, tested under
normal vision plus deuteranopia and protanopia.

Two to five series separate cleanly. Six is usable. At seven, red and green become hard to
distinguish for colour-blind viewers, so a seventh needs a shape or direct label as well as colour.

Each family has three steps: `100` is a 25% alpha background tint, `400` is the fill and series
colour, `700` is text and outlines. Any family's `700` is guaranteed 4.5:1 on that family's `100`.

**Status colours are separate from chart colours and never reused for categorical data.** Green means
success, red error, amber warning, sky info. If green also means "category 3", the meaning collapses.

**Known gap:** six of seven chart colours fall below 3:1 against the light page background. Do not
rely on chart colour alone to convey meaning on a light surface. Label series directly.

---

## Accessibility floors

- Body text needs `neutral/600` or darker on a light surface. `neutral/500` is large text only.
- `brand/solid` on white is 5.85:1. In dark mode 3.42:1, which passes for 18px and up only, so
  **dark mode button labels must not go below 18px.**
- Never rely on colour alone to carry meaning.
- Focus rings use `interaction/focus`, are never removed, and need a 2px gap from the component.

---

## What "on brand" looks like

A tinted near-white page. White cards with generous radius and soft shadows. Poppins Medium
headlines, tight tracking, confident scale. Inter at 14px for body, dense but readable. JetBrains
Mono uppercase for every number and label. One saturated purple doing the work of an accent, used
sparingly against a lot of quiet neutral. Purple glows reserved for brand moments. Charts with clear
separation and honest labelling.

## What "off brand" looks like

Pure white page backgrounds. Purple used everywhere until it means nothing. Bold Poppins. Regular
Poppins. 16px body copy. Rounded, friendly, consumer-app styling. Gradients on everything rather than
the one button hover. Neon green anywhere in light mode. Invented purples that miss the hue line.
Numbers set in Inter instead of mono. Drop shadows on everything.
