import { axeViolations, expect, openApp, test } from '@test-e2e/fixtures.ts';

test(
	'hovering a type in the code documentation shows its definition, and axe accepts the bubble',
	{ tag: '@paintless' },
	async ({ page }) => {
		await openApp(page);
		await page.getByRole('tab', { name: 'Code' }).click();
		const token = page
			.locator('.documentation-code .code-hover')
			.filter({ hasText: /^TrainStep$/u })
			.first();
		await token.scrollIntoViewIfNeeded();
		await token.hover();
		await expect(page.getByRole('tooltip')).toContainText('type TrainStep = Thetas &');
		expect(await axeViolations(page)).toEqual([]);
		await page.keyboard.press('Escape');
		await expect(page.getByRole('tooltip')).toHaveCount(0);
	},
);
