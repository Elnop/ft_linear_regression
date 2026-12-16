import { expect, test } from 'vitest';
import { tooltipPlacement } from '@/features/docs/lib/tooltipPlacement.ts';

const VIEWPORT = { width: 1200, height: 800 };
const BUBBLE = { width: 300, height: 80 };

test('sits under the target when it fits', () => {
	const target = { left: 100, top: 40, bottom: 60 };
	expect(tooltipPlacement(target, BUBBLE, VIEWPORT)).toStrictEqual({ top: 66, left: 100 });
});

test('stays inside the viewport sideways', () => {
	expect(tooltipPlacement({ left: 1100, top: 40, bottom: 60 }, BUBBLE, VIEWPORT).left).toBe(884);
	expect(tooltipPlacement({ left: 2, top: 40, bottom: 60 }, BUBBLE, VIEWPORT).left).toBe(16);
});

test('goes above the target when it would overflow the bottom', () => {
	const target = { left: 100, top: 740, bottom: 760 };
	expect(tooltipPlacement(target, BUBBLE, VIEWPORT).top).toBe(654);
});
