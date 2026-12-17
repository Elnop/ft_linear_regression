import { useTranslation } from 'react-i18next';
import { stepId, stepNumber } from '@/features/docs/lib/sections.ts';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import '@/features/docs/styles/steps.css';

type StepListProps = {
	steps: DocStep[];
	prefix: string;
};

function stepClassName(step: DocStep) {
	return step.blocks ? 'documentation-step documentation-step-blocks' : 'documentation-step';
}

export function StepList({ steps, prefix }: StepListProps) {
	const { t } = useTranslation('docs');

	return (
		<div className="documentation-steps">
			{steps.map((step, i) => (
				<article key={step.id} id={stepId(prefix, i)} className={stepClassName(step)} tabIndex={-1}>
					<div className="documentation-text">
						<p className="documentation-step-label">
							<span>{stepNumber(i)}</span>
							{step.label ?? t(`sections.${step.sectionId}`)}
						</p>
						<h3>{step.title}</h3>
						{step.children}
					</div>
					{step.aside}
				</article>
			))}
		</div>
	);
}
