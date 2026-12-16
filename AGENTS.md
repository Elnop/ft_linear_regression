# Working on this project

Linear regression in TypeScript: `core/` (the algorithm, no Node or DOM), `cli/` (train, predict, precision) and `web/` (Vite + React app that animates the training). Conventions are enforced by tools. `docs/web/architecture.md` explains how the web app is organized and `docs/web/checks.md` lists each rule with the tool that enforces it.

## Before saying a change is done

Run `npm run check`: `brutal-check` runs every check described in `docs/web/checks.md` (including the docs, exact versions and secrets, run from the root) and names the ones that fail. Each message says what to change. Then `npm test`, and `npm run e2e` when the change is visible on screen.

## Conventions to know first

- `web/src/app/` composes the features, `web/src/features/` has one folder per feature, `web/src/shared/features/` has one folder per concept for code used by several features. A feature's `shared/` follows the same shape (`shared/features/<concept>/`) and stays private to it. A layer only imports the layers below it, a feature never imports another feature, and a shared concept does not import another one.
- A file `XConfig.ts`, `XTypes.ts`, `XKeys.ts` or `XError.ts` is a value: it only imports types, other values and JSON. A type therefore does not name a class: it describes its shape and the class implements it. Lines are at most 100 columns.
- A component is either an orchestrator (`XContainer`, `XLayout`, `XPage`), which composes presenters and is the only one to read state through hooks, or a presenter that only receives props. `web/src/app/` imports a feature's orchestrators, never its presenters.
- Styles live in one sheet per feature, and a color is a `var()` of a token from `web/src/app/globals.css`.
- A unit test is in `web/test/unit/`, at the path of its source under `web/src/`, and imports from `src/` only its source and values (`xConfig.ts`, `xTypes.ts`); a test that drives a source with its direct dependencies is in `web/test/integration/**`. A helper shared by several tests goes in `web/test/support/` (alias `@test-support/`). E2E tests are in `web/test/e2e/` (alias `@test-e2e/`).
- `core/` imports no package, no `node:` module, no `cli/`, no `web/`.
- Displayed texts are in `web/src/**/locales/<language>/*.json` (`en` and `fr`), never hardcoded in a component; the lint does not see all the JSX text of a doc, so it is reviewed by hand.
- No comments, no relative imports (use `@/`, `@core/`, `@dataset` instead), no `index.ts`.

## When a brutalway tool gets in the way

The checks and their configs come from [brutalway](https://github.com/Elnop/brutalway). When one of them rejects valid code, lets through a case it should catch, crashes, or prints a message that does not say what to change, do not silently work around it with an `oxlint-disable` or a disabled rule. Tell the user what is blocking and offer to report it to brutalway, with a draft (the package and its version, the smallest code that shows the problem, the message, what was expected), then wait for their agreement before opening anything.
