import { expect, test } from 'vitest';
import { scientificParts } from '@/features/docs/lib/scientificParts.ts';

test('a large value has a positive superscript exponent', () => {
	expect(scientificParts(2.4e10)).toStrictEqual({ mantissa: 2.4, exponent: '¹⁰' });
});

test('a small value has a negative superscript exponent', () => {
	expect(scientificParts(2.4e-3)).toStrictEqual({ mantissa: 2.4, exponent: '⁻³' });
});

test('the mantissa keeps one digit after the point', () => {
	expect(scientificParts(12_845_000_000)).toStrictEqual({ mantissa: 1.3, exponent: '¹⁰' });
});
