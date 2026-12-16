import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import '@/app/globals.css';
import { App } from '@/app/App.tsx';
import { createI18n } from '@/app/createI18n.ts';
import { followLanguage, preferredLanguage } from '@/features/language-switch/languageStorage.ts';
import { applyPalette } from '@/shared/features/palette/applyPalette.ts';
import { applyTypeScale } from '@/shared/features/type-scale/lib/applyTypeScale.ts';

applyPalette(document.documentElement);
applyTypeScale(document.documentElement);

const i18n = createI18n(preferredLanguage());
followLanguage(i18n);

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<I18nextProvider i18n={i18n}>
			<App />
		</I18nextProvider>
	</StrictMode>,
);
