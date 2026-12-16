import { describe, expect, it } from 'vitest';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

describe('formatNumber in french', () => {
	it('groups with narrow spaces and writes the decimal with a comma', () => {
		expect(formatNumber(1234567, 'fr')).toBe('1 234 567');
		expect(formatNumber(-12.345, 'fr', 2)).toBe('−12,35');
		expect(formatNumber(-0.001, 'fr', 2)).toBe('0,00');
	});

	it('compacts large values with a comma decimal', () => {
		expect(formatNumber(2.5e12, 'fr')).toBe('2,5e12');
		expect(formatNumber(-2.5e12, 'fr')).toBe('−2,5e12');
	});

	it('writes infinities and missing values the same way', () => {
		expect(formatNumber(Infinity, 'fr')).toBe('∞');
		expect(formatNumber(-Infinity, 'fr')).toBe('−∞');
		expect(formatNumber(Number.NaN, 'fr')).toBe('—');
		expect(formatNumber(null, 'fr')).toBe('—');
		expect(formatNumber(undefined, 'fr')).toBe('—');
	});
});

describe('formatNumber in english', () => {
	it('groups with commas and writes the decimal with a point', () => {
		expect(formatNumber(1234567, 'en')).toBe('1,234,567');
		expect(formatNumber(-12.345, 'en', 2)).toBe('−12.35');
		expect(formatNumber(-0.001, 'en', 2)).toBe('0.00');
	});

	it('compacts large values with a point decimal', () => {
		expect(formatNumber(2.5e12, 'en')).toBe('2.5e12');
		expect(formatNumber(-2.5e12, 'en')).toBe('−2.5e12');
	});

	it('writes infinities and missing values the same way', () => {
		expect(formatNumber(Infinity, 'en')).toBe('∞');
		expect(formatNumber(-Infinity, 'en')).toBe('−∞');
		expect(formatNumber(Number.NaN, 'en')).toBe('—');
		expect(formatNumber(null, 'en')).toBe('—');
		expect(formatNumber(undefined, 'en')).toBe('—');
	});
});
