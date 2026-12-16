# Web app (bonus)

> Status: integrated. The paint engine, the intro sequence, the tagged title, the interface and the embedded documentation are in place. The full flow was tested in headless Chromium, with and without WebGL, with the keyboard and with reduced motion. Still to validate: smoothness on mobile and the rendering with a real screen reader.

Published on GitHub Pages: <https://elnop.github.io/ft_linear_regression/>

## Goal

Cover the three bonuses of the subject visually:

- display the data on a chart;
- draw the regression line on that same chart;
- display the precision of the algorithm (R², RMSE, MAE).

The app trains the model itself in the browser with the functions of `core/`, the same ones as the CLI. It consumes the `trainSteps` generator frame by frame, which makes it possible to animate the line while it converges. You can also change the learning rate to watch the training diverge (above about 1.76).

## Bonus compliance

- Data on a chart: the 24 points are painted at their exact coordinates. The axes (ticks in km and in price, titles) stay readable over the wall, and the CHART button shows the same chart on a plain background.
- Regression line on the same chart: the last line, alone in color, is the regression on the whole dataset. The web uses the same default settings as `npm run train` (`core/configs/TrainingConfig.ts`), so the θ0 and θ1 shown are those of `model.json`.
- Precision program: `npm run precision` on the command line, and R², RMSE, MAE shown in the interface.

## Contents

| Document | Contents |
|---|---|
| [rendering.md](rendering.md) | art direction, animation sequence, paint engine, mode without WebGL |
| [embedded-docs.md](embedded-docs.md) | the documentation displayed under the wall: content, code extracted from `core/`, computed figures |
| [architecture.md](architecture.md) | layers, features, scene, director, engine, stores, naming rules |
| [styles.md](styles.md) | palette, CSS tokens, organization of the stylesheets, values duplicated between TS and CSS |
| [accessibility.md](accessibility.md) | structure, keyboard, focus, reduced motion, contrast, and how it is checked |
| [checks.md](checks.md) | lint, dependency direction, which kind of test to write, tests, CI |

## Stack

| Tool | Role |
|---|---|
| Vite 8 | dev server and build |
| React 19 | interface |
| Motion | interface animations |
| Zustand | shared state, one store per domain |
| WebGL2 | rendering of the paint engine, without a library |
| Oxlint | lint (typed TypeScript rules through tsgolint, compatible with TypeScript 7) |
| dependency-cruiser | direction of dependencies between layers, no cycles |

The dataset is imported at build time with `import raw from '@dataset?raw'`. It is embedded in the bundle, with no network request.

## Run locally

```
npm install
npm run web        # dev server
npm run build      # production build in web/dist
```

## Deployment

- The workflow [`.github/workflows/deploy.yml`](../../.github/workflows/deploy.yml) checks, tests, builds and deploys on every push to `main` (details in [checks.md](checks.md)).
- You must have enabled *Settings → Pages → Source: GitHub Actions* once on the GitHub repo.
- `base: '/ft_linear_regression/'` in `web/vite.config.ts` is mandatory: the site is served from a subfolder, and without this setting the assets do not load.
- GitHub Pages only serves static files and does not handle client-side routes: the app fits in a single page.
