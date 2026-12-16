import { createInstance } from 'i18next';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { followLanguage, preferredLanguage } from '@/features/language-switch/languageStorage.ts';

function stubBrowser(saved: string | null, languages: string[]) {
	const setItem = vi.fn<(key: string, value: string) => void>();
	vi.stubGlobal('localStorage', { getItem: () => saved, setItem });
	vi.stubGlobal('navigator', { languages });
	return setItem;
}

describe('preferredLanguage', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it.each(['fr', 'en'])('returns the saved language %s', (saved) => {
		stubBrowser(saved, ['de']);
		expect(preferredLanguage()).toBe(saved);
	});

	it('ignores a saved language that is not offered', () => {
		stubBrowser('de', ['fr']);
		expect(preferredLanguage()).toBe('fr');
	});

	it('prefers the saved language over the browser languages', () => {
		stubBrowser('en', ['fr']);
		expect(preferredLanguage()).toBe('en');
	});

	it.each([
		[['fr-CA'], 'fr'],
		[['en-US'], 'en'],
		[['de', 'fr'], 'fr'],
		[['de'], 'en'],
		[[], 'en'],
	])('maps the browser languages %j to %s', (languages, expected) => {
		stubBrowser(null, languages);
		expect(preferredLanguage()).toBe(expected);
	});
});

describe('followLanguage', () => {
	beforeEach(() => {
		vi.stubGlobal('document', { documentElement: { lang: '' }, title: 'ft_linear_regression' });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('sets the page language at once and after each change, and saves the choice', async () => {
		const setItem = stubBrowser(null, []);
		const instance = createInstance({
			lng: 'en',
			fallbackLng: 'en',
			resources: {
				en: { translation: { hello: 'hello' } },
				fr: { translation: { hello: 'bonjour' } },
			},
		});
		await instance.init();
		followLanguage(instance);
		expect(document.documentElement.lang).toBe('en');
		await instance.changeLanguage('fr');
		expect(document.documentElement.lang).toBe('fr');
		expect(setItem).toHaveBeenCalledWith('language', 'fr');
		expect(document.title).toBe('ft_linear_regression');
	});
});
