import { CAP, PAINT_FILL } from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';

export function CanActuator() {
  return (
    <g className="spray-can-actuator">
      <rect x="42" y="28.5" width="12" height="9" rx="2.2" fill="url(#can-metal)" />
      <ellipse cx="44.6" cy="33" rx="1.6" ry="2.3" fill="#050506" />
      <path d={CAP} style={PAINT_FILL} />
      <path d="M56 24 h10 v-1 Q60 22 56 24Z" fill="rgba(255,255,255,.5)" />
      <rect x="52" y="44" width="38" height="1.6" fill="rgba(0,0,0,.3)" />
      <rect x="52" y="48" width="38" height="1.6" fill="rgba(0,0,0,.3)" />
      <path d={CAP} fill="url(#can-cylinder)" />
      <path d={CAP} fill="url(#can-top)" />
    </g>
  );
}
