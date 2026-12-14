import { docFigures } from '@/features/docs/lib/docFigures.ts';
import type { DocFigures } from '@/features/docs/DocsTypes.ts';
import { DATA } from '@/shared/features/regression/configs/DatasetConfig.ts';

let cached: DocFigures | null = null;

export function figures(): DocFigures {
  cached ??= docFigures(DATA);
  return cached;
}
