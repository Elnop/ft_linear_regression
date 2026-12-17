import { expect, openApp, test } from '@test-e2e/fixtures.ts';

const PHONE = { width: 390, height: 844 };

test(
	'a theory link in a code explanation opens the theory tab on its step',
	{ tag: '@paintless' },
	async ({ page }) => {
		await openApp(page);
		await page.getByRole('tab', { name: 'Code' }).click();
		const link = page.locator('.documentation-function-text a').first();
		const target = (await link.getAttribute('href'))?.slice(1) ?? '';
		await link.click();
		await expect(page.getByRole('tab', { name: 'Théorie' })).toHaveAttribute(
			'aria-selected',
			'true',
		);
		await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe(target);
		expect(page.url().endsWith(`#${target}`)).toBe(true);
	},
);

test.describe('on a narrow screen', () => {
	test.use({ viewport: PHONE });

	test(
		'the code sits above its explanation and the page does not scroll sideways',
		{ tag: '@paintless' },
		async ({ page }) => {
			await openApp(page);
			await page.getByRole('tab', { name: 'Code' }).click();
			const row = page.locator('.documentation-function-card').first();
			await row.scrollIntoViewIfNeeded();
			const code = await row.locator('.documentation-code').first().boundingBox();
			const text = await row.locator('.documentation-function-text').boundingBox();
			expect(code).not.toBeNull();
			expect(text).not.toBeNull();
			expect(code!.y + code!.height).toBeLessThanOrEqual(text!.y);
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
			);
			expect(overflow).toBeLessThanOrEqual(0);
		},
	);
});
