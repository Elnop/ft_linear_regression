# Command-line programs

The two programs of the mandatory part (`train`, `predict`) and the bonus precision program (`precision`). They require Node ≥ 26 and no npm dependency.

## `train`

Reads a dataset, trains the model and saves `θ0` and `θ1` in `model.json`.

```
npm run train -- [dataset.csv] [--lr <rate>] [--iterations <n>]
```

Equivalent without npm: `node cli/train.ts [arguments]`.

| Argument | Default | Description |
|---|---|---|
| `dataset.csv` | `data.csv` | `km,price` CSV file |
| `--lr <rate>` | `0.05` | learning rate, strictly positive number |
| `--iterations <n>` | `10000` | number of gradient descent steps, integer ≥ 0 |
| `-h`, `--help` | | prints the help |

With `npm run`, the `--` is needed to pass the options to the program rather than to npm.

### Examples

```
$ npm run train
Dataset: data.csv (24 samples)
Training: lr=0.05, iterations=10000
Done: theta0=8499.599649933207  theta1=-0.02144896359170222  cost=222822.62
Saved to model.json
```

Learning rate too large:

```
$ npm run train -- --lr 3
Dataset: data.csv (24 samples)
Training: lr=3, iterations=10000
Error: training diverged at iteration 498, model not saved (try a smaller --lr)
```

### Dataset format

- First line: the exact header `km,price` (case and surrounding spaces are ignored).
- Then one line per car: two numbers separated by a comma.
- Empty lines are ignored.
- `km` cannot be negative.
- At least one data line is required, and at least two different mileages (the km are normalized for training).

## `predict`

Loads `model.json`, asks for a mileage and prints the estimated price.

```
$ npm run predict
Mileage (km): 100000
Estimated price: 6354.70
```

Equivalent without npm: `node cli/predict.ts`.

- If `model.json` does not exist (no training yet), `θ0 = θ1 = 0` and the estimated price is `0.00`, as the subject requires.
- The mileage must be a positive decimal number written plainly: `42`, `42.5`. The notations `1e5` or `0x10` are deliberately rejected. The rule is written only once, in `parseMileage` ([`core/dataset/parseMileage.ts`](../core/dataset/parseMileage.ts)), and the web app uses the same one for its prediction field.

## `precision` (bonus)

Computes the precision of the trained model on a dataset.

```
$ npm run precision
Model: theta0=8499.599649933207  theta1=-0.02144896359170222
Dataset: data.csv (24 samples)
R²:   0.7330  (share of the price variance explained by the mileage)
RMSE: 667.57  (typical error, large errors weigh more)
MAE:  557.84  (mean absolute error, 8.8% of the mean price)
```

Equivalent without npm: `node cli/precision.ts [dataset.csv]` (`data.csv` by default).

- The model must be trained first: without `model.json`, the program stops with `model.json not found, run the training first (npm run train)`.
- The measures are explained in [algorithm.md § 7](algorithm.md#7-precision-bonus).

## Error handling

On error, the three programs write `Error: …` on the error output (stderr) and exit with code 1, without a stack trace.

Ctrl+C during input prints `Interrupted` and exits with code 130.

### Cases handled by `predict`

| Situation | Message |
|---|---|
| empty input or spaces | `no mileage given` |
| Ctrl+D without input | `no mileage given` |
| `abc`, `-5`, `1e5`, `0x10`, `12 34` | `invalid mileage "…", expected a non-negative number of km` |
| number too large to be represented (hundreds of digits) | same `invalid mileage "…"` message |
| unreadable `model.json` (permissions, directory…) | `cannot read model.json: <code>` |
| `model.json` that is not JSON | `model.json is not valid JSON, run the training again` |
| `model.json` without numeric `theta0` / `theta1` | `model.json is corrupted, run the training again` |

A missing `model.json` is not an error (θ = 0). A `model.json` that exists but is invalid is one: silently returning 0 would hide the problem.

### Cases handled by `train`

| Situation | Message |
|---|---|
| `--lr` non-numeric, zero or negative | `--lr must be a positive number, got "…"` |
| `--iterations` not an integer or negative | `--iterations must be a non-negative integer, got "…"` |
| unknown option, missing argument | `parseArgs` message followed by the help |
| several CSV files | `expected at most one dataset file` |
| missing file, directory, permissions | `cannot read "<file>": ENOENT` (or `EISDIR`, `EACCES`…) |
| invalid CSV | `<file>: line <n>: …` (header, number of fields, non-numeric value, negative km, empty dataset) |
| all km identical | `cannot normalize: all mileages are identical` |
| divergence | `training diverged at iteration <n>, model not saved (…)` |
| `model.json` cannot be written | `cannot write model: <code>` |

On divergence, `model.json` is left as is: the last valid model is kept.

### Cases handled by `precision`

| Situation | Message |
|---|---|
| `model.json` missing | `model.json not found, run the training first (npm run train)` |
| `model.json` unreadable, not JSON or corrupted | same messages as `predict` |
| CSV file missing or invalid, several files, unknown option | same messages as `train` |

Unlike `predict`, a missing `model.json` is an error: measuring the precision of θ = 0 would make no sense.

## Code organization

The three programs share a few modules, each with a single role. The computation itself comes from `core/`.

| File | Role |
|---|---|
| [`cli/train.ts`](../cli/train.ts) | `train` program |
| [`cli/predict.ts`](../cli/predict.ts) | `predict` program |
| [`cli/precision.ts`](../cli/precision.ts) | `precision` program |
| [`cli/parseCli.ts`](../cli/parseCli.ts) | `parseCli`: `[dataset.csv]` argument, options, `--help` and usage errors |
| [`cli/loadDataset.ts`](../cli/loadDataset.ts) | `loadDataset`: reads the file and passes it to `parseDataset` |
| [`cli/model.ts`](../cli/model.ts) | `readModel` / `writeModel`: reading, validating and writing `model.json` |
| [`cli/process.ts`](../cli/process.ts) | `fail` (`Error: …` message on stderr, code 1) and `errorCode` |
