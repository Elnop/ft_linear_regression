import { axeViolations as listAxeViolations, expect, test } from '@brutalway/playwright-fixtures';
import type { Page } from '@playwright/test';

export { expect, test };

export async function openApp(page: Page): Promise<void> {
  await page.goto('./');
  await page.getByRole('button', { name: /TAGUER/u }).waitFor();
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
  await page.getByRole('button', { name: /TAGUER/u }).click();
  await settled(page);
}
