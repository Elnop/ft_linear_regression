import { axeViolations as listAxeViolations, expect, test } from '@brutalway/playwright-fixtures';
import type { Page } from '@playwright/test';

export { expect, test };

const TRAIN_BUTTON = /^TAG(UER)?\b/u;
export const ENGLISH_TRAIN_BUTTON = /^TAG\b/u;
export const FRENCH_TRAIN_BUTTON = /^TAGUER\b/u;

export async function openApp(page: Page): Promise<void> {
	await page.goto('./');
	await page.getByRole('button', { name: TRAIN_BUTTON }).waitFor();
}

export async function settled(page: Page): Promise<void> {
	await page.waitForFunction(
		() => !document.querySelector('.button-train')?.hasAttribute('disabled'),
	);
	await page.waitForFunction(() =>
		document.getAnimations().every((animation) => animation.playState !== 'running'),
	);
}

export async function axeViolations(page: Page): Promise<string[]> {
	await settled(page);
	return listAxeViolations(page);
}

export async function diverge(page: Page): Promise<void> {
	await page.getByLabel('Learning rate').fill('3');
	await page.getByRole('button', { name: TRAIN_BUTTON }).click();
	await settled(page);
}
