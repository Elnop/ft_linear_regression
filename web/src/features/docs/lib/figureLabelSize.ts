import { readRem } from '@/shared/features/scene/lib/readRem.ts';
import { textSize } from '@/shared/features/type-scale/lib/typeScale.ts';

const VIEWBOX_WIDTH = 400;

export function figureLabelSize(renderedWidth: number): number | undefined {
  if (renderedWidth <= 0) return undefined;
  const size = textSize('xs', document.documentElement.clientWidth, readRem());
  return (size * VIEWBOX_WIDTH) / renderedWidth;
}
