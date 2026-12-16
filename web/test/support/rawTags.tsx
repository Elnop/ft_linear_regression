import type { ReactNode } from 'react';
import { getI18n } from 'react-i18next';
import { render } from 'vitest-browser-react';
import type { DocStep } from '@/features/docs/DocsTypes.ts';

const RAW_TAG = /<\/?[a-z][a-z0-9]*>/iu;

async function proseOf(node: ReactNode) {
	const rendered = await render(<>{node}</>);
	const copy = document.createElement('div');
	copy.innerHTML = rendered.container.innerHTML;
	for (const block of copy.querySelectorAll('pre')) {
		block.remove();
	}
	return copy.textContent ?? '';
}

export async function rawTagsInSteps(language: string, steps: DocStep[]) {
	await getI18n().changeLanguage(language);
	const leaks: string[] = [];
	for (const step of steps) {
		for (const part of [step.title, step.aside, step.children]) {
			const found = (await proseOf(part)).match(RAW_TAG);
			if (found) {
				leaks.push(`${step.id}: ${found[0]}`);
			}
		}
	}
	return leaks;
}

export async function rawTagsIn(language: string, node: ReactNode) {
	await getI18n().changeLanguage(language);
	return (await proseOf(node)).match(RAW_TAG) ?? [];
}
