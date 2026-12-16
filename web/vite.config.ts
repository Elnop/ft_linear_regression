import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { annotatedCode } from './plugins/annotatedCode.ts';

function path(relative: string) {
	return fileURLToPath(new URL(relative, import.meta.url));
}

export default defineConfig({
	base: '/ft_linear_regression/',
	plugins: [react(), annotatedCode()],
	resolve: {
		alias: [
			{ find: /^@\//u, replacement: path('./src/') },
			{ find: /^@core\//u, replacement: path('../core/') },
			{ find: /^@dataset/u, replacement: path('../data.csv') },
		],
	},
});
