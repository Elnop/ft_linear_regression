import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';

export function tscPath(root: string): string {
	const require = createRequire(resolve(root, 'package.json'));
	return join(dirname(require.resolve('typescript/package.json')), 'bin', 'tsc');
}
