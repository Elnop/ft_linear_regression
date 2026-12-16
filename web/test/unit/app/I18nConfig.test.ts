import { createInstance } from 'i18next';
import { describe, expect, it } from 'vitest';
import { I18N_OPTIONS } from '@/app/I18nConfig.ts';

const i18n = createInstance(I18N_OPTIONS);
await i18n.init();

const TWO_DECIMALS = 'number(minimumFractionDigits: 2; maximumFractionDigits: 2)';

function formatted(value: number, language: string) {
	return i18n.services.formatter?.format(value, TWO_DECIMALS, language, {});
}

describe('the i18next number formatter', () => {
	it('groups with narrow no-break spaces and a decimal comma in french, like formatNumber', () => {
		expect(i18n.t('header.lead', { ns: 'docs', count: 1234567, lng: 'fr' })).toContain(
			'1 234 567 voitures',
		);
		expect(formatted(1234.567, 'fr')).toBe('1 234,57');
	});

	it('groups with commas and a decimal point in english', () => {
		expect(i18n.t('header.lead', { ns: 'docs', count: 1234567, lng: 'en' })).toContain(
			'1,234,567 cars',
		);
		expect(formatted(1234.567, 'en')).toBe('1,234.57');
	});

	it('writes a negative value with a hyphen-minus, unlike the minus sign of formatNumber', () => {
		expect(formatted(-12.345, 'fr')).toBe('-12,35');
	});
});
