import { fitLine } from '@/features/graffiti/features/animation-director/lib/fitLine.ts';
import type {
  Letter,
  Line,
} from '@/features/graffiti/features/animation-director/types/TitleBrushTypes.ts';
import type { Stroke, TitleLine } from '@/shared/features/scene/types/TitleTypes.ts';

function coordinates(strokes: Stroke[], axis: 'x' | 'y'): number[] {
  return strokes.flatMap((stroke) => stroke.points.map((point) => point[axis]));
}

function makeLetter(strokes: Stroke[]): Letter {
  const xs = coordinates(strokes, 'x');
  const ys = coordinates(strokes, 'y');
  return {
    x: (Math.min(...xs) + Math.max(...xs)) / 2,
    y: (Math.min(...ys) + Math.max(...ys)) / 2,
    strokes,
  };
}

function makeLine(letterStrokes: TitleLine): Line {
  const letters = letterStrokes.map((strokes) => makeLetter(strokes));
  return { letters, y: fitLine(letters) };
}

export function letterLines(lines: TitleLine[]): Line[] {
  return lines.map((letterStrokes) => makeLine(letterStrokes));
}
