import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { SprayCanArt } from '@/features/graffiti/features/spray-can/components/presenters/SprayCanArt.tsx';
import { fingerprint } from '@test-support/fingerprint.ts';

test('the can draws the same svg as before', async () => {
  const screen = await render(<SprayCanArt />);
  expect(fingerprint(screen.container.innerHTML)).toBe('487aec90-7e909c40');
});
