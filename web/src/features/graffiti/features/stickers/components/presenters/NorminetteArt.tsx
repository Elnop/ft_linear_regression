import { useTranslation } from 'react-i18next';
import { NorminetteInnerBorder } from '@/features/graffiti/features/stickers/components/presenters/NorminetteInnerBorder.tsx';
import { NorminetteOuterBorder } from '@/features/graffiti/features/stickers/components/presenters/NorminetteOuterBorder.tsx';
import { NorminetteStamp } from '@/features/graffiti/features/stickers/components/presenters/NorminetteStamp.tsx';

export function NorminetteArt() {
	const { t } = useTranslation('graffiti');
	return (
		<>
			<rect width="180" height="82" rx="8" fill="#f6f2e8" />
			<NorminetteOuterBorder />
			<NorminetteInnerBorder />
			<text
				x="90"
				y="44"
				textAnchor="middle"
				fontFamily="var(--anton)"
				fontSize="26"
				fill="#1f9d55"
				letterSpacing="2"
			>
				{t('stickers.norminetteTitle')}
			</text>
			<NorminetteStamp />
		</>
	);
}
