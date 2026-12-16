# Styles

## A single palette

The three paint colors are defined once, in TypeScript, in `web/src/shared/features/palette/PaletteConfig.ts`:

| Name | Value | Usage |
|---|---|---|
| `magenta` | `#ff2bd6` | title, lines, TAG button |
| `cyan` | `#00f0ff` | points, chip values |
| `acid` | `#e6ff00` | diverging lines, focus, price marker |

The paint engine needs them in hexadecimal, and the stickers read them too. The CSS receives them through `applyPalette` (`web/src/shared/features/palette/applyPalette.ts`), which `main.tsx` calls before the first render: it sets `--magenta`, `--cyan` and `--acid` on `:root`. `globals.css` therefore does not declare them, and changing a color in `PALETTE` changes both the paint and the interface.

## Tokens

The other colors and the fonts are variables of `web/src/app/globals.css`:

| Token | Role |
|---|---|
| `--background` | page background |
| `--ink` | text |
| `--ink-dimmed` | secondary text |
| `--danger` | divergence |
| `--danger-text` | error text, lighter than `--danger` to stay readable on a dark background |
| `--glass`, `--glass-line` | background and border of the glass panels |
| `--panel` | dark opaque background (chart, dataset) |
| `--on-accent` | text placed on a bright color (buttons, price sticker) |
| `--monospace`, `--marker`, `--anton` | fonts |
| `--black-28` … `--black-80`, `--white-07` … `--white-30` | translucent shadows and lines, black and white at a fixed opacity |
| `--white`, `--bone`, `--void`, `--night`, `--night-85`, `--amber`, `--sky` | solid shades used by a single component |
| `--magenta-25`, `--magenta-35`, `--acid-35`, `--acid-50`, `--cyan-10` | shades of the palette, derived by `color-mix` to follow `PALETTE` |

The syntax highlighting of the documentation code has its own variables, declared on `.documentation-code` in `code.css` (`--syntax-number`, `--syntax-call`), next to the palette colors it reuses.

stylelint (`brutalway/color-tokens`) rejects any color written outside `globals.css`: a stylesheet uses a `var()`, and a new color becomes a token here.

The shades of `--ink` are not copied as `rgba`: they go through `color-mix(in srgb, var(--ink) X%, transparent)`. This is the case for the grids and chalk strokes of the axes, and the cost baseline. These strokes are drawn in SVG, but their color comes from a CSS class (`wall-axes-grid`, `wall-axes-chalk`, `cost-baseline`), not from an attribute written in the TSX.

## Organization of the stylesheets

- `web/src/app/globals.css`: tokens, reset, scrollbar, utility classes (`.sr-only`, `.glass`, `.label`).
- One stylesheet per component or per sub-feature, imported by the component that uses it.
- `web/src/features/dashboard/shared/features/panels/panels.css`: what several dashboard sub-features share, like `.dashboard-panel` and `.head-button` (the CHART, DATA and DOC buttons).

The classes specific to a feature carry its prefix (`.predict-error`, `.training-hint`, `.readout-chip`, `.readout-metric`, `.price-sticker`, `.dashboard-panel`), so that two features do not step on each other with a generic name. Only the utilities of `globals.css` keep a short name (`.label`, `.glass`, `.tape`, `.sr-only`).

No rule uses `!important`. When a generic rule wins, a more precise selector is written (`.dataset .dataset-km` against `.dataset td`, `.documentation .documentation-title` against `.documentation h2`).

## The scrollbar

`<html>` permanently keeps a scrollbar track (`overflow-y: scroll`), thin and dark (`scrollbar-width: thin`, `scrollbar-color`). Without this track, the classic scrollbar of Windows or Linux would appear when the documentation makes the page scrollable, that is, at the start of the intro: the canvas would lose its width and the animation would jump to the end. `scrollbar-gutter: stable` was tried and did not reserve the space before the page overflowed.

## Sizes

The text and the spacings are in `rem`, never in `px`, to follow the font size chosen by the user in their browser. The text is also fluid: each level grows with the width of the window, between 320 and 1920 px.

The levels are defined once, in TypeScript, in `web/src/shared/features/type-scale/TypeScaleConfig.ts` (sizes in px for a 16 px root, `min` at 320 px wide, `max` at 1920 px):

| Variable | min → max | Usage |
|---|---|---|
| `--text-xs` | 12 → 13 px | labels (`.label`), footer, figure ticks |
| `--text-sm` | 13 → 15 px | formulas, units, error messages, code |
| `--text-base` | 14 → 16 px | body text |
| `--text-md` | 16 → 20 px | chip values, buttons, help texts |
| `--text-lg` | 20 → 26 px | panel titles |
| `--text-xl` | 26 → 34 px | predicted price |
| `--text-2xl` | 32 → 48 px | number of the price sticker |
| `--text-display` | 30 → 48 px | documentation title |

As for the palette, `applyTypeScale` (`web/src/shared/features/type-scale/lib/applyTypeScale.ts`) sets the `--text-*` variables on `:root` and `main.tsx` calls it after `applyPalette`, before the first render. `globals.css` therefore does not declare them. Each variable is a `clamp(min rem, slope vw + base rem, max rem)` computed by `fluidClamp` (`web/src/shared/features/type-scale/lib/typeScale.ts`). The code that needs the same size as a number, like the labels of an SVG chart, calls `textSize(step, width, rem)`: it is the same formula, so the CSS and the TS cannot diverge.

The spacings are the `--space-*` scale of `globals.css`, named after the value in px at 16 px: `--space-2` (0.125 rem), `-4`, `-6`, `-8`, `-10`, `-12`, `-16`, `-20`, `-24`, `-32` and `--space-48` (3 rem). Margins, paddings, gaps and radii use them.

These stay in `px`, because they must keep the same thickness whatever the text:

- borders and SVG strokes (`stroke-width`);
- the focus outline (3 px);
- shadows and blurs (`box-shadow`, `blur`, `backdrop-filter`);
- the tape (`.tape`) and the `.sr-only` technique (1 px).

`font-size` is never set on `<html>`. Media queries resolve their `em` with the browser's initial font size, and `readRem()` reads the size of the root: the two are only equal if nothing touches `html`. `web/test/unit/shared/features/scene/configs/SceneConfig.test.ts` fails if a stylesheet sets `font-size` or `font` on `html` or `:root`.

Two tests in `web/test/unit/shared/features/type-scale/TypeScaleConfig.test.ts` guard the rule:

- no stylesheet gives a text size in `px` or in bare `vw`;
- no component of `web/src/features/dashboard` or `web/src/features/docs` writes a hard-coded font size (`fontSize={12}`, `fontSize="12"`).

## Values shared between TS and CSS

The widths that the TS knows are not copied into the CSS:

- `ASIDE_WIDTH_REM` (`web/src/shared/features/scene/configs/SceneConfig.ts`, 21.25) arrives as the variable `--aside-width` (in `rem`), set by `DashboardLayout` with `--dashboard-top` and `--dashboard-padding`, and `.dashboard-aside` reads it;
- `HEAD_WIDTH_REM` (`web/src/shared/features/scene/configs/SceneConfig.ts`, 39.5) arrives as the variable `--head-width`, which bounds the width of the header (chips and buttons) in wide mode. `titleLayout` reserves this width plus 1.5 rem to the right of the painted title, so the header never covers the title. Measured in Chromium between 1024 and 1920 px, the header is at most 39 rem (16 px font, 1920 px); with a 20 px font the title is smaller, 1280 px wide leaving only 384 px for it;
- `STICKER_WIDTH_REM` is the style width of the price sticker, in `WallMarker.tsx`. The sticker is no longer reduced to 0.72 in compact mode: this scale made its text go under 12 px;
- `COMPACT_BELOW_REM` (`web/src/features/dashboard/features/views/DashboardLayoutConfig.ts`) is the width of the chart, in `rem`, under which it switches to the compact version.

The switch to wide mode, `WIDE_EM = 64` (`web/src/shared/features/scene/configs/SceneConfig.ts`), cannot follow this path, because a media query does not read a CSS variable. The stylesheets therefore write `@media (max-width: 63.99em)`, and `web/test/unit/shared/features/scene/configs/SceneConfig.test.ts` checks that every width media query switches exactly at `WIDE_EM`. In `em`, the threshold follows the browser's font size: with a 20 px font, the wide mode starts at 1280 px.
