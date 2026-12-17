# ft_linear_regression

42 - Linear regression with gradient descent.

This project predicts the price of a used car from its mileage. The model is a line, `price = θ0 + θ1 × km`, whose parameters are learned by gradient descent on a dataset of 24 cars. Everything is coded by hand, without any machine learning library.

It consists of:

- two command-line programs (mandatory part): `train` learns θ0 and θ1, `predict` estimates a price;
- a precision program (bonus): `precision` prints the R² and RMSE of the trained model;
- a web app (bonus, work in progress) that animates the training and shows the model's precision: <https://elnop.github.io/ft_linear_regression/>

All of it is written in TypeScript. The core of the algorithm (`core/`) is shared between the CLI and the web app. It holds what `train` and `predict` need (the mandatory part), the precision measures `R²` and `RMSE` (the precision program, the bonus the subject asks for), and the cost function (`core/cost/`): the subject does not require it, but training computes it at each step to detect a divergence, and the web app draws its curve. The web app (`web/`) is the other bonus.

## Requirements

- Node.js ≥ 26, which runs TypeScript directly, without compilation. With nvm, `nvm use` reads the version from `.nvmrc`.
- npm to run the scripts. The CLI has no dependencies: `npm install` is only needed for the web app and type checking. Without npm, `node cli/train.ts` and `node cli/predict.ts` also work.

## Usage

### Train the model

```
npm run train
```

```
Dataset: data.csv (24 samples)
Training: lr=0.05, iterations=10000
Done: theta0=8499.599649933207  theta1=-0.02144896359170222
Saved to model.json
```

Options:

```
npm run train -- [dataset.csv] [--lr <rate>] [--iterations <n>]
```

| Option | Default | Purpose |
|---|---|---|
| `dataset.csv` | `data.csv` | `km,price` dataset to use |
| `--lr` | `0.05` | learning rate |
| `--iterations` | `10000` | number of iterations |

### Predict a price

```
npm run predict
```

```
Mileage (km): 100000
Estimated price: 6354.70
```

Before any training, θ0 = θ1 = 0 and the prediction is 0. On error (invalid input, corrupted file…), the programs print a message on the error output and exit with code 1.

### Measure the precision (bonus)

```
npm run precision
```

```
R²:   0.7330
RMSE: 667.57
```

### Web app

```
npm install
npm run web
```

## Structure

```
core/    pure algorithm, one function per file by domain, no dependencies: dataset, model, scaling, training, guards (mandatory, for train and predict), cost (the cost function and its errors), precision (bonus of the subject)
cli/     train and predict (mandatory), precision (bonus)
web/     React app (bonus), it animates the training
docs/    detailed documentation
```

## Documentation

| Document | Content |
|---|---|
| [docs/algorithm.md](docs/algorithm.md) | hypothesis, cost, gradient descent, normalization, verification |
| [docs/architecture.md](docs/architecture.md) | code organization and technical choices |
| [docs/cli.md](docs/cli.md) | full reference of the three programs and their errors |
| [docs/web/](docs/web/README.md) | web app: rendering, architecture, styles, accessibility, checks, GitHub Pages deployment |
