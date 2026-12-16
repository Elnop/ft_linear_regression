import { expect, test } from 'vitest';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { groupSections } from '@/features/docs/lib/sections.ts';

function step(id: string, sectionId: string): DocStep {
	return { id, sectionId, section: sectionId, label: id, title: id, aside: null, children: null };
}

test('steps of one section are grouped under it', () => {
	const steps = [step('a', 'intro'), step('b', 'intro')];
	expect(groupSections(steps)).toStrictEqual([
		{
			id: 'intro',
			title: 'intro',
			items: [
				{ step: steps[0], index: 0 },
				{ step: steps[1], index: 1 },
			],
		},
	]);
});

test('three sections give three groups in order', () => {
	const steps = [step('a', 'intro'), step('b', 'maths'), step('c', 'maths'), step('d', 'code')];
	const sections = groupSections(steps);
	expect(sections.map((section) => section.id)).toStrictEqual(['intro', 'maths', 'code']);
	expect(sections.map((section) => section.items.map((item) => item.index))).toStrictEqual([
		[0],
		[1, 2],
		[3],
	]);
});
