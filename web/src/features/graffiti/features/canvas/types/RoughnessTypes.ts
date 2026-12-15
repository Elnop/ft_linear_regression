export type Roughness = { at: (x: number, y: number) => number };

export type FieldSize = { width: number; height: number };

export type BlurShape = FieldSize & { radius: number };
