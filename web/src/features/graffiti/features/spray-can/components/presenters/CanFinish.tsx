import { BODY, SHOULDER } from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';

export function CanFinish() {
  return (
    <>
      <path d={BODY} fill="url(#can-cylinder)" />
      <path d={SHOULDER} fill="url(#can-cylinder)" opacity=".7" />
      <rect x="17" y="307" width="106" height="11" rx="4.5" fill="url(#can-metal)" />
    </>
  );
}
