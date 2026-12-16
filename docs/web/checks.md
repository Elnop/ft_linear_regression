# Checks

Everything below runs locally and in the CI. The component tests and `npm run e2e` need a browser (headless Chromium).

## Commands

| Command (at the root) | What it runs |
|---|---|
| `npm run check` | `brutal-check` (`@brutalway/check`) runs the web checks in parallel and names the ones that fail: Prettier `--check` (except Markdown), `tsc` on the prod code (`web/tsconfig.app.json`) then on the tests and e2e (`web/tsconfig.test.json`), Oxlint on `src/`, `test/` and the config files, `messages` (the texts, see below), stylelint (a color is a token of `globals.css`), dependency-cruiser on `src/` and `test/`, `check-tree` on `web/src/`, jscpd (no duplicates), knip (the project, then `knip --production` for the prod code alone), `check-exceptions`, and three repo checks run from the root: `check-repo` (exact versions), `check-doc-length`, `check-doc-sources` and `check-doc-links` (the docs), `check-secrets` (no secret) |
| `npm run format -w web` | Prettier in write mode on `web/` (single quotes, trailing commas, 100 columns, `@brutalway/prettier-config` config declared in `web/package.json`) |
| `npm test` | the web tests (Vitest): unit in Node, component in Chromium |
| `npm run e2e` | build of the web, then the tests of `web/test/e2e/` with Playwright, in headless Chromium against `vite preview` |

`npm run check` already contains the whole typecheck, and `npm run build` now only runs `vite build`. The workflow [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) runs on every pull request with the same two jobs as [`.github/workflows/deploy.yml`](../../.github/workflows/deploy.yml), which has two jobs in parallel: `build` installs headless Chromium for the component tests, then runs `npm run check` (the full clone, `fetch-depth: 0`, is used by `check-exceptions` which compares to the origin branch), `npm test` and the build, `e2e` installs headless Chromium and runs `npm run e2e`. Each check only runs once, and the deployment waits for both jobs. The actions used (`checkout@v7`, `setup-node@v7`, `upload-pages-artifact@v5`, `deploy-pages@v5`) run on Node 24, the project is tested on Node 26.

The three repo checks run at the root (`cd ..` in the `docs`, `repo` and `secrets` scripts of `web/package.json`) to read `docs/`, `AGENTS.md` and the `package.json` files of the repo. `check-doc-length` rejects a Markdown file of more than 300 lines, `check-doc-sources` lists the modified files that a doc cites while the doc did not change (it never fails: the list must be reviewed before delivering), `check-doc-links` rejects a relative link, an anchor or a path cited in code (prefixes of `docLinks.pathPrefixes` in the root `package.json`) that does not exist, and a dead `http` link. `check-secrets` runs gitleaks, which it downloads once into the user's cache.

No violation is tolerated anymore: Oxlint runs without a suppressions file. `check-exceptions` counts the remaining workarounds (`oxlint-disable` comments, `@ts-expect-error`, exclusion lists of `knip.json`) and compares this total to the origin branch: it can only go down.

`web/tsconfig.app.json` extends `@brutalway/tsconfig/react-vite.json` and only keeps its `paths`, `include` and `exclude`. `core/` is typed with the web, which includes it. `cli/` has no check anymore: Node runs it without checking the types. `tsc` therefore runs in `strict` with in addition `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature` and `exactOptionalPropertyTypes` (hence `process.env['CI']` in `web/playwright.config.ts`).

`npm install` points git to `.githooks/`, whose `pre-commit` runs `npm run check`: no commit goes through with a red check.

## Lint

The Oxlint configs and plugins come from npm packages published from [brutalway](https://github.com/Elnop/brutalway), like the TypeScript, Prettier and dependency-cruiser configs, the Playwright fixtures and the hook. Each one has a README that details its rules.

| Where | Package | Contents |
|---|---|---|
| `web/` | `@brutalway/oxlint-config-typescript` | the TypeScript base, first in `extends` with `typescriptConfig()`: line width (100), function size, export placement, file names |
| `web/` | `@brutalway/oxlint-config-react-vite` | extends `@brutalway/oxlint-config-react` (hooks, component props) and `@brutalway/oxlint-config-zustand` (stores and selectors), and adds the Vite settings |
| `web/` | `@brutalway/oxlint-config-testing` | the tests: a double of a `src/` module is typed against its source, a `vi.mock` to `src/` takes a double, never an automock nor `importActual` |
| `web/` | `@brutalway/check-tree` | `check-tree` binary |

The `oxlint.config.ts` of the web extends `typescriptConfig()`, the React and Vite preset, then the tests config, like the brutalway Vite template. It keeps the message of the imports rule, which cites the project aliases, and turns this rule off in the `*.config.ts` files and in `web/plugins/**`, which import their neighbors by relative path: Vite loads its config, therefore the plugin it imports, without the project aliases. `npm run lint` also covers `web/plugins/`, `oxlint.config.ts`, `vite.config.ts`, `vitest.config.ts`, `vitest.setup.ts` and `playwright.config.ts`.

The line width is a rule (`line-width`, 100 columns) and not only a Prettier setting: a string, an ARIA label or an SVG path that is too long is split by hand (an array joined by `join(' ')`, or a constant). Prettier does not split a JSX text followed by `{' '}` at the end of a line, which can make it overflow: the words are then moved. A class is not typed by an `XTypes.ts` that would import it (see [architecture.md](architecture.md#the-engine)): its shape is described by a type of this file and the class implements it.

Oxlint applies the `correctness` and `suspicious` categories, plus typed TypeScript rules (unawaited promises, unnecessary type assertions, type imports). In the web, it also rejects any relative import: imports go through `@/`, `@core/` or `@dataset` (and `@test-support/` or `@test-e2e/` in the tests), even between neighbors. In `web/test/e2e/`, the `@test-e2e/` alias (declared in `web/tsconfig.test.json`, which Playwright reads) replaces `./`.

[`eslint-plugin-check-file`](https://github.com/dukeluo/eslint-plugin-check-file), loaded by the base, rejects any `index` file (`no-index`), even when it re-exports by name, and a `types.ts` without a domain (`filename-blocklist`).

Two native Oxlint rules complete it: `oxc/no-barrel-file` rejects a file that re-exports with `export *`, and `unicorn/filename-case` enforces camelCase or PascalCase for TypeScript file names (an acronym is written like a word: `GlRenderer.ts`).

`eslint-plugin-no-comments`, loaded by the base, rejects any comment in `web/src/` and `web/test/`, tests included. Its `allow` option lets directives through (`oxlint-`, `eslint-`, `@ts-expect-error`, `/// <reference`). `npm run lint -w web -- --fix` removes the comments. The plugin declares `eslint` as a peer dependency: npm therefore installs ESLint 10, which never runs here. ESLint 10.14 depends on `minimatch` 10, affected by [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) and fixed only in 11.0.1: the `overrides` of the root `package.json` (the overrides of an npm workspace are declared at the root) force `minimatch` 11 under this plugin. It can be removed when ESLint publishes a version with `minimatch` 11 ([eslint/eslint#21476](https://github.com/eslint/eslint/pull/21476)).

The placement of exports and the typing of props go through the ESLint `no-restricted-syntax` rule and its ESQuery selectors, which Oxlint loads from `oxlint-plugin-eslint`. An override per file pattern chooses the list:

- everywhere: an exported type lives in an `XTypes.ts`, an exported constant (literal, array, object without a function, enum, call result) in an `XConfig.ts`. An object that contains functions (`engineActions`), an instance (`new X()`), the result of a `defineX(...)` (`defineRule`, `defineConfig`), a function and a class stay free;
- `*Types.ts` only exports types, `*Config.ts` and `*Content.ts(x)` only constants, `*Store.ts` escapes the constants rule;
- in a `.tsx`, a component (a function whose name starts with an uppercase letter) types its props with a named type that ends with `Props`. Props without a type, typed by an object written in the signature or by a type like `Props` or `Options` are rejected. No tool checks that the prefix is exactly the name of the component (`CodeProps` for `Code`): a selector does not compare two attributes, and neither eslint-plugin-react, nor eslint-react, nor `@typescript-eslint/naming-convention` have this rule;
- the tests and `web/test/e2e/` escape these rules.

Two conventions are Oxlint plugins, because they depend on the file name, which no selector sees:

- `file-named-after-export/file-named-after-export`: a file that exports only one thing carries its name, except the `XTypes`, `XConfig` and `XContent`, and except the `*Store.ts`, which the next rule covers;
- `store-layout/store-layout`: `xStore.ts` only exports `xStore` and `xActions`.

Each error message says what to do, in English, so that it can be fixed without knowing the convention.

The packages also enforce a common style, tried here before being published:

- `func-style` set to `declaration`: every named function is written `function f() {}`, including one-liners and local functions. Callbacks passed as arguments stay arrow functions. A declared function is hoisted, so TypeScript does not keep the narrowing of a captured variable in it: a declared function therefore receives its values as parameters instead of capturing them (`kept(layer)` in `PaintEngine.adopt`);
- `curly` set to `multi-line`: an `if` without braces fits on one line;
- `interface` rejected, except to augment a global like `Window` in `declare global`;
- a `*Selectors.ts` only exports `selectX` functions;
- `typescript/switch-exhaustiveness-check`: a `switch` on a union covers all the cases;
- `@brutalway/oxlint-config-vitest`: `it()` in a `describe`, `test()` outside, typed mocks (`vi.fn<() => void>()`), `toThrow` with the expected message.

A config is data: `check-file/filename-blocklist` rejects an `XConfig.tsx`, and its JSX goes in a component (the sticker drawings are presenters, `ArtsConfig.ts` only keeps their name and dimensions, and `Sticker` chooses the presenter). An `XContent.tsx` is still accepted, the doc is written in JSX in it.

A second series, tried here then published (TypeScript base 0.3.0), enforces a single way of writing each thing:

- the functions of a type are written as a property (`x: (km: number) => number`), never as a method;
- no `public`: `private` and `protected` are written, the rest is public without a keyword;
- `for...of` instead of `forEach`, `replaceAll` for a global regex, `Number.parseFloat` and `Number.NaN` instead of the globals, `import type { X }` instead of `import { type X }`;
- regexes have the `u` flag, no nested ternary, no `!!x` nor `+x` (write `x !== null`), no reassigned parameter, `console` reserved for `console.error` (turned off in `cli/`);
- with `--type-aware`: a class member that is never reassigned is `readonly`, a deprecated API is rejected, a `void` expression is only accepted as the body of an arrow function.

The React config (0.2.0) and the Vitest config (0.2.0) add their share of this series. An `XProps` type names its callbacks `onX`. A hook lives in a `useX.ts`, which only exports hooks (`hook-naming` plugin). No braces around a string in JSX. On the test side, `toStrictEqual` replaces `toEqual`, `toBe(true)` replaces `toBeTruthy()`, `toBeNull()` replaces `toBe(null)` and `toHaveBeenCalledTimes(1)` replaces `toHaveBeenCalledOnce()`.

Dropped after measuring: `unicorn/prefer-at` (without `noUncheckedIndexedAccess`, `.at(-1)` adds `undefined` where `[length - 1]` does not), `vitest/no-conditional-in-test` (it flags the `&&` in `expect` and the code passed to `page.addInitScript`), `react/no-array-index-key` (the five lists concerned never move, the index is the right key there) and `react/jsx-handler-names` (props pass store actions like `viewActions.toggle`, which it would want to rename to `handleX`).

The rules on `interface` (TypeScript base) and on selectors (`@brutalway/oxlint-config-zustand`) also go through `no-restricted-syntax`, each under its own plugin name.

`typescript/no-unnecessary-condition` and `typescript/strict-boolean-expressions` stay off: without `noUncheckedIndexedAccess`, `history[history.length - 1]` is typed non-null and these rules would ask to remove useful guards.

`react/immutability` is off: Oxlint 1.91.0 wrongly flags a `let` declared in an effect and reassigned by a closure of this effect, like `alive` in `web/src/features/graffiti/features/canvas/PaintWallContainer.tsx` ([oxc-project/oxc#28401](https://github.com/oxc-project/oxc/issues/28401)).

## Texts

`npm run messages -w web` runs `i18next-cli status` then `i18next-cli status --unused` (config `web/i18next.config.ts`). It rejects a key that is missing in a language and a key that the code no longer uses. `npm run typecheck` first generates the key types from the English JSON files (`i18next-cli types`), so `t('key')` with an unknown key does not compile.

`@brutalway/oxlint-config-i18next` (0.4.3) is in `extends` of `web/oxlint.config.ts` and rejects a hard-coded text in the code. It is blind to the JSX text placed under an uppercase constant and to a lone uppercase word ([Elnop/brutalway#200](https://github.com/Elnop/brutalway/issues/200) and [#201](https://github.com/Elnop/brutalway/issues/201)): a clean lint proves nothing about a docs content, it must be reviewed.

## Dependency direction

dependency-cruiser checks the direction of dependencies, in `src/`, `test/` and `plugins/`. The rules come from `@brutalway/dependency-cruiser-config`, and `web/.dependency-cruiser.cjs` only adds the parser options (`swc`, because dependency-cruiser 18 does not read TypeScript 7: it says so in a warning at every run). Since `@brutalway/dependency-cruiser-config` 0.18, an `import type` counts as a dependency everywhere, and `tsPreCompilationDeps` is no longer turned off:

- a layer only imports the layers below it: `web/src/shared/` knows neither the features nor `web/src/app/`, and a feature never goes up to `web/src/app/`;
- a feature never imports another feature (`no-cross-feature`), and a shared concept (`shared/features/<x>/`) does not import another shared concept (`no-cross-shared`);
- a sub-feature (`features/<x>/features/<y>/`) imports neither its neighbors (`no-cross-sub-feature`) nor the root of its feature, only the `shared/features/` of its feature, and this `shared/features/` knows no sub-feature (`no-cross-sub-shared`);
- the `shared/` of a feature is private: `src/app/` imports the orchestrator of the feature, never its `shared/` (`feature-shared-private`);
- an `XConfig.ts`, `XTypes.ts`, `XKeys.ts` or `XError.ts` file is a value: it only imports types, other values and JSON, not a file with logic (`value-kinds-are-leaves`), so that any test can import it;
- a unit test only imports its source and values at runtime (`unit-test-own-source`): what it needs otherwise is a typed double in `web/test/support/` (see `recordingSurface`), or a value;
- a presenter imports no store and no state hook, and a store lives at the root or in the `stores/` of its level;
- no import cycle;
- the prod code never imports a test file (`no-prod-to-tests`) nor a devDependency (`not-to-dev-dep`).

`core/` also runs in the browser: it imports no package, no `node:` module, no `cli/`, no `web/`. No rule checks it since `core/` no longer has a lint: the web build fails if `core/` imports a Node module.

`check-tree` (package `@brutalway/check-tree`) checks the tree in domains: a `shared/` only contains `features/` (and `domains/`), a file used by a single feature moves up into that feature with its test, and a shared concept whose files form two groups that do not import each other is split into two concepts (this is why `random` and `pixel-ratio` are next to `paint-engine`). It also rejects an empty folder and a category folder (`components`, `lib`, `types`...) that contains only one file. The `*.test.ts` and `*.test.tsx` files do not count as files of the folder: a test lives in `web/test/unit/`, at the path of its source. It also rejects two CSS files in a folder that is not `styles/`, and a CSS file next to a `styles/` folder. Since 0.2.0, it applies the same rule to hooks (`useX.ts`), types (`xTypes.ts`), configs (`xConfig.ts`), stores (`xStore.ts`) and `lib/` files (the other `.ts`, except `xContent.ts`): a single one stays at the root of its folder, from two on they go in `hooks/`, `types/`, `configs/`, `stores/` or `lib/`. Components follow the same rule with `components/` (a PascalCase `.tsx`, except `XContent`), then, inside `components/`, with `orchestrators/` (`XContainer`, `XLayout`, `XPage`) and `presenters/` (the others). The naming is that of the `presenters-are-pure` rule. This is why the two docs hooks are in `web/src/features/docs/hooks/`. Another project replaces the list of category folders with `--categories app,server,lib`.

knip (`web/knip.json`) reads the npm scripts and the Vite, Vitest and Playwright configs to find the entry points. It runs twice: on the whole project (including `web/plugins/`, which only the build reads), then with `--production`, where only the files of `src/` count (the `project` of `knip.json` marks `src/` with `!`). It rejects an export that nobody imports, even if its own file uses it, a file that nothing imports, an unused dependency and a package imported without being declared. An import from a test counts. `@swc/core` is ignored in `web/` because dependency-cruiser loads it by name (`parser: 'swc'`), which knip does not see.

`eslint-plugin-project-structure` was tried in place of the placement rules: it loads in Oxlint but checks the name of types rather than the annotation of props, cannot express "a single export, same name as the file", and adds ESLint and TypeScript 6 to the dependencies.

`.npmrc` writes exact dependency versions at every `npm install` (`save-exact`) and refuses to install with a Node version outside `engines` (`engine-strict`).

## Which kind of test to write

| Type | What it tests | Tool | Location and naming | Command (in `web/`) |
|---|---|---|---|---|
| Unit | a pure function or class (`lib/`, configs) | Vitest, in Node | `test/unit/…/Timeline.test.ts`, at the path of `Timeline.ts` | `npm run test:unit` |
| Component | a presenter alone, through its props and interactions | Vitest browser mode and `vitest-browser-react`, in Chromium | `test/unit/…/SkipButton.test.tsx`, at the path of `SkipButton.tsx` | `npm run test:component` |
| E2e | a flow in the built site, served by `vite preview` | `@playwright/test`, in Chromium | `web/test/e2e/<topic>.spec.ts` | `npm run e2e` |

- A unit test is in `web/test/unit/`, at the path of its source under `web/src/` (`src/shared/features/<concept>/lib/x.ts` has its test in `test/unit/shared/features/<concept>/lib/x.test.ts`). The extension chooses the type: `.test.ts` runs in Node, `.test.tsx` in the browser.
- An element is found by its role and accessible name (`getByRole('button', { name: /SKIP/ })`), never by a CSS class.
- Waiting is done with a retrying assertion (`expect.element(...)` in component tests, locators in e2e), never with a `setTimeout`.
- Only presenters are tested as components, since they receive everything by props. The containers and layouts read stores: the e2e covers them.
- An e2e test carries the tag of its browser (`@paintless` or `@painting`). What serves several files goes in `web/test/e2e/fixtures.ts`.
- A test must be able to fail: before keeping it, the code it protects is broken and the test is checked to turn red.

## Tests

The web tests run with Vitest (`web/vitest.config.ts`), which reuses `web/vite.config.ts` and therefore its aliases `@/`, `@core/` and `@dataset` and the `annotatedCode` plugin. The two projects (`unit` in Node, `component` in Chromium) read `test/unit/` and `test/integration/` (a test that drives a source with its direct dependencies), reset the mocks before each test (`mockReset: true`) and load `web/vitest.setup.ts`, which creates an i18next instance (`I18N_OPTIONS`, in English) and gives it to react-i18next, then clears after each test the font size set on `<html>`. A test reads `data.csv` or a `core/` source through a `?raw` import, like the prod code.

Each unit test of the web is in `web/test/unit/`, at the path of the file it tests: the test of `src/…/Timeline.ts` is `test/unit/…/Timeline.test.ts`. In the web, `npm run test:unit` only runs these tests. `npm run test:watch` reruns the unit and component tests on every change (so it also opens Chromium). `npm run coverage` measures coverage, with no threshold.

A component test (`*.test.tsx`) renders a presenter alone in a real Chromium, with Vitest browser mode and `vitest-browser-react`. It runs with `npm run test:component` in the web. Locally, Chromium must be installed once: `npx playwright install --only-shell chromium` in `web/`.

| Folder | What is tested |
|---|---|
| `web/test/unit/**/*.test.tsx` | components alone in Chromium: `SkipButton` (click, disappearance after the exit animation), `ViewToggles` (`aria-pressed`, view sent on click) |
| `web/test/unit/**/*.test.ts` | animated training plan, `Timeline`, `Scheduler`, `Slicer`, layer anchoring (`anchoredRectangle`), `PaintlessDirector`, spray can movement, selectors, number formatting and French-style input, chart geometry and `axisLayout`, extraction of the code displayed in the docs, computed figures of the docs, tab keys |

## Browser tests

The end-to-end tests are in `web/test/e2e/`, one file per topic, and run with `@playwright/test` (`web/playwright.config.ts`). Playwright starts `vite preview` on the build and stops it at the end. The config declares two projects, two Chromium: `paintless` without WebGL, `painting` with software WebGL (SwiftShader). Each test carries the tag of its browser (`@paintless` or `@painting`) and only runs on it. SwiftShader draws on the CPU: a wall that keeps dripping saturates the browser and slows down the next test. Before the reduced motion fix, a test went from 4 s alone to more than 60 s in the suite, blocked at the creation of its context. `fallbacks.spec.ts` now checks that with reduced motion the wall no longer does any WebGL drawing once displayed, and the `painting` project has a 90 s timeout instead of 60 s.

The browser of the e2e tests is in `fr-FR` (`locale` in `web/playwright.config.ts`), so the site opens in French; `layoutEnglish.spec.ts` switches to `en-US`.

`web/test/e2e/fixtures.ts` groups what is common: opening the app, waiting for it to be stable, running axe once the page is stable. It reuses `test`, `expect` and `axeViolations` from `@brutalway/playwright-fixtures`, whose automatic fixture makes any test fail during which the page throws a JavaScript error.

| File | Browser | What is checked |
|---|---|---|
| `web/test/e2e/accessibility.spec.ts` | both | axe and keyboard |
| `web/test/e2e/fallbacks.spec.ts` | both | without WebGL, reduced motion |
| `web/test/e2e/performance.spec.ts` | `painting` | click on *SKIP* |
| `web/test/e2e/zoom.spec.ts` | both | 200% zoom, narrow screens, 20 px default font |
| `web/test/e2e/build.spec.ts` | `paintless` | blurred background of the build |
| `web/test/e2e/language.spec.ts` | both | FR and EN switch from the dashboard and from the docs, numbers, remembered language |
| `web/test/e2e/layoutEnglish.spec.ts` | `paintless` | the zoom checks of `zoom.spec.ts`, in `en-US` |

- axe-core finds no violation on the dashboard and on the two docs tabs, nor once the wall is painted in WebGL. This second check was added after axe found in prod the wall canvas outside any page landmark: only the `paintless` project ran axe, so it never saw the wall.
- With the keyboard, DOC then Enter puts the focus on the docs and puts `#documentation` in the URL, a table of contents link puts it on its step, and the arrows, Home and End change tab.
- Without WebGL, the CHART view is active from the start.
- With reduced motion, without WebGL, TAG is active in under 10 s and the *SKIP* button never appears. With the software WebGL of the `painting` project, the final state painted at once and the dry wall are checked with a 30 s wait: the CPU rendering of the CI varies by 5 s from one run to the next (12.6 to 18 s for the same test on the same commit), and a 10 s limit failed there without any regression.
- A click on *SKIP* during the intro never blocks the page for more than one second (long tasks recorded with `PerformanceObserver`). Before the background computation, this click froze the page for more than 6 s on this Chromium.
- The blurred background of the docs (`backdrop-filter`) is indeed present in the CSS of the build. The Vite 8 minification (lightningcss) only keeps the last of the two declarations `backdrop-filter` and `-webkit-backdrop-filter`. When the prefix was last, the standard version disappeared in prod and Chrome no longer showed any blur. The blur stayed visible in dev, where the CSS is not minified.

Locally, Chromium must be installed once: `npx playwright install --only-shell chromium` in `web/`. After a failure, `npx playwright show-report` in `web/` opens the HTML report, with the trace of each test that failed.

The paint rendering (`PaintEngine`, `AnimationDirector`) has no automatic test: it is checked by eye in the browser.
