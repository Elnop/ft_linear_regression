import { expect, test } from 'vitest';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { theoryHref } from '@/features/docs/lib/theoryHref.ts';

function step(id: string): DocStep {
	return { id, sectionId: 'introduction', title: id, aside: null, children: null };
}

test('points at the position of the step', () => {
	const steps = [step('a'), step('b'), step('c')];
	expect(theoryHref(steps, 'b')).toBe('#documentation-theory-2');
});

test('throws when the id is missing', () => {
	expect(() => theoryHref([step('a')], 'z')).toThrow('theory step z not found');
});
