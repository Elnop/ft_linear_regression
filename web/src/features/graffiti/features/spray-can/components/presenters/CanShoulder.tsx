import { SHOULDER } from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';

export function CanShoulder() {
  return (
    <>
      <rect x="46" y="52" width="48" height="13" rx="3.5" fill="url(#can-metal)" />
      <path d={SHOULDER} fill="url(#can-metal)" />
      <path d="M44 70 Q70 60 96 70" stroke="rgba(255,255,255,.35)" strokeWidth="1" fill="none" />
      <rect x="17" y="101" width="106" height="9" rx="3.5" fill="url(#can-metal)" />
    </>
  );
}
