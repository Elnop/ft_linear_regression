import { afterEach } from 'vitest';

afterEach(() => {
  if (typeof document !== 'undefined') document.documentElement.style.fontSize = '';
});
