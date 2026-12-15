export type Segment = { key: number; x1: number; y1: number; x2: number; y2: number };
export type Label = { key: number; text: string; x: number; y: number };

export type AxisLayout = {
  bottom: number;
  right: number;
  priceGrid: Segment[];
  kmGrid: Segment[];
  kmLabels: Label[];
  priceLabels: Label[];
};
