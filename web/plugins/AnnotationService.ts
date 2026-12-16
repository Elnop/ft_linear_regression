import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { LanguageServer } from './LanguageServer.ts';
import { annotateLines } from './lib/annotateLines.ts';
import { highlight } from './lib/highlight.ts';
import { hoversOf } from './lib/hoversOf.ts';
import { identifierPositions } from './lib/identifierPositions.ts';

export class AnnotationService {
	private readonly root: string;
	private readonly modules = new Map<string, Promise<string>>();
	private starting: Promise<LanguageServer> | undefined;

	constructor(root: string) {
		this.root = root;
	}

	moduleFor(file: string): Promise<string> {
		const module = this.modules.get(file) ?? this.annotate(file);
		this.modules.set(file, module);
		return module;
	}

	stop(): void {
		void this.starting?.then((server) => server.close());
		this.starting = undefined;
		this.modules.clear();
	}

	private languageServer(): Promise<LanguageServer> {
		this.starting ??= this.start();
		return this.starting;
	}

	private async start(): Promise<LanguageServer> {
		const server = new LanguageServer(this.root, resolve(this.root, 'node_modules/.bin/tsc'));
		await server.initialize();
		return server;
	}

	private async annotate(file: string): Promise<string> {
		const text = await readFile(file, 'utf8');
		const lines = await highlight(text);
		const server = await this.languageServer();
		server.open(file, text);
		const hovers = await hoversOf(server, file, identifierPositions(lines));
		return `export default ${JSON.stringify(annotateLines(lines, hovers))};`;
	}
}
