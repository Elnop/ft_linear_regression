import { useTranslation } from 'react-i18next';
export function NorminetteStamp() {
	const { t } = useTranslation('graffiti');
	return (
		<>
			<path
				d="M44 56 l4 4 l8 -9"
				fill="none"
				stroke="#1f9d55"
				strokeWidth="2.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<text
				x="62"
				y="62"
				fontFamily="var(--monospace)"
				fontWeight="800"
				fontSize="12"
				fill="#1f9d55"
			>
				{t('stickers.norminetteStamp')}
			</text>
		</>
	);
}
