import { diverge, expect, openApp, settled, test } from '@test-e2e/fixtures.ts';
import type { Page } from '@playwright/test';

async function overflowingText(page: Page, containers: string): Promise<string[]> {
	return page.evaluate((selector) => {
		const found: string[] = [];
		function visible(element: Element) {
			const box = element.getBoundingClientRect();
			return box.width > 0 && box.height > 0 && getComputedStyle(element).visibility !== 'hidden';
		}
		function label(element: Element) {
			const classes = [...element.classList].map((name) => `.${name}`).join('');
			return `${element.tagName.toLowerCase()}${classes}`;
		}
		for (const container of document.querySelectorAll(selector)) {
			if (!visible(container)) {
				continue;
			}
			const outer = container.getBoundingClientRect();
			for (const child of container.querySelectorAll('*')) {
				const text = [...child.childNodes]
					.filter((node) => node.nodeType === Node.TEXT_NODE)
					.map((node) => node.textContent?.trim() ?? '')
					.join(' ')
					.trim();
				if (!text || !visible(child)) {
					continue;
				}
				const box = child.getBoundingClientRect();
				if (
					box.left < outer.left - 1 ||
					box.right > outer.right + 1 ||
					box.top < outer.top - 1 ||
					box.bottom > outer.bottom + 1
				) {
					found.push(`${selector} > ${label(child)}: ${text}`);
				}
			}
		}
		return found;
	}, containers);
}

async function controlsOutOfReach(page: Page): Promise<string[]> {
	const controls = page.locator('button, input, [role=tab], a');
	const out: string[] = [];
	for (const control of await controls.all()) {
		if (!(await control.isVisible())) {
			continue;
		}
		await control.scrollIntoViewIfNeeded();
		const fits = await control.evaluate((element) => {
			const box = element.getBoundingClientRect();
			const { clientWidth, clientHeight } = document.documentElement;
			return (
				box.left >= -1 &&
				box.top >= -1 &&
				box.right <= clientWidth + 1 &&
				box.bottom <= clientHeight + 1
			);
		});
		if (!fits) {
			out.push(
				await control.evaluate((element) => {
					const classes = [...element.classList].map((name) => `.${name}`).join('');
					const text = element.getAttribute('aria-label') ?? element.textContent ?? '';
					return `${element.tagName.toLowerCase()}${classes}: ${text.trim().slice(0, 40)}`;
				}),
			);
		}
	}
	return out;
}

async function expectNoOverflow(page: Page, containers: string): Promise<void> {
	for (const selector of containers.split(',')) {
		await expect(page.locator(selector.trim()).first()).toBeVisible();
	}
	expect(await overflowingText(page, containers)).toEqual([]);
}

function declareCases(mileage: RegExp): void {
	for (const viewport of [
		{ width: 640, height: 360 },
		{ width: 960, height: 540 },
	]) {
		for (const view of [
			{
				tag: '@paintless',
				containers: '.dashboard-panel, .dashboard-bar, .readout-chip',
				sticker: false,
			},
			{
				tag: '@painting',
				containers: '.dashboard-panel, .dashboard-bar, .readout-chip, .price-sticker',
				sticker: true,
			},
		]) {
			test(
				[
					'no horizontal scroll and every control reachable',
					`(${viewport.width}×${viewport.height}, ${view.tag})`,
				].join(' '),
				{ tag: view.tag },
				async ({ page }) => {
					await page.setViewportSize(viewport);
					await openApp(page);
					await settled(page);
					await page.getByRole('textbox', { name: mileage }).fill('120000');
					if (view.sticker) await expect(page.locator('.price-sticker')).toBeVisible();
					await settled(page);

					expect(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
						),
					).toBe(true);
					if (!view.sticker) expect(await controlsOutOfReach(page)).toEqual([]);
					await expectNoOverflow(page, view.containers);
				},
			);
		}
	}

	for (const width of [320, 375, 414, 768]) {
		test(
			`the header chips and buttons fit at ${width}px, settled and diverged`,
			{ tag: '@paintless' },
			async ({ page }) => {
				await page.setViewportSize({ width, height: 800 });
				await openApp(page);
				await settled(page);

				async function check() {
					await expectNoOverflow(page, '.readout-chip');
					const boxes = await page
						.locator('.readout-chip, .dashboard-head button')
						.evaluateAll((items) =>
							items.map((item) => {
								const { left, right } = item.getBoundingClientRect();
								return { left, right };
							}),
						);
					const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
					for (const box of boxes) {
						expect(box.left).toBeGreaterThanOrEqual(0);
						expect(box.right).toBeLessThanOrEqual(clientWidth);
					}
					const cut = await page
						.locator('.readout-chip dt, .readout-chip dd')
						.evaluateAll((texts) =>
							texts
								.filter((text) => text.scrollWidth > text.clientWidth)
								.map((text) => text.textContent),
						);
					expect(cut).toEqual([]);
				}
				await check();
				await diverge(page);
				await check();
			},
		);
	}
}

export function declareZoomSuites(mileage: RegExp): void {
	test.describe('200% zoom', () => {
		test.use({ deviceScaleFactor: 2 });
		declareCases(mileage);
	});

	test.describe('with a 20px default font', () => {
		test.beforeEach(async ({ page }) => {
			await (
				await page.context().newCDPSession(page)
			).send('Page.setFontSizes', { fontSizes: { standard: 20, fixed: 20 } });
		});

		declareCases(mileage);

		for (const width of [320, 375]) {
			test(
				`a ${width}px phone has no horizontal scroll and the chart keeps its prediction inside`,
				{ tag: '@paintless' },
				async ({ page }) => {
					await page.setViewportSize({ width, height: 800 });
					await openApp(page);
					await settled(page);
					await page.getByRole('textbox', { name: mileage }).fill('120000');
					await expect(page.locator('.plain-prediction text')).toBeVisible();

					expect(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
						),
					).toBe(true);
					await expectNoOverflow(page, '.dashboard-bar, .readout-chip, .table-of-contents');
					const chart = (await page.locator('svg:has(.plain-prediction)').boundingBox())!;
					const label = (await page.locator('.plain-prediction text').boundingBox())!;
					expect(label.x).toBeGreaterThanOrEqual(chart.x);
					expect(label.x + label.width).toBeLessThanOrEqual(chart.x + chart.width);
				},
			);
		}

		test(
			'the interface is narrow at 1200×800: the aside sits under the chart',
			{ tag: '@paintless' },
			async ({ page }) => {
				await page.setViewportSize({ width: 1200, height: 800 });
				await openApp(page);
				await settled(page);

				expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe(
					'20px',
				);
				const aside = await page.locator('.dashboard-aside').boundingBox();
				const chart = await page.locator('svg:has(.plain-axis)').boundingBox();
				expect(aside).not.toBeNull();
				expect(chart).not.toBeNull();
				expect(aside!.y).toBeGreaterThanOrEqual(chart!.y + chart!.height - 1);
			},
		);
	});
}
