import { axeViolations, expect, openApp, test } from '@test-e2e/fixtures.ts';

const NEAR = 40;

test(
	'hovering a type in the code documentation shows its definition next to it, and axe accepts it',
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
		const bubble = page.getByRole('tooltip');
		await expect(bubble).toContainText('type TrainStep = Thetas &');
		await expect(bubble).toBeInViewport();
		const tokenBox = await token.boundingBox();
		const bubbleBox = await bubble.boundingBox();
		expect(
			Math.abs((bubbleBox?.y ?? 0) - ((tokenBox?.y ?? 0) + (tokenBox?.height ?? 0))),
		).toBeLessThan(NEAR);
		expect(Math.abs((bubbleBox?.x ?? 0) - (tokenBox?.x ?? 0))).toBeLessThan(
			(bubbleBox?.width ?? 0) + NEAR,
		);
		expect(await axeViolations(page)).toEqual([]);
		await page.keyboard.press('Escape');
		await expect(bubble).toHaveCount(0);
	},
);
