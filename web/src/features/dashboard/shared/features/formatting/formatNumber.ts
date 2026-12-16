const NARROW_NO_BREAK_SPACE = ' ';
const MINUS = '−';
const COMPACT_FROM = 1e9;

type Separators = { group: string; decimal: string };

const FRENCH: Separators = { group: NARROW_NO_BREAK_SPACE, decimal: ',' };
const ENGLISH: Separators = { group: ',', decimal: '.' };

function separatorsOf(language: string): Separators {
	return language === 'fr' ? FRENCH : ENGLISH;
}

function compactNumber(value: number, separators: Separators): string {
	const [mantissa = '', exponent] = Math.abs(value).toExponential(1).split('e+');
	return `${value < 0 ? MINUS : ''}${mantissa.replace('.', separators.decimal)}e${exponent}`;
}

function groupedNumber(magnitude: number, decimals: number, separators: Separators): string {
	const [integerPart = '', fractionPart] = magnitude.toFixed(decimals).split('.');
	const grouped = integerPart.replaceAll(/\B(?=(\d{3})+(?!\d))/gu, separators.group);
	return grouped + (fractionPart ? `${separators.decimal}${fractionPart}` : '');
}

export function formatNumber(
	value: number | null | undefined,
	language: string,
	decimals = 0,
): string {
	if (value === null || value === undefined || Number.isNaN(value)) return '—';
	if (!Number.isFinite(value)) return value > 0 ? '∞' : `${MINUS}∞`;
	const separators = separatorsOf(language);
	if (Math.abs(value) >= COMPACT_FROM) return compactNumber(value, separators);
	const sign = value < 0 && Number(Math.abs(value).toFixed(decimals)) !== 0 ? MINUS : '';
	return sign + groupedNumber(Math.abs(value), decimals, separators);
}
