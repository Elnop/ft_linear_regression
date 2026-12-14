import { useStore } from 'zustand';
import { predictionStore } from '@/features/dashboard/shared/features/dashboard-state/stores/predictionStore.ts';

export function useKm(): string {
  return useStore(predictionStore, (state) => state.km);
}
