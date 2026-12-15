import type { Token } from '@/features/docs/DocsTypes.ts';

const KEYWORDS = new Set([
  'export',
  'function',
  'const',
  'let',
  'return',
  'for',
  'of',
  'if',
  'throw',
  'new',
  'yield',
  'type',
  'import',
  'from',
  'continue',
  'true',
  'false',
]);

const TOKEN = /('[^']*'|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/gu;

function kindOf(match: RegExpExecArray, code: string): Token['kind'] {
  const [text, string, number, word = ''] = match;
  if (string) return 'string';
  if (number) return 'number';
  if (KEYWORDS.has(word)) return 'keyword';
  if (/^[A-Z]/u.test(word)) return 'type';
  if (code[match.index + text.length] === '(') return 'call';
  return 'text';
}

export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const text = match[0];
    if (match.index > last) {
      tokens.push({ kind: 'text', text: code.slice(last, match.index), offset: last });
    }
    tokens.push({ kind: kindOf(match, code), text, offset: match.index });
    last = match.index + text.length;
  }
  if (last < code.length) tokens.push({ kind: 'text', text: code.slice(last), offset: last });
  return tokens;
}
