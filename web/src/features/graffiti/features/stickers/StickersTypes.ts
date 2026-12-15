export type ArtName =
  'logo42' | 'piscine' | 'formula' | 'car' | 'typescript' | 'react' | 'norminette' | 'descent';
export type Art = { name: ArtName; viewWidth: number; viewHeight: number };
export type Corner = 'topLeft' | 'topRight' | 'bottomRight' | 'bottomLeft';
type Wear = { seed: number; scrape: number };
export type Damage = Wear &
  (
    | { peel?: never; tear?: never }
    | { peel: [Corner, number]; tear?: never }
    | { tear: number; peel?: never }
  );
type Item = {
  art: Art;
  offsetX: number;
  offsetY: number;
  width: number;
  rotation: number;
  damage: Damage;
};
export type Cluster = { u: number; v: number; items: Item[] };
export type PlacedSticker = {
  art: Art;
  damage: Damage;
  width: number;
  x: number;
  y: number;
  rotation: number;
};

export type TornEdgeOptions = {
  width: number;
  height: number;
  x: number;
  seed: number;
  inset?: number;
};
export type PeelGeometry = { keep: string; cut: string; matrix: string };
export type StickerCuts = { peel: PeelGeometry | undefined; tearX: number | undefined };
