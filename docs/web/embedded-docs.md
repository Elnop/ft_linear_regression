# Embedded documentation

Under the first screen (*DOC* button or scrolling), an almost full-width glass sheet presents the documentation in two tabs. The painted wall stays fixed in the background.

- Theory: what machine learning and supervised learning are (regression or classification), the useful mathematical notions (notations θ, α, Σ…, affine function, Σ symbol, derivative, partial derivatives and gradient, composite functions), the 4 steps of supervised learning (dataset, model, cost function, minimization), then gradient descent (intuition, formula, learning rate, computing the derivatives), and finally what is specific to the project (normalization, verification).
- Code: first how to use the project (the "Using the project" section: the organization in `core/`, `cli/`, `web/`, then the CLI with its transcript), then the files of `core/` shown whole, block by block, in the order of learning (the sections `SectionsConfig.ts` lists: reading the data, the model, scaling, the error, one step, the loop, the safeguards, back to kilometres, evaluating). The steps already written start with `parseDataset`, `parseMileage`, `estimatePrice` and the types.

Each tab starts with a table of contents. A table of contents link scrolls to the step, puts the focus there and updates the address (`#documentation-theory-4`), see [accessibility.md](accessibility.md). Opening an address that contains a step anchor opens the right tab and scrolls the page to it (`tabFromHash`). Changing tabs puts the anchor back on `#documentation`, so that it does not designate a step that is no longer displayed.

The id of the section (`documentation`) is defined only once, in `web/src/shared/features/documentation/DocumentationConfig.ts`. The docs put it on their section and derive the step ids from it, and the DOC button of the dashboard calls `scrollToDocumentation()` (`web/src/features/dashboard/lib/scrollToDocumentation.ts`) without knowing the string.

## The displayed code is the real code

The code is not copied: the files of `core/` are imported with the `?annotated` suffix (`@core/trainSteps.ts?annotated`) at build time. The Vite plugin `web/plugins/annotatedCode.ts` returns the whole file, line by line, in `{ text, color?, hover? }` chunks. Shiki (CSS variables theme) provides the color, a CSS variable name that `web/src/features/docs/styles/code.css` links to the tokens of `globals.css`. The `hover` is the answer of the TypeScript 7 language server (`tsc --lsp --stdio`, started from the root, a single process per build) for each identifier: the definition of a type defined elsewhere, as in VS Code. `codeBlocks` (`web/src/features/docs/lib/codeBlocks.ts`) then cuts these lines into consecutive blocks with `splitBlocks`, each followed by its explanation. The documentation therefore always shows the code that runs, and nothing from Shiki or the server reaches the browser.

The definitions are tab stops of a single block: the `<pre>` is a named group (`role="group"`, text from the locales) and a single identifier is focusable at a time (`tabIndex` 0, the others -1). The left and right arrows, Home and End move from one definition to another. Keywords have no bubble. On hover or focus, `CodeContainer` displays a bubble (`role="tooltip"`) linked to the chunk by `aria-describedby`. It is rendered in `document.body` by a portal, in a named `<aside>` (the axe `region` rule wants all content in a landmark): the docs panel has a `backdrop-filter`, which would become the containing block of a `position: fixed`. It is measured after rendering, bounded to the screen (above the chunk if it overflows at the bottom) and follows scrolling and resizing. It stays open when the pointer moves from the chunk to the bubble (closing delayed by 150 ms); Escape closes it.

If a block declares more lines than its file has, `splitBlocks` throws an error at load time. The test `web/test/unit/features/docs/lib/splitBlocks.test.ts` checks the cutting, and `web/test/integration/features/docs/CodeContent.test.tsx` checks that the blocks of each file of `core/` follow one another without a gap.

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
- the z-score scale, the first normalized mileage, the initial cost and the descent on normalized data (`normalizedFigures`).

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
