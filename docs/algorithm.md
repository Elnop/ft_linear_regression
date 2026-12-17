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

Code: [`core/model/estimatePrice.ts`](../core/model/estimatePrice.ts).

## 2. Cost function

To measure how well the line fits the data, we use the mean squared error (divided by 2):

```
J(θ0, θ1) = 1/(2m) * Σ (estimatePrice(mileage[i]) - price[i])²
```

`m` is the number of examples in the dataset (24 lines in `data.csv`).

Training means looking for the `θ` that minimize `J`. The `1/2` is a convention: it simplifies the derivative and does not change the minimum.

Code: `cost` in [`core/metrics/cost.ts`](../core/metrics/cost.ts).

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

In [`core/training/gradientStep.ts`](../core/training/gradientStep.ts), a single loop accumulates both sums, then the function returns a new `{ theta0, theta1 }` object. The old one is never modified.

## 4. Why normalize the mileage

Mileages range from 22,899 to 240,000. With values this large, the cost is billions of times more curved along `θ1` than along `θ0`: the curvature along `θ1` is the mean of `mileage[i]²`, about 1.3 × 10¹⁰, against 1 for `θ0`. At the start, the gradient of `θ1` is already about 92,000 times larger than that of `θ0`.

- for `θ1` not to diverge, the learning rate would have to be below about 1.55 × 10⁻¹⁰;
- with such a small step, `θ0` would barely move, and millions of iterations would be needed.

For example, without normalization and with a learning rate of 0.1, `θ1` heads to −∞ from iteration 34. This is why the program always normalizes.

### Z-score normalization

The mileages are standardized for training only: we subtract their mean and divide by their standard deviation (population, divided by `m`).

```
km_norm = (km - mean) / std
```

The subject does not impose any normalization. The z-score is the standard one (`StandardScaler`). It does two things:

- the values are of order 1, so both gradients are of the same order of magnitude and a single learning rate suits both `θ`;
- the values are centered on 0 (`mean(x) = 0`), which removes the coupling between `θ0` and `θ1`: the cost is then as curved in both directions (conditioning of 1.0 on `data.csv`, against 22.9 with a min-max normalization into `[0, 1]`), and gradient descent converges much faster.

On this dataset, any learning rate below 2 converges. This bound is 2/λmax, where λmax is the largest eigenvalue of the matrix `[[1, mean(x)], [mean(x), mean(x²)]]` of the normalized km. Here this matrix is the identity, so λmax = 1. [`core/guards/maxStableLearningRate.ts`](../core/guards/maxStableLearningRate.ts) computes it, and the web slider uses it to warn before starting a training that will diverge. A learning rate of 1 even reaches the minimum in one iteration on this dataset: the default is 0.05 so that the descent stays visible in the web app.

A constant mileage has a standard deviation of 0: the normalization then fails (`all mileages are identical`).

Code: [`core/scaling/computeScale.ts`](../core/scaling/computeScale.ts), [`core/scaling/normalizeSamples.ts`](../core/scaling/normalizeSamples.ts) and [`core/scaling/denormalizeThetas.ts`](../core/scaling/denormalizeThetas.ts).

### Back to the original scale

The `θ` learned on the normalized km (`θ0n`, `θ1n`) cannot be used as is on a real km. We expand:

```
price = θ0n + θ1n * (km - mean) / std
      = (θ0n - θ1n * mean / std) + (θ1n / std) * km
        \______ θ0 ______/     \__ θ1 __/
```

So:

```
θ0 = θ0n - θ1n * mean / std
θ1 = θ1n / std
```

These `θ` (on real km) are the ones that are saved. `predict` therefore applies the subject's hypothesis as is, knowing nothing about the normalization.

## 5. The `trainSteps` generator

[`core/training/trainSteps.ts`](../core/training/trainSteps.ts) exposes the training as a generator. At each iteration, it yields:

```ts
{ iteration, theta0, theta1, cost }   // θ already brought back to real km
```

- Iteration `0` is the initial state (`θ0 = θ1 = 0`).
- The cost is always computed on the raw data (original km), like the one we are trying to minimize.
- If a `θ` or the cost becomes non-finite (`Infinity` or `NaN`), the generator yields that step then stops: this is the divergence signal. The cost overflows before the `θ`: at `--lr 2.1`, the cost is `Infinity` from iteration 3615 while the `θ` are still finite.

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
| Gradient descent (lr 0.05, 10,000 iterations) | 8499.599649933 | −0.021448963592 |

## 7. Precision (bonus)

[`core/metrics/r2.ts`](../core/metrics/r2.ts), [`core/metrics/rmse.ts`](../core/metrics/rmse.ts) and [`core/metrics/mae.ts`](../core/metrics/mae.ts) provide three measures, computed on the dataset:

| Measure | Value on `data.csv` | Meaning |
|---|---|---|
| R² | 0.733 | 73% of the price variance is explained by the mileage |
| RMSE | ≈ 668 | typical error, penalizes large errors more |
| MAE | ≈ 558 | mean absolute error |

## 8. Model limits

Beyond about 396,000 km, the line goes below zero and the estimated price becomes negative. The model extends the line outside the data and does not know that a price is positive.

There is only one variable: the age, brand or condition of the car are ignored. That partly explains why R² is only 0.73.
