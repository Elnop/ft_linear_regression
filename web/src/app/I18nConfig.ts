import type { InitOptions } from 'i18next';
import enApp from '@/app/locales/en/app.json';
import frApp from '@/app/locales/fr/app.json';
import enDashboard from '@/features/dashboard/locales/en/dashboard.json';
import frDashboard from '@/features/dashboard/locales/fr/dashboard.json';
import enDocs from '@/features/docs/locales/en/docs.json';
import frDocs from '@/features/docs/locales/fr/docs.json';
import enGraffiti from '@/features/graffiti/locales/en/graffiti.json';
import frGraffiti from '@/features/graffiti/locales/fr/graffiti.json';

export const I18N_OPTIONS: InitOptions = {
	lng: 'en',
	fallbackLng: 'en',
	defaultNS: 'app',
	resources: {
		en: { app: enApp, dashboard: enDashboard, docs: enDocs, graffiti: enGraffiti },
		fr: { app: frApp, dashboard: frDashboard, docs: frDocs, graffiti: frGraffiti },
	},
	interpolation: { escapeValue: false },
	initAsync: false,
};
