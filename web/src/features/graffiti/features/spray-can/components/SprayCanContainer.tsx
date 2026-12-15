import { SprayCanArt } from '@/features/graffiti/features/spray-can/components/presenters/SprayCanArt.tsx';
import { useSprayCan } from '@/features/graffiti/features/spray-can/useSprayCan.ts';
import { useEngine } from '@/features/graffiti/shared/features/paint-engine/useEngine.ts';
import '@/features/graffiti/features/spray-can/spray-can.css';

export function SprayCanContainer() {
  const engine = useEngine((state) => state.engine);
  const { box, mist } = useSprayCan(engine);
  return (
    <>
      <canvas ref={mist} className="spray-mist" aria-hidden="true" />
      <div ref={box} className="spray-can gone" aria-hidden="true">
        <SprayCanArt />
      </div>
    </>
  );
}
