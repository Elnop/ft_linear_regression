export type CanPose = {
  x: number;
  y: number;
  angle: number;
  rattle: number;
  spraying: boolean;
  resting: boolean;
  color: string;
};

export type MistOptions = {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  canWidth: number;
};
