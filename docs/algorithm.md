# Algorithm

Linear regression with one variable (the mileage), trained by gradient descent.

## 1. Hypothesis

The model is a line:

```
estimatePrice(mileage) = θ0 + (θ1 * mileage)
```

- `θ0`: the intercept, the estimated price of a car at 0 km.
- `θ1`: the slope, the change in price per kilometer driven (negative here).

Before any training, `θ0 = θ1 = 0`, so every estimate is 0.

Code: [`core/estimatePrice.ts`](../core/estimatePrice.ts).

## 2. Cost function

To measure how well the line fits the data, we use the mean squared error (divided by 2):

```
J(θ0, θ1) = 1/(2m) * Σ (estimatePrice(mileage[i]) - price[i])²
```

`m` is the number of examples in the dataset (24 lines in `data.csv`).

Training means looking for the `θ` that minimize `J`. The `1/2` is a convention: it simplifies the derivative and does not change the minimum.

Code: `cost` in [`core/metrics.ts`](../core/metrics.ts).

## 3. Gradient descent

The partial derivatives of `J` give the formulas required by the subject:

```
tmpθ0 = learningRate * 1/m * Σ (estimatePrice(mileage[i]) - price[i])
tmpθ1 = learningRate * 1/m * Σ (estimatePrice(mileage[i]) - price[i]) * mileage[i]

θ0 = θ0 - tmpθ0
θ1 = θ1 - tmpθ1
```

At each iteration, we take a small step in the direction where the cost decreases the fastest. The `learningRate` sets the size of that step.

### Simultaneous update

Both sums are computed with the same `θ`, the ones from before the iteration. `θ0` and `θ1` are only updated once both `tmp` values are computed. If `θ0` were updated before computing `tmpθ1`, `tmpθ1` would use an already modified `θ0`: it would no longer be the gradient of `J`.

In [`core/gradientStep.ts`](../core/gradientStep.ts), a single loop accumulates both sums, then the function returns a new `{ theta0, theta1 }` object. The old one is never modified.

## 4. Why normalize the mileage

Mileages range from 22,899 to 240,000. With values this large, the cost is billions of times more curved along `θ1` than along `θ0`: the curvature along `θ1` is the mean of `mileage[i]²`, about 1.3 × 10¹⁰, against 1 for `θ0`. At the start, the gradient of `θ1` is already about 92,000 times larger than that of `θ0`.

- for `θ1` not to diverge, the learning rate would have to be below about 1.55 × 10⁻¹⁰;
- with such a small step, `θ0` would barely move, and millions of iterations would be needed.

For example, without normalization and with a learning rate of 0.1, `θ1` heads to −∞ from iteration 34. This is why the program always normalizes.

### Min-max normalization

The mileages are brought into `[0, 1]` for training only:

```
km_norm = (km - min) / (max - min)
```

Both gradients are then of the same order of magnitude. On this dataset, any learning rate below about 1.76 converges. This bound is 2/λmax, where λmax is the largest eigenvalue of the matrix `[[1, mean(x)], [mean(x), mean(x²)]]` of the normalized km. [`core/maxStableLearningRate.ts`](../core/maxStableLearningRate.ts) computes it (1.7599 on `data.csv`), and the web slider uses it to warn before starting a training that will diverge. With min-max normalization, any learning rate ≤ 1 converges, whatever the dataset.

Code: [`core/normalize.ts`](../core/normalize.ts).

### Back to the original scale

The `θ` learned on the normalized km (`θ0n`, `θ1n`) cannot be used as is on a raw km. We expand:

```
price = θ0n + θ1n * (km - min) / (max - min)
      = (θ0n - θ1n * min / (max - min)) + (θ1n / (max - min)) * km
        \__________ θ0 ___________/     \______ θ1 ______/
```

So:

```
θ0 = θ0n - θ1n * min / (max - min)
θ1 = θ1n / (max - min)
```

These `θ` (on raw km) are the ones that are saved. `predict` therefore applies the subject's hypothesis as is, knowing nothing about the normalization.

## 5. The `trainSteps` generator

[`core/trainSteps.ts`](../core/trainSteps.ts) exposes the training as a generator. At each iteration, it yields:

```ts
{ iteration, theta0, theta1, cost }   // θ already brought back to raw km
```

- Iteration `0` is the initial state (`θ0 = θ1 = 0`).
- The cost is always computed on the raw data (original km), like the one we are trying to minimize.
- If a `θ` or the cost becomes non-finite (`Infinity` or `NaN`), the generator yields that step then stops: this is the divergence signal. The cost overflows before the `θ`: at `--lr 1.8`, the `θ` stay finite until the end while the cost is `Infinity` from iteration 7739.

The same generator serves two uses:
- the CLI runs through it to the end and keeps the last step;
- the web app consumes it frame by frame to animate the line.

## 6. Verification

A simple linear regression also has an exact solution (least squares):

```
θ1 = Σ (km - mean_km)(price - mean_price) / Σ (km - mean_km)²
θ0 = mean_price - θ1 * mean_km
```

The project does not use it, since the subject requires gradient descent. It only serves to check the result.

| | θ0 | θ1 |
|---|---|---|
| Exact solution | 8499.599649933 | −0.021448963592 |
| Gradient descent (lr 0.5, 10,000 iterations) | 8499.599649933 | −0.021448963592 |

## 7. Precision (bonus)

[`core/metrics.ts`](../core/metrics.ts) provides three measures, computed on the dataset:

| Measure | Value on `data.csv` | Meaning |
|---|---|---|
| R² | 0.733 | 73% of the price variance is explained by the mileage |
| RMSE | ≈ 668 | typical error, penalizes large errors more |
| MAE | ≈ 558 | mean absolute error |

## 8. Model limits

Beyond about 396,000 km, the line goes below zero and the estimated price becomes negative. The model extends the line outside the data and does not know that a price is positive.

There is only one variable: the age, brand or condition of the car are ignored. That partly explains why R² is only 0.73.
