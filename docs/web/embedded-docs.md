# Embedded documentation

Under the first screen (*DOC* button or scrolling), an almost full-width glass sheet presents the documentation in two tabs. The painted wall stays fixed in the background.

- Theory: what machine learning and supervised learning are (regression or classification), the useful mathematical notions (notations θ, α, Σ…, affine function, Σ symbol, derivative, partial derivatives and gradient, composite functions), the 4 steps of supervised learning (dataset, model, cost function, minimization), then gradient descent (intuition, formula, learning rate, computing the derivatives), and finally what is specific to the project (normalization, verification).
- Code: first how to use the project (the "Using the project" section: the organization in `core/`, `cli/`, `web/`, then the CLI with its transcript), then one card per file of `core/` plus the card of `cost` (a file of `web/`), in the five chapters `SectionsConfig.ts` lists after the project one: reading the dataset (`types/CoreTypes.ts`, `dataset/parseDataset.ts`, `dataset/parseMileage.ts`), the model (`model/estimatePrice.ts`), the training by gradient descent (`training/trainSteps.ts`, `configs/TrainingConfig.ts`, `scaling/computeScale.ts`, `scaling/normalizeSamples.ts`, `training/gradientStep.ts`, `scaling/denormalizeThetas.ts`, `guards/hasFiniteThetas.ts`) and the bonus, the cost and the precision (`precision/errors/errors.ts`, `precision/errors/sumOfSquaredErrors.ts`, `web/src/shared/features/cost/cost.ts`, `precision/mean.ts`, `precision/rmse.ts`, `precision/r2.ts`). Each function file of `core/` holds one exported function and is named after it, so a card is a function (`types/CoreTypes.ts` holds types and `configs/TrainingConfig.ts` one constant).

Each tab starts with a table of contents. A table of contents link scrolls to the step, puts the focus there and updates the address (`#documentation-theory-4`), see [accessibility.md](accessibility.md). Opening an address that contains a step anchor opens the right tab and scrolls the page to it (`tabFromHash`). Changing tabs puts the anchor back on `#documentation`, so that it does not designate a step that is no longer displayed.

The id of the section (`documentation`) is defined only once, in `web/src/shared/features/documentation/DocumentationConfig.ts`. The docs put it on their section and derive the step ids from it, and the DOC button of the dashboard calls `scrollToDocumentation()` (`web/src/features/dashboard/lib/scrollToDocumentation.ts`) without knowing the string.

## The displayed code is the real code

The code is not copied: the files of `core/` are imported with the `?annotated` suffix (`@core/training/trainSteps.ts?annotated`) at build time. The Vite plugin `web/plugins/annotatedCode.ts` returns the whole file, line by line, in `{ text, color?, hover? }` chunks. Shiki (CSS variables theme) provides the color, a CSS variable name that `web/src/features/docs/styles/code.css` links to the tokens of `globals.css`. The `hover` is the answer of the TypeScript 7 language server (`tsc --lsp --stdio`, started from the root, a single process per build) for each identifier: the definition of a type defined elsewhere, as in VS Code. Each card gets these lines whole. The documentation therefore always shows the code that runs, and nothing from Shiki or the server reaches the browser.

The definitions are tab stops of a single block: the `<pre>` is a named group (`role="group"`, text from the locales) and a single identifier is focusable at a time (`tabIndex` 0, the others -1). The left and right arrows, Home and End move from one definition to another. Keywords have no bubble. On hover or focus, `CodeContainer` displays a bubble (`role="tooltip"`) linked to the chunk by `aria-describedby`. It is rendered in `document.body` by a portal, in a named `<aside>` (the axe `region` rule wants all content in a landmark): the docs panel has a `backdrop-filter`, which would become the containing block of a `position: fixed`. It is measured after rendering, bounded to the screen (above the chunk if it overflows at the bottom) and follows scrolling and resizing. It stays open when the pointer moves from the chunk to the bubble (closing delayed by 150 ms); Escape closes it.

## How a step is written

A step of the Code tab is one card: a file of `core/` (or the `cost` file of `web/`) shown whole (one `CodeContainer`, a single code block), then its text. The step carries a `card` of the shape `{ file, lines, explanation }`: `file` is the path relative to `core/` (`precision/mean.ts`), or from the root for the `cost` file of `web/`, `lines` the annotated lines of the file as the `?annotated` import returns them, `explanation` the paragraphs of the text. `CodeFunctionContainer` renders the card through the presenter `CodeFunctionCard` (styled in `styles/function-card.css`): the code first, the text below it, on every screen width. A long line scrolls inside the code block, never the page.

The text of a card is one continuous explanation, not one text per slice of code. It reads as `code.<card>.inShort` (the sentence beginning with "In short:" in English, "En bref :" in French), then `code.<card>.p1`, `p2`, `p3`… that follow the code from top to bottom and quote the important fragments in `<code>`, without line numbers. `<card>` is the name of the function (`parseDataset`, `gradientStep`), or a short name for the file (`scale` for `computeScale.ts`, `denormalize` for `denormalizeThetas.ts`, `types`, `defaults`). `parseDataset.ts` holds two functions, so it also has `fieldInShort` and `fieldBody` for `parseField`, which come first in the file; a derivation can add a `formula` message (as in `denormalize`). The files `types/CoreTypes.ts` and `configs/TrainingConfig.ts` have no `inShort`: they are not functions. English and French have the same keys, and a test counts one "In short" per function opening, in both languages, and another checks that each of them is a single sentence.

The content is split by section, one file per group of steps: `ReadModelContent.tsx` (reading, model), `TrainingContent.tsx` (training), `BonusContent.tsx` (cost, precision). `CodeContent.tsx` puts them after the project and CLI steps.

The test `web/test/integration/features/docs/CodeContent.test.tsx` reads the list of the files of `core/` from the disk (`import.meta.glob('@core/**/*.ts', { query: '?raw' })`, subfolders included), so a new file is noticed without editing a list. Exactly one card must name each file and give back its source exactly (strict equality, through `@test-support/textOfLines.ts`). A new file of `core/` therefore fails the test until a card shows it. The card of `cost` shows `web/src/shared/features/cost/cost.ts` the same way, and no card may carry the title of its chapter. The test also checks the order of the cards and that each one shows its code before its text.

Explanations link to the theory with `theoryHref(THEORY, id)` (`lib/theoryHref.ts`), which turns the id of a theory step into its anchor. Only one tab is rendered at a time, so a link from the Code tab to a theory step could not find its target. `useHashTabSync` (`hooks/useHashTabSync.ts`) listens to `hashchange`, opens the tab of the new address (`tabFromHash`) and scrolls to the step.

## The texts are translated

The docs content is in English and in French. Each `XContent` reads its texts in `web/src/features/docs/locales/<language>/docs.json`: one message per paragraph, with `<Trans>` when it contains markup (`<code>`, `<strong>`), and a `Formula` receives its message as a child. Numbers go through `values` and are written `{{n, number}}` in the message: it is the i18next formatter that chooses the separators of the language. The minus sign of an absolute value is written `−` in the message.

Changing language replaces the texts without unmounting the panel: the active tab and the scroll position are kept because the panel is not remounted on a language change. Step anchors do not depend on the language: they are `stepId(prefix, index)` (`web/src/features/docs/lib/sections.ts`), the prefix of the tab followed by the position of the step. The `id` field of a step is only used as a React `key`.

A test that renders a docs content is in `web/test/integration/features/docs/`, like `CodeContent.test.tsx`: brutal-check rejects a unit test that imports an `XContent`.

## The figures are computed

No figure related to the dataset or the training is written by hand. `docFigures` (`web/src/features/docs/lib/docFigures.ts`) computes them with `core/` from the samples, and `figures()` (`web/src/features/docs/lib/figures.ts`) runs it once on the dataset and keeps the result:

- the number of cars, the first two rows, the minimum and maximum mileages, the mean of `x²`;
- θ0, θ1 and the cost after the descent with the default settings;
- the exact least squares solution, which serves as a reference;
- R², RMSE and the price predicted at 100,000 km;
- the iteration at which the training diverges with α = 3;
- the z-score scale (mean and standard deviation of the mileages), the first normalized mileage, the cost at θ = 0, the normalized θ after the descent (`normalizedFigures`, `web/src/features/docs/lib/normalizedFigures.ts`).

The theory pages, the code page, the header and the CLI transcript (a step of the Code tab) read these values. The transcript is therefore identical to what `npm run train`, `predict` and `precision` really display. `scientificParts` splits large numbers into mantissa and exponent (`1,3 × 10¹⁰` in French, `1.3 × 10¹⁰` in English), which the message assembles.

If `data.csv` or the default settings change, the docs follow by themselves. `web/test/unit/features/docs/lib/docFigures.test.ts` freezes the current values and checks that the descent lands back on the least squares solution.

## Files

| File | Role |
|---|---|
| `web/src/features/docs/components/orchestrators/DocumentationPage.tsx` | assembles the header, the tabs and the active panel |
| `web/src/features/docs/TheoryContent.ts` | documentation texts, one `XContent` per topic, at the root of the feature |
| `web/src/features/docs/configs/TabsConfig.ts` | the two tabs, whose label is the key `tabs.<id>` |
| `web/src/features/docs/configs/SectionsConfig.ts` | the sections, whose title is the key `sections.<id>`, written once per section |
| `web/src/features/docs/hooks/useDocumentationTabs.ts` | active tab and keyboard navigation (`nextTab`) |
| `web/src/features/docs/lib/sections.ts` | groups the consecutive steps with the same `sectionId` for the table of contents |
| `web/src/features/docs/lib/theoryHref.ts` | anchor of a theory step, for the links of the Code tab |
| `web/src/features/docs/lib/normalizedFigures.ts` | the figures computed on normalized data |
| `web/src/features/docs/hooks/useHashTabSync.ts` | opens the tab of the address on `hashchange` and scrolls to the step |
| `web/src/features/docs/ReadModelContent.tsx`, `ScaleErrorContent.tsx`, `TrainingContent.tsx`, `ResultContent.tsx` | the Code steps of `core/`, by section |
| `web/src/features/docs/components/orchestrators/CodeFunctionContainer.tsx` | renders the card of a step: the whole file, then its text |
| `web/src/features/docs/components/presenters/CodeFunctionCard.tsx` | the card layout, code above text (`styles/function-card.css`) |
