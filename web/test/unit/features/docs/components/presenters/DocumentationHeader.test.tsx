import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DocumentationHeader } from '@/features/docs/components/presenters/DocumentationHeader.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

async function lead(sampleCount: number) {
	const screen = await render(<DocumentationHeader sampleCount={sampleCount} />);
	return screen.container.querySelector('.documentation-lead')?.textContent ?? '';
}

test('the lead counts the cars in english', async () => {
	expect(await lead(1)).toContain('1 car.');
	expect(await lead(24)).toContain('24 cars');
});

test('the lead counts the cars in french', async () => {
	await getI18n().changeLanguage('fr');
	expect(await lead(1)).toContain('1 voiture.');
	expect(await lead(24)).toContain('24 voitures');
});
