export type LspMessage = {
	id?: number;
	method?: string;
	result?: unknown;
	error?: unknown;
};

export type HighlightedToken = { content: string; color?: string };

export type SourcePosition = { line: number; character: number };

export type IdentifierPiece = { text: string; start: number; identifier: boolean };

export type HoverSource = {
	hover: (file: string, line: number, character: number) => Promise<string | undefined>;
};
