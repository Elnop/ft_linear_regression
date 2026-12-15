export function plainChartLabel(sampleCount: number): string {
  return [
    `Prix en fonction du kilométrage : ${sampleCount} voitures`,
    'et droite de régression',
  ].join(' ');
}
