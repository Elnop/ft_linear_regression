import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';
import { measureTitle } from '@/shared/features/scene/lib/measureTitle.ts';
import type { TitleLayout, TitleLayoutOptions } from '@/shared/features/scene/types/TitleTypes.ts';
import { HEAD_WIDTH_REM, WIDE_EM } from '@/shared/features/scene/configs/SceneConfig.ts';
import { LINE_HEIGHT } from '@/shared/features/scene/configs/TitleConfig.ts';

const TITLE = 'ft_linear_regression';
const SPLIT_TITLE_BELOW_REM = 43.75;
const TITLE_GAP_BELOW_REM = 3.75;
const TITLE_TO_HEAD_GAP_REM = 1.5;

function titleMaxWidth({ width, padding, rem }: TitleLayoutOptions) {
  if (width < WIDE_EM * rem) return width - 2 * padding;
  return Math.min(
    width * 0.6,
    920,
    width - 2 * padding - (HEAD_WIDTH_REM + TITLE_TO_HEAD_GAP_REM) * rem,
  );
}

function titleBox(options: TitleLayoutOptions, top: number) {
  return {
    width: titleMaxWidth(options),
    height: options.chartTop - top - TITLE_GAP_BELOW_REM * options.rem,
  };
}

function fitEm(unit: Rectangle, box: { width: number; height: number }) {
  return Math.max(8, Math.min(52, box.width / unit.width, box.height / unit.height));
}

export function titleLayout(options: TitleLayoutOptions): TitleLayout {
  const top = Math.max(14, Math.min(28, options.height * 0.025));
  const texts =
    options.width < SPLIT_TITLE_BELOW_REM * options.rem ? ['ft_linear_', 'regression'] : [TITLE];
  const unit = measureTitle(texts);
  const em = fitEm(unit, titleBox(options, top));
  return {
    rectangle: { x: options.padding, y: top, width: unit.width * em, height: unit.height * em },
    em,
    lines: texts.map((text, k) => ({
      text,
      x: options.padding - unit.x * em,
      baseline: top + (k * LINE_HEIGHT - unit.y) * em,
    })),
  };
}
