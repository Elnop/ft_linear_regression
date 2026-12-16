import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '@/features/language-switch/LanguagesConfig.ts';
import type { Language } from '@/features/language-switch/LanguagesTypes.ts';
import '@/features/language-switch/language-switch.css';

export function LanguageSwitchContainer() {
	const { t, i18n } = useTranslation('app');

	function choose(language: Language) {
		i18n.changeLanguage(language).catch(reportError);
	}

	return (
		<div className="language-switch dashboard-hit" role="group" aria-label={t('language')}>
			{LANGUAGES.map((language) => (
				<button
					key={language}
					type="button"
					lang={language}
					aria-pressed={i18n.resolvedLanguage === language}
					onClick={() => choose(language)}
				>
					{t(`languages.${language}`)}
				</button>
			))}
		</div>
	);
}
