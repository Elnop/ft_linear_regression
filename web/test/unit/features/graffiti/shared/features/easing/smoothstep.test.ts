import { expect, test } from 'vitest';
import { smoothstep } from '@/features/graffiti/shared/features/easing/smoothstep.ts';

test('smoothstep clamps outside zero and one and eases between them', () => {
  expect(smoothstep(-1)).toBe(0);
  expect(smoothstep(2)).toBe(1);
  expect(smoothstep(0.5)).toBe(0.5);
  expect(smoothstep(0.25)).toBe(0.15625);
});
