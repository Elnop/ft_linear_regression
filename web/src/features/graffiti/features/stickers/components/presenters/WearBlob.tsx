type WearBlobProps = { seed: number; scrape: number };

export function WearBlob({ seed, scrape }: WearBlobProps) {
  return (
    <>
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.045"
        numOctaves="4"
        seed={seed}
        result="big"
      />
      <feColorMatrix
        in="big"
        type="matrix"
        values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  16 0 0 0 ${-16 * scrape}`}
        result="blob"
      />
    </>
  );
}
