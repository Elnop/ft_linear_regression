import { spawn } from 'node:child_process';
import type { ChildProcessWithoutNullStreams } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { hoverText } from './lib/hoverText.ts';
import { encodeMessage, readMessages } from './lib/lspFrames.ts';
import type { LspMessage } from './types/PluginTypes.ts';

type Pending = { resolve: (message: LspMessage) => void; reject: (error: Error) => void };

export class LanguageServer {
	private readonly child: ChildProcessWithoutNullStreams;
	private readonly pending = new Map<number, Pending>();
	private readonly root: string;
	private buffer: Buffer = Buffer.alloc(0);
	private lastId = 0;

	constructor(root: string, binary: string) {
		this.root = root;
		this.child = spawn(binary, ['--lsp', '--stdio'], { cwd: root });
		this.child.stdout.on('data', (chunk: Buffer) => this.receive(chunk));
		this.child.on('error', (error) => this.rejectAll(error));
		this.child.on('exit', () => this.rejectAll(new Error('language server stopped')));
	}

	async initialize(): Promise<void> {
		const rootUri = pathToFileURL(this.root).href;
		await this.request('initialize', { processId: process.pid, rootUri, capabilities: {} });
		this.send({ jsonrpc: '2.0', method: 'initialized', params: {} });
	}

	open(file: string, text: string): void {
		const textDocument = {
			uri: pathToFileURL(file).href,
			languageId: 'typescript',
			version: 1,
			text,
		};
		this.send({ jsonrpc: '2.0', method: 'textDocument/didOpen', params: { textDocument } });
	}

	async hover(file: string, line: number, character: number): Promise<string | undefined> {
		const response = await this.request('textDocument/hover', {
			textDocument: { uri: pathToFileURL(file).href },
			position: { line, character },
		});
		return hoverText(response.result);
	}

	close(): void {
		this.child.kill();
	}

	private send(message: unknown): void {
		this.child.stdin.write(encodeMessage(message));
	}

	private request(method: string, params: unknown): Promise<LspMessage> {
		this.lastId += 1;
		const id = this.lastId;
		return new Promise((resolve, reject) => {
			this.pending.set(id, { resolve, reject });
			this.send({ jsonrpc: '2.0', id, method, params });
		});
	}

	private receive(chunk: Buffer): void {
		const { messages, rest } = readMessages(Buffer.concat([this.buffer, chunk]));
		this.buffer = rest;
		for (const message of messages) {
			this.dispatch(message);
		}
	}

	private dispatch(message: LspMessage): void {
		if (message.id === undefined) return;
		if (message.method !== undefined) {
			this.send({ jsonrpc: '2.0', id: message.id, result: null });
			return;
		}
		this.pending.get(message.id)?.resolve(message);
		this.pending.delete(message.id);
	}

	private rejectAll(error: Error): void {
		for (const pending of this.pending.values()) {
			pending.reject(error);
		}
		this.pending.clear();
	}
}
