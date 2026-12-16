import { spawn } from 'node:child_process';
import type { ChildProcessByStdio } from 'node:child_process';
import type { Readable, Writable } from 'node:stream';
import { pathToFileURL } from 'node:url';
import { REQUEST_TIMEOUT_MS } from './configs/AnnotateConfig.ts';
import { hoverText } from './lib/hoverText.ts';
import { encodeMessage, readMessages } from './lib/lspFrames.ts';
import type { LspMessage } from './types/PluginTypes.ts';

type Pending = { resolve: (message: LspMessage) => void; reject: (error: Error) => void };

export class LanguageServer {
	private readonly child: ChildProcessByStdio<Writable, Readable, null>;
	private readonly pending = new Map<number, Pending>();
	private readonly versions = new Map<string, number>();
	private readonly root: string;
	private readonly onDeath: () => void;
	private buffer: Buffer = Buffer.alloc(0);
	private lastId = 0;
	private death: Error | undefined;

	constructor(root: string, tsc: string, onDeath: () => void) {
		this.root = root;
		this.onDeath = onDeath;
		this.child = spawn(process.execPath, [tsc, '--lsp', '--stdio'], {
			cwd: root,
			stdio: ['pipe', 'pipe', 'ignore'],
		});
		this.child.stdout.on('data', (chunk: Buffer) => this.receive(chunk));
		this.child.stdin.on('error', (error) => this.fail(error));
		this.child.on('error', (error) => this.fail(error));
		this.child.on('exit', () => this.fail(new Error('language server stopped')));
	}

	async initialize(): Promise<void> {
		const rootUri = pathToFileURL(this.root).href;
		await this.request('initialize', { processId: process.pid, rootUri, capabilities: {} });
		this.send({ jsonrpc: '2.0', method: 'initialized', params: {} });
	}

	sync(file: string, text: string): void {
		const uri = pathToFileURL(file).href;
		const previous = this.versions.get(file);
		const version = (previous ?? 0) + 1;
		this.versions.set(file, version);
		if (previous === undefined) {
			const textDocument = { uri, languageId: 'typescript', version, text };
			this.send({ jsonrpc: '2.0', method: 'textDocument/didOpen', params: { textDocument } });
			return;
		}
		const params = { textDocument: { uri, version }, contentChanges: [{ text }] };
		this.send({ jsonrpc: '2.0', method: 'textDocument/didChange', params });
	}

	async hover(file: string, line: number, character: number): Promise<string | undefined> {
		const response = await this.request('textDocument/hover', {
			textDocument: { uri: pathToFileURL(file).href },
			position: { line, character },
		});
		return hoverText(response.result);
	}

	close(): void {
		this.fail(new Error('language server closed'));
	}

	private send(message: unknown): void {
		if (this.death === undefined) this.child.stdin.write(encodeMessage(message));
	}

	private request(method: string, params: unknown): Promise<LspMessage> {
		if (this.death !== undefined) return Promise.reject(this.death);
		this.lastId += 1;
		const id = this.lastId;
		return new Promise((resolve, reject) => {
			const timer = setTimeout(
				() => this.fail(new Error(`${method} timed out`)),
				REQUEST_TIMEOUT_MS,
			);
			this.pending.set(id, {
				resolve: (message) => {
					clearTimeout(timer);
					resolve(message);
				},
				reject: (error) => {
					clearTimeout(timer);
					reject(error);
				},
			});
			this.send({ jsonrpc: '2.0', id, method, params });
		});
	}

	private receive(chunk: Buffer): void {
		try {
			const { messages, rest } = readMessages(Buffer.concat([this.buffer, chunk]));
			this.buffer = rest;
			for (const message of messages) {
				this.dispatch(message);
			}
		} catch (error) {
			this.fail(error instanceof Error ? error : new Error(String(error)));
		}
	}

	private dispatch(message: LspMessage): void {
		if (message.id === undefined) return;
		if (message.method !== undefined) {
			this.send({ jsonrpc: '2.0', id: message.id, result: null });
			return;
		}
		const pending = this.pending.get(message.id);
		this.pending.delete(message.id);
		if (message.error === undefined) pending?.resolve(message);
		else pending?.reject(new Error(`language server error: ${JSON.stringify(message.error)}`));
	}

	private fail(error: Error): void {
		if (this.death !== undefined) return;
		this.death = error;
		for (const pending of this.pending.values()) {
			pending.reject(error);
		}
		this.pending.clear();
		this.child.stdin.end();
		this.child.kill();
		this.onDeath();
	}
}
