import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import { rawTagsInSteps } from '@test-support/rawTags.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test.each(['fr', 'en'])('no theory step shows a raw tag in %s', async (language) => {
	expect(await rawTagsInSteps(language, THEORY)).toStrictEqual([]);
});
