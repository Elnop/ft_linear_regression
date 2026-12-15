export function WearHoles() {
  return (
    <>
      <feColorMatrix
        in="fine"
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -14 0 0 0 11"
        result="holes"
      />
      <feComposite in="merged" in2="holes" operator="in" />
    </>
  );
}
