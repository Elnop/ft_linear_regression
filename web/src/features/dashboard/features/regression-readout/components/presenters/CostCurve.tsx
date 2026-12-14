type CostCurveProps = {
  points: string;
  color: string;
};

export function CostCurve({ points, color }: CostCurveProps) {
  return (
    <>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="cost-glow"
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </>
  );
}
