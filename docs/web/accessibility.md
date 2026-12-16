# Accessibility

The app is first of all an animation, but everything it shows must stay usable with a keyboard, with a screen reader and without motion. This page describes what is in place, why, and how it is checked.

## Structure

- The dashboard is the `<main>` landmark. It starts with an `h1` heading reserved for screen readers (`ft_linear_regression`).
- The documentation is a `section` named by its `h2` heading ("How the line is found"). Each step is an `article` with its `h3` heading.
- The dashboard groups are named: "Model parameters" (θ0, θ1, iteration), "Prediction and precision" (the right column), "Precision" (R², RMSE, MAE), "Training" (the bottom bar). The chips and the metrics are definition lists (`dl`), and it is the surrounding `section` that carries the name, because a `dl` cannot carry one.
- The charts have an `img` role and a name that says what they show ("Chart of the price (3k to 9k €) by mileage (0 to 250k km)", "Cost over 10000 iterations").
- What carries no information is hidden from assistive technologies: the wall and its paint (the chart is described by the axis labels, the values are in the dashboard), the stickers, the spray can and its mist, the price marker on the wall (the value is already in the prediction field), the button icons and the strips of tape on the panels.
- During the intro, the interface is not there yet: `Reveal` makes it `inert` and `aria-hidden`, so neither the mouse, nor the keyboard, nor a screen reader can reach it before it appears.

## Control names

- The button that starts the training displays TAG. Its accessible name is "TAG (train the model)": it starts with the visible text, which makes it possible to activate it by voice by saying "Tag" (WCAG 2.5.3), and it states what it does.
- The icon button that wipes the wall is named "Wipe the wall". CHART and DATA are toggle buttons (`aria-pressed`).
- The mileage field has its `label`. An invalid input sets the field to `aria-invalid` and shows a message linked by `aria-describedby`, announced immediately (`role="alert"`). The computed price is an `output` announced at every change: it is chatty while typing, and that is a deliberate choice.
- The learning rate slider has its `label` and shows its value. The warning "it's going to drip everywhere…" is a `role="status"`.

## Keyboard and focus

- All controls can be reached in sequence with the keyboard, and the focus is visible: a 3 px `--acid` outline on buttons, fields and links, cyan on the tabs.
- The dataset table scrolls with the keyboard: its area takes the focus (`tabIndex={0}`) and has a name.
- The documentation tabs follow the ARIA tabs pattern: only one tab is in the tab order, the left and right arrows move to the neighboring tab, Home and End go to the first and the last. Only the active tab points to its panel (`aria-controls`), since the other panel is not rendered.
- The DOC button and the table of contents links go through `scrollToElement` (`web/src/shared/features/scroll/lib/scrollToElement.ts`). It scrolls to the target, moves the focus there without a second scroll, and writes the anchor in the address with `history.replaceState`. The next Tab key press therefore continues from the section or step reached, and not from the top of the page. The targets have `tabIndex={-1}` and no outline, since they are not controls.

## Motion

The system setting "reduce motion" is exposed to pages by the `prefers-reduced-motion` media query. `prefersReducedMotion()` (`web/src/shared/features/scroll/lib/prefersReducedMotion.ts`) is the only code that reads it. When it is `reduce`:

- the director plays neither the intro nor the trainings: it shows their final state as soon as it is computed, like *SKIP*;
- the painting of this final state is dry (`PaintLayer.dry()`): the drips stop where they are instead of continuing to run on the screen, and the engine no longer redraws anything once the wall is shown;
- the spray can does not start;
- `MotionConfig reducedMotion="user"` removes the movements and springs of the interface (panels appearing, price sticker), and keeps only the fades;
- scrolling to the documentation and to a step is not animated.

For everyone, the *SKIP* button stops the intro and the animated trainings, which meets WCAG 2.2.2 for an animation that lasts more than 5 seconds. The only CSS transitions left are color fades.

To test without changing your system: in Chrome, DevTools → ⋮ menu → More tools → Rendering → "Emulate CSS media feature prefers-reduced-motion".

## Contrast

- Text placed on a bright color is dark: `--on-accent` for the TAG button, the active toggle buttons and the small "MY PRICE IS" line of the price sticker (in white on magenta, it only reached about 3.3:1), `--background` for the active tab.
- The page scrollbar is visible (thin and dark). It used to be hidden, which removed a position cue on a page several screens long.

## Verification

On 2 November 2026, on headless Chromium:

- axe-core on the dashboard and on the two documentation tabs: no violation. Before this work, it reported two (contrast of the price sticker, title and chips outside any landmark).
- A scripted keyboard flow: DOC then Enter puts the focus on the documentation, a table of contents link puts it on the step, and the arrows, Home and End change tab.
- With reduced motion, the final state is reached without an intro and without a *SKIP* button. A training at α = 3 directly shows its diverged result.

These checks are in the repo: `npm run e2e` reruns them (25 tests passed on 2 November 2026, including those for zoom and the 20 px font), locally and in the CI (see [checks.md](checks.md)). Automating them revealed that the *SKIP* button still appeared with reduced motion, for 400 ms, once the final state was painted. It is now hidden in this mode.

Zoom at 200%: a 1280 × 720 window zoomed to 200% has a viewport of 640 × 360, and a 1920 × 1080 one has a viewport of 960 × 540. At both sizes, the test checks that the page does not scroll horizontally, that every button and field is entirely on screen (without WebGL), and that no text overflows its box among `.dashboard-panel`, `.dashboard-bar` (the training bar), `.readout-chip` and, with WebGL, `.price-sticker`. At 640 × 360 the wall is only the height of the screen, so the painted title is small. At 320, 375, 414 and 768 px wide, in the final state as well as after a divergence, each θ0, θ1 and ITERATION chip and each header button has its left and right edges on screen, and no label or chip value is cut by an ellipsis: on a screen that is too narrow, the ITERATION chip wraps to the next line. These checks are automated in `web/test/e2e/zoom.spec.ts`.

User font size: the text and the spacings are in `rem` (see [styles.md](styles.md)), so an enlarged default font enlarges the whole interface. The same file reruns the checks with a 20 px default font (`Page.setFontSizes`). At that size, the wide mode starts at 1280 px instead of 1024: at 1200 × 800, the right panel goes under the chart. At 320 and 375 px wide, the page does not scroll horizontally (the documentation table of contents included), no text leaves the training bar, the chips or the table of contents, and the prediction label stays in the chart without WebGL. The 12 px floor does not come from these e2e tests: it is guaranteed by the text scale, whose smallest level is 12 px for a 16 px root, and `web/test/unit/shared/features/type-scale/lib/typeScale.test.ts` checks it. `web/test/unit/shared/features/type-scale/TypeScaleConfig.test.ts` rejects any size in `px` or in bare `vw` in the stylesheets and any hard-coded `fontSize` in the components, and `DescentFigure.test.tsx` checks that the labels of the descent chart, whose size is recomputed from the displayed width of the figure, never go below 12 px. The code blocks of the documentation take the focus (`tabIndex={0}`), because larger text makes them scroll (axe rule `scrollable-region-focusable`).

The price sticker belongs to the painted wall, which requires WebGL: its checks are in the `painting` project (`@painting`), the rest in `paintless` (`@paintless`).

Not tested yet: a real screen reader (NVDA, TalkBack, VoiceOver).
