import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { HeadBar } from '@/features/dashboard/components/presenters/HeadBar.tsx';

test('the language switch sits in a clickable slot owned by the dashboard', async () => {
	const screen = await render(
		<HeadBar chips={null} toggles={null} languageSwitch={<p>switch</p>} />,
	);
	const slot = screen.getByText('switch').element().parentElement;
	expect(slot?.classList.contains('dashboard-head-language')).toBe(true);
	expect(slot?.classList.contains('dashboard-hit')).toBe(true);
});
