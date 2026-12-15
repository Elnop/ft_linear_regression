import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { Sticker } from '@/features/graffiti/features/stickers/components/presenters/Sticker.tsx';
import {
  car,
  descent,
  formula,
  logo42,
  norminette,
  piscine,
  react,
  typescript,
} from '@/features/graffiti/features/stickers/configs/ArtsConfig.ts';
import type { Damage } from '@/features/graffiti/features/stickers/StickersTypes.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

const ARTS = [logo42, piscine, formula, car, typescript, react, norminette, descent];
const DAMAGES: Damage[] = [
  { seed: 3, scrape: 0.63 },
  { seed: 3, scrape: 0.63, peel: ['topRight', 0.3] },
  { seed: 8, scrape: 0.6, peel: ['bottomLeft', 0.45] },
  { seed: 5, scrape: 0.63, tear: 0.68 },
];

async function markup(art: (typeof ARTS)[number], damage: Damage) {
  const screen = await render(
    <Sticker art={art} damage={damage} width={90} x={12} y={34} rotation={-6} />,
  );
  return screen.container.innerHTML.replaceAll(/_r_[a-z0-9]+_/gu, 'ID');
}

test('each art draws the same svg as before', async () => {
  const drawn: Record<string, string> = {};
  for (const art of ARTS) drawn[art.name] = fingerprint(await markup(art, DAMAGES[0]));
  expect(drawn).toStrictEqual({
    logo42: '44bcde67-8c41b4c7',
    piscine: 'dacc128f-61b7fe4e',
    formula: '851a9272-3ce705c7',
    car: 'd889e9dd-f9267eaa',
    typescript: '7c85dfbb-3f30d70a',
    react: 'db817c27-cf3b0f4e',
    norminette: '69ab53f-6b93f9f0',
    descent: 'aefddf02-cdc35510',
  });
});

test('each kind of damage draws the same svg as before', async () => {
  const drawn: string[] = [];
  for (const damage of DAMAGES) drawn.push(fingerprint(await markup(descent, damage)));
  for (const damage of DAMAGES) drawn.push(fingerprint(await markup(piscine, damage)));
  expect(drawn).toStrictEqual([
    'aefddf02-cdc35510',
    '9097621d-72a03b88',
    '8f1ca2bc-9ee3446b',
    'c0461472-33a72337',
    'dacc128f-61b7fe4e',
    '7d61ee56-dc53908d',
    '111495fd-52816c41',
    '4efce925-6bc268d4',
  ]);
});

test('the sticker is placed by its left, top and rotation', async () => {
  const html = await markup(logo42, DAMAGES[0]);
  expect(html).toContain('left: 12px; top: 34px; transform: rotate(-6deg);');
  expect(html).toContain('viewBox="0 0 120 120"');
});
