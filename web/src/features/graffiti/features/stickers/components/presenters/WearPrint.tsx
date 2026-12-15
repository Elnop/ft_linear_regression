type WearPrintProps = { seed: number };

export function WearPrint({ seed }: WearPrintProps) {
  return (
    <>
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.8"
        numOctaves="3"
        seed={seed + 7}
        result="fine"
      />
      <feColorMatrix
        in="fine"
        type="matrix"
        values="0 0 0 0.16 0.8  0 0 0 0.16 0.78  0 0 0 0.16 0.74  0 0 0 0 1"
        result="grain"
      />
      <feBlend in="SourceGraphic" in2="grain" mode="multiply" result="tinted" />
      <feComposite in="tinted" in2="SourceGraphic" operator="in" result="print" />
      <feComposite in="print" in2="blob" operator="out" result="kept" />
    </>
  );
}
