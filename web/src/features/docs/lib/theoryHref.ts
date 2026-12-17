import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { stepId } from '@/features/docs/lib/sections.ts';

export function theoryHref(steps: DocStep[], id: string): string {
	const index = steps.findIndex((step) => step.id === id);
	if (index === -1) throw new Error(`theory step ${id} not found`);
	return `#${stepId('theory', index)}`;
}
