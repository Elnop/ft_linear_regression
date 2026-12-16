import {
	ENGLISH_TRAIN_BUTTON,
	expect,
	FRENCH_TRAIN_BUTTON,
	openApp,
	settled,
	test,
} from '@test-e2e/fixtures.ts';
import type { Page } from '@playwright/test';

declare global {
	interface Window {
		languageMark?: number;
	}
}

const SLOW_TIMEOUT = 20_000;
const FRENCH_THETA0 = /^\d{1,3}( \d{3})*,\d{2}$/u;
const ENGLISH_THETA0 = /^\d{1,3}(,\d{3})*\.\d{2}$/u;

function languageButton(page: Page, label: 'EN' | 'FR') {
	return page.locator('.language-switch').first().getByRole('button', { name: label, exact: true });
}

function documentationLanguageButton(page: Page, label: 'EN' | 'FR') {
	return page.locator('.documentation .language-switch').getByRole('button', {
		name: label,
		exact: true,
	});
}

async function openDocumentation(page: Page): Promise<void> {
	await page.getByRole('button', { name: 'DOC', exact: true }).click();
	await expect(page.locator('.documentation')).toBeInViewport({ timeout: SLOW_TIMEOUT });
}

async function thetaZero(page: Page): Promise<string | null> {
	return page.locator('.readout-chip', { hasText: 'θ0' }).locator('dd').textContent();
}

test.describe('switching the language', () => {
	test.use({ locale: 'en-US' });

	test(
		'the switch flips the texts, the html lang, and survives a reload',
		{ tag: '@paintless' },
		async ({ page }) => {
			await openApp(page);
			await page.evaluate(() => {
				window.languageMark = 1;
			});
			await expect(page.getByRole('button', { name: ENGLISH_TRAIN_BUTTON })).toBeVisible();
			await expect(languageButton(page, 'EN')).toHaveAttribute('aria-pressed', 'true');
			await expect(page.locator('html')).toHaveAttribute('lang', 'en');
			await expect(page.getByRole('tab', { name: 'Theory' })).toBeVisible();

			await languageButton(page, 'FR').click();
			await expect(page.getByRole('button', { name: FRENCH_TRAIN_BUTTON })).toBeVisible();
			await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
			expect(await page.evaluate(() => window.languageMark)).toBe(1);
			await expect(page.getByRole('tab', { name: 'Théorie' })).toBeVisible();

			await page.reload();
			await expect(page.getByRole('button', { name: FRENCH_TRAIN_BUTTON })).toBeVisible();
			await expect(languageButton(page, 'FR')).toHaveAttribute('aria-pressed', 'true');
			await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
		},
	);
});

test.describe('switching from the documentation', () => {
	test.use({ locale: 'en-US' });

	test(
		'the switch of the documentation drives the one of the dashboard',
		{ tag: '@paintless' },
		async ({ page }) => {
			await openApp(page);
			await openDocumentation(page);

			await documentationLanguageButton(page, 'FR').click();
			await expect(documentationLanguageButton(page, 'FR')).toHaveAttribute('aria-pressed', 'true');
			await expect(languageButton(page, 'FR')).toHaveAttribute('aria-pressed', 'true');
			await expect(languageButton(page, 'EN')).toHaveAttribute('aria-pressed', 'false');
			await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
		},
	);
});

test.describe('formatting the numbers', () => {
	test.use({ locale: 'en-US', reducedMotion: 'reduce' });

	test(
		'the numbers of the dashboard change format with the language',
		{ tag: '@paintless' },
		async ({ page }) => {
			await openApp(page);
			await settled(page);
			await expect.poll(() => thetaZero(page)).toMatch(ENGLISH_THETA0);
			await page.getByRole('textbox', { name: /mileage/u }).fill('120000');
			await expect(page.locator('.plain-prediction text')).toContainText(
				/^120,000 km → [\d,]+ €$/u,
			);
			const ticks = await page.locator('.plain-axis text').allTextContents();

			await languageButton(page, 'FR').click();
			await expect.poll(() => thetaZero(page)).toMatch(FRENCH_THETA0);
			await expect(page.locator('.plain-prediction text')).toContainText(
				/^120 000 km → [\d ]+ €$/u,
			);
			expect(await page.locator('.plain-axis text').allTextContents()).toEqual(ticks);
		},
	);
});

test.describe('choosing the first language', () => {
	test.describe('with a german browser', () => {
		test.use({ locale: 'de-DE' });

		test('opens in english', { tag: '@paintless' }, async ({ page }) => {
			await openApp(page);
			await expect(languageButton(page, 'EN')).toHaveAttribute('aria-pressed', 'true');
			await expect(page.locator('html')).toHaveAttribute('lang', 'en');
		});
	});

	test.describe('with a french browser', () => {
		test.use({ locale: 'fr-FR' });

		test(
			'opens in french, and a manual choice wins after a reload',
			{ tag: '@paintless' },
			async ({ page }) => {
				await page.goto('./');
				await expect(page.getByRole('button', { name: FRENCH_TRAIN_BUTTON })).toBeVisible();
				await expect(page.locator('html')).toHaveAttribute('lang', 'fr');

				await languageButton(page, 'EN').click();
				await page.reload();
				await expect(page.getByRole('button', { name: ENGLISH_TRAIN_BUTTON })).toBeVisible();
				await expect(languageButton(page, 'EN')).toHaveAttribute('aria-pressed', 'true');
			},
		);
	});
});

test.describe('switching during the animation', () => {
	test.use({ locale: 'en-US' });

	test(
		'the switch neither reloads the page nor restarts the animation and keeps the doc step',
		{ tag: '@painting' },
		async ({ page }) => {
			test.setTimeout(120_000);
			await page.goto('./');
			const skip = page.getByRole('button', { name: /^SKIP$|^PASSER$/u });
			await skip.waitFor({ timeout: 30_000 });
			await page.evaluate(() => {
				window.languageMark = 1;
			});
			await expect(page.getByRole('tab', { name: 'Theory' })).toHaveAttribute(
				'aria-selected',
				'true',
			);

			await languageButton(page, 'FR').click();
			await expect(page.getByRole('button', { name: 'PASSER', exact: true })).toBeVisible();
			await page.getByRole('button', { name: 'PASSER', exact: true }).click();
			await expect(skip).toHaveCount(0, { timeout: SLOW_TIMEOUT });
			await settled(page);
			await openDocumentation(page);
			await page.locator('.table-of-contents a[href="#documentation-theory-3"]').click();
			await expect(page.locator('#documentation-theory-3')).toBeInViewport({
				timeout: SLOW_TIMEOUT,
			});
			const hashBefore = new URL(page.url()).hash;
			expect(hashBefore).toBe('#documentation-theory-3');

			await documentationLanguageButton(page, 'EN').click();
			await expect(documentationLanguageButton(page, 'EN')).toHaveAttribute('aria-pressed', 'true');

			expect(await page.evaluate(() => window.languageMark)).toBe(1);
			await expect(async () => {
				await expect(skip).toHaveCount(0);
				await expect(page.getByRole('button', { name: FRENCH_TRAIN_BUTTON })).toHaveCount(0);
				await expect(page.locator('.button-train')).toBeEnabled();
			}).toPass({ timeout: SLOW_TIMEOUT });
			await expect(page.getByRole('tab', { name: 'Theory' })).toHaveAttribute(
				'aria-selected',
				'true',
			);
			await expect(page.locator('#documentation-theory-3')).toHaveCount(1);
			expect(new URL(page.url()).hash).toBe(hashBefore);
		},
	);
});

async function headButtonRectangles(page: Page) {
	return page.locator('.dashboard-head-actions button').evaluateAll((buttons) =>
		buttons.map((button) => {
			const { x, y, width, height } = button.getBoundingClientRect();
			return { x, y, width, height };
		}),
	);
}

for (const viewport of [
	{ name: 'desktop', width: 1400, height: 900 },
	{ name: 'mobile', width: 390, height: 844 },
]) {
	test.describe(`the head buttons on ${viewport.name}`, () => {
		test.use({
			locale: 'en-US',
			viewport: { width: viewport.width, height: viewport.height },
			reducedMotion: 'reduce',
		});

		test('stay in place and keep their size when the language changes', async ({ page }) => {
			await openApp(page);
			await settled(page);
			await languageButton(page, 'EN').scrollIntoViewIfNeeded();
			const before = await headButtonRectangles(page);

			await languageButton(page, 'FR').click();
			await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
			expect(await headButtonRectangles(page)).toEqual(before);

			await languageButton(page, 'EN').click();
			await expect(page.locator('html')).toHaveAttribute('lang', 'en');
			expect(await headButtonRectangles(page)).toEqual(before);
		});
	});
}
