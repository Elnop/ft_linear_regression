import { expect, test } from 'vitest';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { groupSections } from '@/features/docs/lib/sections.ts';

function step(id: string, sectionId: DocStep['sectionId']): DocStep {
	return { id, sectionId, title: id, aside: null, children: null };
}

test('steps of one section are grouped under it', () => {
	const steps = [step('a', 'introduction'), step('b', 'introduction')];
	expect(groupSections(steps)).toStrictEqual([
		{
			id: 'introduction',
			items: [
				{ step: steps[0], index: 0 },
				{ step: steps[1], index: 1 },
			],
		},
	]);
});

test('three sections give three groups in order', () => {
	const steps = [
		step('a', 'introduction'),
		step('b', 'maths'),
		step('c', 'maths'),
		step('d', 'codeModel'),
	];
	const sections = groupSections(steps);
	expect(sections.map((section) => section.id)).toStrictEqual([
		'introduction',
		'maths',
		'codeModel',
	]);
	expect(sections.map((section) => section.items.map((item) => item.index))).toStrictEqual([
		[0],
		[1, 2],
		[3],
	]);
});
