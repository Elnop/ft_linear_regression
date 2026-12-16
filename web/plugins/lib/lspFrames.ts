import { HEADER_END, LENGTH_HEADER } from '../configs/AnnotateConfig.ts';
import type { LspMessage } from '../types/PluginTypes.ts';

function isMessage(value: unknown): value is LspMessage {
	return typeof value === 'object' && value !== null;
}

export function encodeMessage(message: unknown): Buffer {
	const body = Buffer.from(JSON.stringify(message));
	return Buffer.concat([Buffer.from(`Content-Length: ${body.length}${HEADER_END}`), body]);
}

function readOne(buffer: Buffer): { message: LspMessage; rest: Buffer } | undefined {
	const headerEnd = buffer.indexOf(HEADER_END);
	if (headerEnd < 0) return undefined;
	const length = LENGTH_HEADER.exec(buffer.subarray(0, headerEnd).toString())?.[1];
	if (length === undefined) throw new Error('language server frame without Content-Length');
	const bodyStart = headerEnd + HEADER_END.length;
	const bodyEnd = bodyStart + Number(length);
	if (buffer.length < bodyEnd) return undefined;
	const message: unknown = JSON.parse(buffer.subarray(bodyStart, bodyEnd).toString());
	if (!isMessage(message)) throw new Error('language server frame is not an object');
	return { message, rest: buffer.subarray(bodyEnd) };
}

export function readMessages(buffer: Buffer): { messages: LspMessage[]; rest: Buffer } {
	const messages: LspMessage[] = [];
	let rest = buffer;
	for (let frame = readOne(rest); frame; frame = readOne(rest)) {
		messages.push(frame.message);
		rest = frame.rest;
	}
	return { messages, rest };
}
