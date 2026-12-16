import { readFile } from 'node:fs/promises';
import { LanguageServer } from './LanguageServer.ts';
import { annotateLines } from './lib/annotateLines.ts';
import { highlight } from './lib/highlight.ts';
import { hoversOf } from './lib/hoversOf.ts';
import { identifierPositions } from './lib/identifierPositions.ts';
import { tscPath } from './lib/tscPath.ts';

export class AnnotationService {
	private readonly root: string;
	private readonly modules = new Map<string, Promise<string>>();
	private starting: Promise<LanguageServer> | undefined;

	constructor(root: string) {
		this.root = root;
	}

	moduleFor(file: string): Promise<string> {
		const known = this.modules.get(file);
		if (known) return known;
		const created = this.annotate(file);
		this.modules.set(file, created);
		created.catch(() => this.modules.delete(file));
		return created;
	}

	invalidate(file: string): boolean {
		return this.modules.delete(file);
	}

	stop(): void {
		const starting = this.starting;
		this.starting = undefined;
		this.modules.clear();
		starting?.then((server) => server.close()).catch(() => undefined);
	}

	private languageServer(): Promise<LanguageServer> {
		this.starting ??= this.start();
		return this.starting;
	}

	private async start(): Promise<LanguageServer> {
		const server = new LanguageServer(this.root, tscPath(this.root), () => {
			this.starting = undefined;
		});
		await server.initialize();
		return server;
	}

	private async annotate(file: string): Promise<string> {
		const text = await readFile(file, 'utf8');
		const lines = await highlight(text);
		const server = await this.languageServer();
		server.sync(file, text);
		const hovers = await hoversOf(server, file, identifierPositions(lines));
		return `export default ${JSON.stringify(annotateLines(lines, hovers))};`;
	}
}
