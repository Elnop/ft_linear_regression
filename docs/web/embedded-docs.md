# Embedded documentation

Under the first screen (*DOC* button or scrolling), an almost full-width glass sheet presents the documentation in two tabs. The painted wall stays fixed in the background.

- Theory: what machine learning and supervised learning are (regression or classification), the useful mathematical notions (notations θ, α, Σ…, affine function, Σ symbol, derivative, partial derivatives and gradient, composite functions), the 4 steps of supervised learning (dataset, model, cost function, minimization), then gradient descent (intuition, formula, learning rate, computing the derivatives), and finally what is specific to the project (normalization, verification).
- Code: first how to use the project (the "Using the project" section: the organization in `core/`, `cli/`, `web/`, then the CLI with its transcript), then every file of `core/` shown whole, block by block, in the order the data travels (the nine sections `SectionsConfig.ts` lists after the project one): reading the data (`parseDataset.ts`, `parseMileage.ts`), the model (`estimatePrice.ts`, `CoreTypes.ts`), scaling (`computeScale` and `normalizeSamples`, the first part of `normalize.ts`), measuring the error (`mean` and `cost`, the first part of `metrics.ts`), one descent step (`gradientStep.ts`), the training loop (`trainSteps.ts`, then `TrainingConfig.ts`), the safeguards (`hasDiverged.ts`, `hasFiniteThetas.ts`, `maxStableLearningRate.ts`), back to kilometres (`denormalizeThetas`, the end of `normalize.ts`) and evaluating (`rmse`, `mae`, `r2`, the end of `metrics.ts`). A file can be spread over two steps: its blocks still follow one another without a gap.

Each tab starts with a table of contents. A table of contents link scrolls to the step, puts the focus there and updates the address (`#documentation-theory-4`), see [accessibility.md](accessibility.md). Opening an address that contains a step anchor opens the right tab and scrolls the page to it (`tabFromHash`). Changing tabs puts the anchor back on `#documentation`, so that it does not designate a step that is no longer displayed.

The id of the section (`documentation`) is defined only once, in `web/src/shared/features/documentation/DocumentationConfig.ts`. The docs put it on their section and derive the step ids from it, and the DOC button of the dashboard calls `scrollToDocumentation()` (`web/src/features/dashboard/lib/scrollToDocumentation.ts`) without knowing the string.

## The displayed code is the real code

The code is not copied: the files of `core/` are imported with the `?annotated` suffix (`@core/trainSteps.ts?annotated`) at build time. The Vite plugin `web/plugins/annotatedCode.ts` returns the whole file, line by line, in `{ text, color?, hover? }` chunks. Shiki (CSS variables theme) provides the color, a CSS variable name that `web/src/features/docs/styles/code.css` links to the tokens of `globals.css`. The `hover` is the answer of the TypeScript 7 language server (`tsc --lsp --stdio`, started from the root, a single process per build) for each identifier: the definition of a type defined elsewhere, as in VS Code. `codeBlocks` (`web/src/features/docs/lib/codeBlocks.ts`) then cuts these lines into consecutive blocks with `splitBlocks`, each followed by its explanation. The documentation therefore always shows the code that runs, and nothing from Shiki or the server reaches the browser.

The definitions are tab stops of a single block: the `<pre>` is a named group (`role="group"`, text from the locales) and a single identifier is focusable at a time (`tabIndex` 0, the others -1). The left and right arrows, Home and End move from one definition to another. Keywords have no bubble. On hover or focus, `CodeContainer` displays a bubble (`role="tooltip"`) linked to the chunk by `aria-describedby`. It is rendered in `document.body` by a portal, in a named `<aside>` (the axe `region` rule wants all content in a landmark): the docs panel has a `backdrop-filter`, which would become the containing block of a `position: fixed`. It is measured after rendering, bounded to the screen (above the chunk if it overflows at the bottom) and follows scrolling and resizing. It stays open when the pointer moves from the chunk to the bubble (closing delayed by 150 ms); Escape closes it.

## How a step is written

A step of the Code tab is a list of blocks, and a block is a slice of a file followed by its explanation. `codeBlocks(file, lines, parts, range?)` takes the annotated lines of the file and the parts, each with a number of lines and an explanation (`web/src/features/docs/lib/codeBlocks.ts`). `splitBlocks` (`lib/splitBlocks.ts`) cuts the lines into consecutive slices of those sizes. `range` (`from`, `to`) keeps only part of the file, which is how `normalize.ts` and `metrics.ts` are shared between two steps (`NORMALIZE_SPLIT` and `METRICS_SPLIT` in `ScaleErrorContent.tsx`, imported by `ResultContent.tsx`).

The counts include the empty last line the plugin adds, so the parts of a file sum to its line count plus one. If they do not, `codeBlocks` throws when the module loads: the build still passes, but the tests and the e2e tests fail. `web/test/unit/features/docs/lib/splitBlocks.test.ts` checks the cutting.

The template of a function is always the same: a block that opens it (the signature), whose explanation starts with "In short:" (English) or "En bref :" (French) followed by one sentence, then the blocks of the body, each with usually one to three sentences, more where a derivation needs it (back to kilometres). A test counts one "In short" per function opening, in both languages.

The content is split by section, one file per group of steps: `ReadModelContent.tsx` (reading, model), `ScaleErrorContent.tsx` (scaling, error), `TrainingContent.tsx` (step, loop, safeguards), `ResultContent.tsx` (back to kilometres, evaluating). `CodeContent.tsx` puts them after the project and CLI steps. Each step renders its blocks with `CodeBlocksContainer` (a row per block, built by the presenter `CodeBlockRow`, styled in `styles/blocks.css`): the code on the left (7fr) and the explanation on the right (5fr), stacked under 64 em with the code first. A long line scrolls inside its block, never the page.

The test `web/test/integration/features/docs/CodeContent.test.tsx` reads the list of the files of `core/` from the disk (`import.meta.glob('@core/**/*.ts', { query: '?raw' })`), so a new file is noticed without editing a list. For each file, the blocks that name it must give back its source exactly (strict equality, through `@test-support/textOfLines.ts`). A new file of `core/` therefore fails the test until a step shows it.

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
- R², RMSE, MAE and the price predicted at 100,000 km;
- the iteration at which the training diverges with α = 3;
- the z-score scale (mean and standard deviation of the mileages), the first normalized mileage, the cost at θ = 0, the normalized θ after the descent and the largest stable learning rate (`normalizedFigures`, `web/src/features/docs/lib/normalizedFigures.ts`).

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
| `web/src/features/docs/lib/codeBlocks.ts` | cuts a file of `core/` into blocks with their explanations |
| `web/src/features/docs/lib/splitBlocks.ts` | cuts annotated lines into consecutive slices by line counts |
| `web/src/features/docs/lib/theoryHref.ts` | anchor of a theory step, for the links of the Code tab |
| `web/src/features/docs/lib/normalizedFigures.ts` | the figures computed on normalized data |
| `web/src/features/docs/hooks/useHashTabSync.ts` | opens the tab of the address on `hashchange` and scrolls to the step |
| `web/src/features/docs/ReadModelContent.tsx`, `ScaleErrorContent.tsx`, `TrainingContent.tsx`, `ResultContent.tsx` | the Code steps of `core/`, by section |
| `web/src/features/docs/components/orchestrators/CodeBlocksContainer.tsx` | renders the blocks of a step, one row each |
| `web/src/features/docs/styles/blocks.css` | the two-column rows, stacked on a narrow screen |
