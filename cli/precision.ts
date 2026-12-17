import { r2 } from '../core/precision/r2.ts';
import { rmse } from '../core/precision/rmse.ts';
import { parseCli } from './parseCli.ts';
import { loadDataset } from './loadDataset.ts';
import { readModel } from './model.ts';
import { fail } from './process.ts';

const USAGE = `Usage: npm run precision -- [dataset.csv]

  dataset.csv  km,price CSV file to evaluate on (default: data.csv)
  -h, --help   show this help`;

const { datasetPath } = parseCli(USAGE, {});

const thetas = readModel();
if (!thetas) fail('model.json not found, run the training first (npm run train)');

const data = loadDataset(datasetPath);

console.log(`Model: theta0=${thetas.theta0}  theta1=${thetas.theta1}`);
console.log(`Dataset: ${datasetPath} (${data.length} samples)`);
console.log(
	`R²:   ${r2(data, thetas).toFixed(4)}  (share of the price variance explained by the mileage)`,
);
console.log(`RMSE: ${rmse(data, thetas).toFixed(2)}  (typical error, large errors weigh more)`);
