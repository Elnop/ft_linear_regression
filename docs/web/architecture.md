# Web architecture

How the code in `web/src/` is organized, and who is allowed to write where. The rendering is described in [rendering.md](rendering.md), the automatic checks in [checks.md](checks.md).

## Vocabulary

- *graffiti*: the feature that paints, that is, the engine, the animation, the spray can and the stickers.
- *wall* (`wall` in the code): the painted surface, the photo and the canvas. The `wall` view of the dashboard is the one that places its layers (axes, price marker) directly on the wall, as opposed to the CHART and DATA views.
- *iteration*: one step of gradient descent. *Pass*: an iteration that is painted (0, 1, 2, 4, 8… and the last one).

## Code organization

```
web/src/
├── main.tsx
├── app/                                App: places GraffitiLayout and DashboardLayout; createI18n, I18nConfig, locales/
├── features/
│   ├── graffiti/                       the painted wall
│   │   ├── GraffitiLayout.tsx          assembles the sub-features and starts the animation
│   │   ├── shared/features/            paint-engine (engine contract: Layer, Engine, Surface, Job, engineStore, flow physics), random, easing, pixel-ratio, logo
│   │   └── features/
│   │       ├── canvas/                 the engine: PaintWallContainer, PaintEngine, PaintLayer, Scheduler, WebGL renderer
│   │       ├── animation-director/     chains title, points and lines, without an interface
│   │       ├── spray-can/              the spray can that follows the nozzle
│   │       └── stickers/               the stickers
│   ├── dashboard/                      the interface placed on the wall
│   │   ├── components/                 orchestrators/ (the Dashboard*Layout) and presenters/
│   │   ├── shared/features/            dashboard-state (mileage, displayed view, animation and regression readout), formatting, panels (panel style)
│   │   └── features/
│   │       ├── training/               TAG, wipe, learning rate, SKIP
│   │       ├── views/                  CHART and DATA buttons, and the views they show (wall axes, chart, dataset)
│   │       ├── prediction/             mileage field and price marker on the wall
│   │       └── regression-readout/     θ and iteration, cost, precision (read-only)
│   ├── docs/                           embedded documentation (content, tabs, locales/)
│   └── language-switch/                the FR | EN selector and the memory of the language
└── shared/
    └── features/                       one folder per concept, used by several features
        ├── regression/                 dataset, θ, metrics, cost history, divergence, learning rate
        ├── cost/                       the cost J of a line on the dataset (`cost`)
        ├── animation-playback/         where the animation stands: phase, visible points, training in progress, actions
        ├── scene/                      the scene: layout, chart frame, title, root size
        ├── type-scale/                 the fluid text levels
        ├── palette/                    the paint colors, set on :root
        ├── scroll/                     smooth scrolling, reduced motion
        └── documentation/              the identifier of the documentation section
```

The code is organized in layers, and a layer only imports the layers below it: `web/src/app/` → `web/src/features/` → `web/src/shared/`. The principle comes from Feature-Sliced Design, but only the layers are kept: the folders inside keep their React names.

- A feature puts its sub-features in its own `features/` folder, next to its `shared/features/` and its technical folders, as `web/src/` does for features. What is used by several sub-features goes in the `shared/features/` of the feature.
- A `shared/` only contains `features/` (and `domains/`), at every level: a shared concept is a `shared/features/<concept>/` folder. This folder imports neither another shared concept, nor a sub-feature, and nobody outside the feature imports it (`feature-shared-private`). A file that serves a single feature moves up into that feature, with its test.
- A feature never imports another feature. What two features share goes down into `web/src/shared/features/`: graffiti writes `web/src/shared/features/regression` and `web/src/shared/features/animation-playback` during the animation, and the dashboard reads them.
- A state does not import another state. The link between the animation and the regression is made by the graffiti director.

The root of a feature assembles its sub-features, and `App.tsx` only uses these assemblies:

- `web/src/features/graffiti/GraffitiLayout.tsx` places the canvas, the stickers and the spray can, and starts the animation (`useAnimationDirector`);
- `web/src/features/dashboard/components/orchestrators/DashboardLayout.tsx` places all the dashboard panels and receives the documentation as a prop (`documentation={<DocumentationPage />}`), which spares it from importing the docs feature.

The result type shared with the CLI (`Metrics`) is in `core/types/CoreTypes.ts`. What only the site needs is in `web/`: `cost` (`web/src/shared/features/cost/cost.ts`), which the animation director and the docs use to compute the cost of each state, and the `CostPoint` type (`web/src/shared/features/regression/RegressionTypes.ts`).

## Texts and language

The site is in English and in French, with i18next and react-i18next. No text is hard-coded in a component: it lives in a `locales/<language>/<namespace>.json` file of its feature, and the code reads it with `t('key')` or `<Trans>`.

- Four namespaces: `app` (`web/src/app/locales/`, the language selector), `dashboard`, `docs` and `graffiti`, each in the folder of the feature with the same name. `i18next.config.ts` places each file this way, and `web/src/app/I18nConfig.ts` assembles them in `I18N_OPTIONS` (value: language `en`, fallback `en`, default namespace `app`).
- `web/src/app/createI18n.ts` creates the instance, `web/src/main.tsx` provides it to `I18nextProvider` with the language from `preferredLanguage()` (saved, otherwise the browser's, otherwise `en`) and calls `followLanguage()`, which saves the choice and updates `<html lang>`.
- The FR | EN selector (`LanguageSwitchContainer`, `language-switch` feature) is displayed in two places: in the dashboard bar and in the docs header. `App.tsx` passes it as a prop (`languageSwitch`) to `DashboardLayout` and to `DocumentationPage`, which therefore do not import the feature.
- Numbers are formatted by the active language. In the dashboard, the orchestrators read the language and pass already formatted strings to the presenters (`formatNumber(value, language, decimals)` and `formatLearningRate(value, language)`). In the docs, the i18next number formatter takes care of it (`{{count, number}}`), and `scientificParts` splits very large numbers so that the message assembles them.
- A docs step (`DocStep`) has an `id`, a `sectionId` and React nodes (`title`, `aside`, `children`) that read their texts in `docs.json`. The title of a section is written once, in `sections.<id>`.

The text lint (`@brutalway/oxlint-config-i18next`) does not see the JSX text placed under an uppercase constant nor a lone uppercase word (brutalway issues [#200](https://github.com/Elnop/brutalway/issues/200) and [#201](https://github.com/Elnop/brutalway/issues/201)): any docs text that is added is reviewed by hand. The checks are in [checks.md](checks.md).

## The scene

The geometry of the page is computed in a single place. `sceneFor(width, height, rem)` (`web/src/shared/features/scene/lib/sceneFor.ts`) returns the scene, where `Scene.rem` is the root size: margins, wide or narrow mode, chart frame, title rectangle and lines, top of the dashboard. `web/src/shared/features/scene/sceneStore.ts` is the only code that reads the window size: the width without the scrollbar (`clientWidth`, like the fixed canvas), the height with `innerHeight` (which follows the address bar on mobile). `rem` comes from `readRem()` (`web/src/shared/features/scene/lib/readRem.ts`). It listens to `resize` and also observes `<html>`, whose width changes without a `resize` event when a scrollbar appears. It recomputes at most once per frame, and only publishes a new scene if the size or `rem` really changed. A font size changed in the browser triggers no event: an invisible probe (`height: 1rem`) is observed, and its height detects the change. Components read it with `useScene()`, the mist of the spray can subscribes to it, and the director, which is not a component, reads the scene from the store it receives. When `rem` changes, `AnimationDirector` re-anchors the painted wall, as for a window size change.

The two views of the chart (the axes placed on the wall and the plain-background chart of the CHART button) share `axisLayout` (`web/src/features/dashboard/features/views/lib/axisLayout.ts`): from the frame, it computes the grid lines and the position of the ticks. Each view keeps its own style.

## The director

`useAnimationDirector` chooses a director and does nothing else: `AnimationDirector` when the engine is published, `PaintlessDirector` when it failed, none before. The director receives its dependencies (`playback`, `regression`, `samples`, `reducedMotion`), publishes its actions (`skip`, `train`, `replay`) in `animationPlaybackStore` when it is created and resets both stores in `destroy()`. It is the only code that writes in these two states.

`AnimationDirector` plays the animation with a `Timeline`. Each `restart()` returns a `Run` that knows how to wait (`sleep`, `wait`), that is cancelled as soon as the next run starts (its `signal` is then aborted), and that carries its mode: animated or instant. `WallPainter` and `paintTitle` receive this run to know how to paint.

The final state costs about one second of drop-by-drop simulation (0.8 to 1.2 s measured in a browser, more than 3 s in headless Chromium). The director therefore never computes it in one block. At the start of the intro and of each training, it launches an instant run on a second `Timeline`, which paints the final state in an `OffscreenWall`: offscreen layers that the engine does not draw. `paintFinalWall` paints the points there, the title if needed, the passes and the repainted points, then dries the layers for 1.5 s (simulated time). The work is cut up by a `Slicer`: 6 ms, then it gives control back to the browser. When the animation goes all the way through, this computation is abandoned.

*SKIP* pauses the displayed painting (`hold()`), moves the slices to 40 ms and waits for the computation to finish, then `adopt()` replaces all the layers at once. If the computation is already done, it is immediate. With reduced motion, the director does not play the animation: it directly waits for the final state computed this way.

A resize does not recompute anything right away. Each layer is anchored to a region of the scene (`anchor`: the chart or the title), and `reanchor()` redraws it at its new place on every event, like an image: the lines and the title are stretched with their region, the points are only moved to stay round. 300 ms after the last event, the final state is recomputed in the background at the new size, then it replaces the stretched version with a 250 ms fade. During the intro, a height change of less than 15% at equal width (the address bar on mobile) does not trigger this recomputation, the wall is realigned at the end of the intro.

## The engine

The engine contract is in `web/src/features/graffiti/shared/features/paint-engine/types/`: `Layer`, `Surface`, `Engine`, `Job`. The `Renderer` type is in `web/src/features/graffiti/features/canvas/types/RendererTypes.ts`, private to `canvas`. The implementation (`PaintEngine`, `PaintLayer`, `Scheduler`, the WebGL renderer) is private to the `canvas` sub-feature, which creates the engine and publishes it in `engineStore`. The other sub-features only depend on the contract: `animation-director` and `spray-can` receive an `Engine`. An `XTypes.ts` file is a value without logic, which only imports types and other values: it cannot name a class, so `PaintLayer implements Layer`, `PaintEngine implements Engine` and `Slicer implements Pacer`. The motion of the ink (`stepFlow`, `flowLayer`) is shared between the engine and the offscreen computation, it stays in `paint-engine`.

`PaintEngine` keeps the WebGL canvas, the renderer, the layers and the animation loop, and tracks the canvas size and the screen density. It implements `Surface`, like `OffscreenWall`, so the same code paints on screen or offscreen. `Scheduler` advances the nozzle jobs and the layer fades, and settles their promises, including those of the work abandoned by a `clear()`. It has no DOM, which makes it testable. The roughness of the wall is only recomputed at the first layer created after a resize.

The spray can subscribes to `onActivity`: its loop stops when it has fallen and no job is running, and restarts at the next job.

## Files and naming

Each level puts its files in the same folders:

| Folder | Contents |
|---|---|
| `components/orchestrators/` | components that read the stores (`XContainer`, `XLayout`, `XPage`) |
| `components/presenters/` | components that display what is passed to them by props (`XProps`) |
| `hooks/` | React hooks (`useX.ts`) |
| `lib/` | functions and classes, without exported types or constants |
| `stores/` | Zustand stores (`xStore.ts`) |
| `types/` | exported types, one `XTypes.ts` per domain |
| `configs/` | exported constants, one `XConfig.ts` per domain |
| `styles/` | CSS |
| `XContent.ts` | documentation texts, one `XContent.ts` per topic, at the root of the feature (only in `docs/`) |

A category folder that contains only one file disappears and the file moves up one level. `check-tree` checks it, and also rejects two CSS files in the same folder without `styles/`, and a CSS file placed next to a `styles/` folder.

- A file that exports only one thing carries its name (`hexToRgb.ts`, `PaintEngine.ts`, `theoryHref.ts`).
- A family of functions of the same trade shares a lowercase file named after that trade (`nozzle.ts`, `training.ts`, `animationPlaybackSelectors.ts`). Two different trades go in two files.
- A store has the same shape everywhere: `xStore.ts` exports the store and its actions (`xActions`), and a `useX.ts` hook reads it.
- The props of a component `X` have a type named `XProps`, never an object written in the signature.

The placement of the types and constants of the table above and the typing of props are checked by `@brutalway/oxlint-config-typescript` and `@brutalway/oxlint-config-react`, the file names and the shape of the stores by `@brutalway/eslint-plugin-file-named-after-export` and `@brutalway/eslint-plugin-store-layout`, the absence of comments by `eslint-plugin-no-comments`, `index.ts` files and a bare `types.ts` by `eslint-plugin-check-file` (see [checks.md](checks.md)).

All imports go through an alias, even between neighbors: `@/` for `web/src`, `@core/` for `core/`, `@dataset` for `data.csv`. Oxlint rejects `./` and `../`.

## Stores

The shared state lives in Zustand stores, one per domain, each with a single writer:

| Store | Contents | Written by |
|---|---|---|
| `web/src/features/graffiti/shared/features/paint-engine/engineStore.ts` | the paint engine, or its failure | `PaintWallContainer` (`engineActions`) |
| `web/src/shared/features/scene/sceneStore.ts` | the scene computed for the window size | the `resize` listener and the `<html>` observer |
| `web/src/shared/features/animation-playback/animationPlaybackStore.ts` | phase, visible points, training in progress, painted wall or not, actions | the active director |
| `web/src/shared/features/regression/regressionStore.ts` | dataset, θ, iteration, metrics, cost history, divergence | the active director, through the `regressionActions` it receives |
| `web/src/features/dashboard/features/training/trainingOptionsStore.ts` | learning rate | the dashboard slider (`setLearningRate`) |
| `web/src/features/dashboard/shared/features/dashboard-state/stores/predictionStore.ts` | entered mileage | the prediction field (`predictionActions`) |
| `web/src/features/dashboard/shared/features/dashboard-state/stores/viewStore.ts` | displayed view (wall, chart, data) | the CHART and DATA buttons (`viewActions`) |

Components read the states with `useAnimationPlayback`, `useRegression` and `useTrainingOptions`, the dashboard stores with `useKm` and `useView`, the engine with `useEngine`. The dashboard selectors (`selectIntro`, `selectCanSkip`, `selectUsableThetas`...) are in `web/src/features/dashboard/shared/features/dashboard-state/lib/`.

The dashboard reads `selectCanSkip` to show *SKIP* during the intro and during a restarted training. `useView` does not always return the chosen view: when the director announces that it is not painting (`painted: false`, set by `PaintlessDirector`), the "wall" view is replaced by the chart (`shownView`).

The divergence warning of the slider is lit by `regressionStore` (`diverged`): the director sets it when a training ends on a diverged run, which `TrainingRecorder` detects when a θ or the cost of a step is no longer finite, or when the last cost is above the first.
