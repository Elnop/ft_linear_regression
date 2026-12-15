type WearResidueProps = { seed: number };

export function WearResidue({ seed }: WearResidueProps) {
  return (
    <>
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.22"
        numOctaves="3"
        seed={seed + 13}
        result="soft"
      />
      <feColorMatrix
        in="soft"
        type="matrix"
        values="0.35 0 0 0 0.6  0.35 0 0 0 0.58  0.35 0 0 0 0.54  -6 0 0 0 4.6"
        result="residue"
      />
      <feComposite in="residue" in2="blob" operator="in" result="residue-blob" />
      <feComposite in="residue-blob" in2="SourceGraphic" operator="in" result="residue-print" />
      <feMerge result="merged">
        <feMergeNode in="residue-print" />
        <feMergeNode in="kept" />
      </feMerge>
    </>
  );
}
