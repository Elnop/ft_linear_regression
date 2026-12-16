import { Trans } from 'react-i18next';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';

export const INTRODUCTION: DocStep[] = [
	{
		id: 'introduction-ml',
		sectionId: 'introduction',
		title: <Trans i18nKey="theory.introduction.ml.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.introduction.ml.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.introduction.ml.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.introduction.ml.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'introduction-supervised',
		sectionId: 'introduction',
		title: <Trans i18nKey="theory.introduction.supervised.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.introduction.supervised.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.introduction.supervised.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.introduction.supervised.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
];
