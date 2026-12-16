import { scientificParts } from '@/features/docs/lib/scientificParts.ts';

export function scientific(value: number): string {
	const { mantissa, exponent } = scientificParts(value);
	return `${mantissa.toFixed(1).replace('.', ',')} × 10${exponent}`;
}
