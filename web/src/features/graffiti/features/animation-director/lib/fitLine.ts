import type { Letter } from '@/features/graffiti/features/animation-director/types/TitleBrushTypes.ts';

function mean(letters: Letter[], axis: 'x' | 'y'): number {
  return letters.reduce((sum, letter) => sum + letter[axis], 0) / letters.length;
}

function deviationSums(letters: Letter[], meanX: number, meanY: number) {
  let covariance = 0;
  let variance = 0;
  for (const letter of letters) {
    covariance += (letter.x - meanX) * (letter.y - meanY);
    variance += (letter.x - meanX) ** 2;
  }
  return { covariance, variance };
}

export function fitLine(letters: Letter[]): (x: number) => number {
  const meanX = mean(letters, 'x');
  const meanY = mean(letters, 'y');
  const { covariance, variance } = deviationSums(letters, meanX, meanY);
  const slope = variance ? covariance / variance : 0;
  return (x) => meanY + slope * (x - meanX);
}
