import { expect, test } from 'vitest';
import { tooltipPlacement } from '@/features/docs/lib/tooltipPlacement.ts';

test('sits under the target and stays inside the viewport', () => {
	expect(tooltipPlacement({ left: 100, bottom: 50 }, 1200)).toStrictEqual({ top: 56, left: 100 });
	expect(tooltipPlacement({ left: 1100, bottom: 50 }, 1200).left).toBe(672);
	expect(tooltipPlacement({ left: 2, bottom: 50 }, 1200).left).toBe(16);
});
