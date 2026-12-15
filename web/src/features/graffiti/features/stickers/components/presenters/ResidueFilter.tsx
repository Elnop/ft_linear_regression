type ResidueFilterProps = { id: string; seed: number };

export function ResidueFilter({ id, seed }: ResidueFilterProps) {
  return (
    <filter id={`${id}-residue`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="3" seed={seed + 3} />
      <feColorMatrix
        type="matrix"
        values="0.35 0 0 0 0.6  0.35 0 0 0 0.58  0.35 0 0 0 0.54  -6 0 0 0 4.4"
      />
      <feComposite in2="SourceGraphic" operator="in" />
    </filter>
  );
}
