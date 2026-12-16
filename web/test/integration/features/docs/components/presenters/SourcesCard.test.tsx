import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { SourcesCard } from '@/features/docs/components/presenters/SourcesCard.tsx';
import { rawTagsIn } from '@test-support/rawTags.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test.each(['fr', 'en'])('the sources card shows no raw tag in %s', async (language) => {
	expect(await rawTagsIn(language, <SourcesCard />)).toStrictEqual([]);
});
