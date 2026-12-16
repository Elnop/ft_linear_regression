import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';
import { scrollToDocumentation } from '@/features/dashboard/lib/scrollToDocumentation.ts';
import '@/features/dashboard/shared/features/panels/panels.css';

type HeadBarProps = { chips: ReactNode; toggles: ReactNode; languageSwitch: ReactNode };

export function HeadBar({ chips, toggles, languageSwitch }: HeadBarProps) {
	const { t } = useTranslation('dashboard');
	return (
		<div className="dashboard-head">
			{chips}
			<div className="dashboard-head-actions">
				<div className="dashboard-head-language dashboard-hit">{languageSwitch}</div>
				{toggles}
				<button
					type="button"
					className="head-button documentation-jump glass dashboard-hit"
					onClick={scrollToDocumentation}
				>
					{t('layout.doc')}
					<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor">
						<path d="M11 4h2v12l5-5 1.4 1.4L12 19.8 4.6 12.4 6 11l5 5z" />
					</svg>
				</button>
			</div>
		</div>
	);
}
