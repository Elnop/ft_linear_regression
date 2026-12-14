import { createStore } from 'zustand/vanilla';
import type {
  Engine,
  EngineState,
} from '@/features/graffiti/shared/features/paint-engine/types/EngineTypes.ts';

export const engineStore = createStore<EngineState>()(() => ({ engine: null, failed: false }));

export const engineActions = {
  publish: (engine: Engine | null) => engineStore.setState({ engine }),
  fail: (error: unknown) => {
    console.error(error);
    engineStore.setState({ engine: null, failed: true });
  },
};
