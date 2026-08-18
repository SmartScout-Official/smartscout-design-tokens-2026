# SmartScout design tokens

Machine-readable form of the SmartScout design system.

**Source of truth is Figma**, file `Design System Build 2026`. This repo is the distribution layer.
Nobody authors tokens here. Values change in Figma, then land here.

## What is in here

| Path | What it is |
| --- | --- |
| `tokens/tokens.json` | The tokens, in W3C DTCG format. **The only file a human edits.** |
| `build.mjs` | Style Dictionary config and two custom formats |
| `dist/variables.css` | 218 CSS custom properties, light plus a `[data-theme="dark"]` block |
| `dist/webflow-variables.json` | Flat list with light and dark values, for the Webflow variable import |
| `dist/tokens.flat.json` | Flat key/value, for anything that wants the simplest possible shape |

`dist/` is generated. Do not edit it.

## Build

```bash
npm install
npm run build
```

The GitHub Action rebuilds `dist/` automatically whenever anything under `tokens/` changes.

## Using the CSS

```html
<link rel="stylesheet" href="variables.css">
```

```css
.card {
  background: var(--semantic-surface-card);
  color: var(--semantic-text-primary);
  border: var(--stroke-hairline) solid var(--semantic-border-default);
  border-radius: var(--radius-md);
  padding: var(--spacing-20);
}
```

Dark mode is a single attribute on any ancestor:

```html
<div data-theme="dark"> ... </div>
```

## Naming

`--{group}-{path}` in kebab case. `semantic/surface/page` becomes `--semantic-surface-page`.

**Prefer `--semantic-*` over `--color-*`.** The `color` group is raw primitives; the `semantic` group
carries meaning and flips with the theme. Reaching for `--color-purple-500` when you meant
`--semantic-brand-solid` is the mistake to avoid.

## Things a developer should know

- **Line height is unitless.** `line-height: 1.4`, not pixels, so it scales with font size.
- **Letter spacing is in `em`** for the same reason.
- **The `100` step of every secondary colour is a 25% alpha `rgba()`.** It composites against
  whatever sits behind it, which is why one value works in both themes. Do not flatten it.
- **CSS cannot transition a gradient.** The primary button hover is a gradient. Cross-fade two
  stacked backgrounds or animate `background-position`. `--semantic-interaction-hover` is a flat
  fallback for reduced motion.
- **Dark mode button labels must be 18px or larger.** `--semantic-brand-on-solid` on
  `--semantic-brand-solid` is 3.42:1 in dark, which passes for large text only.
- **Chart colours currently fail 3:1 on light surfaces.** Six of seven. Known and deferred. Do not
  rely on chart colour alone to convey meaning on a light background yet.

## Changing a value

1. Change it in Figma.
2. Update `tokens/tokens.json` to match, on a branch.
3. Open a pull request. The Action rebuilds `dist/` so the diff shows exactly what moved.
4. Merge.

Step 2 is manual today. It can be automated later with the Figma Variables REST API, which needs a
Full seat on an Enterprise plan.
