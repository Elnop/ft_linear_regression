import { useStore } from 'zustand';
import { sceneStore } from '@/shared/features/scene/sceneStore.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

export function useScene(): Scene {
  return useStore(sceneStore, (state) => state);
}
