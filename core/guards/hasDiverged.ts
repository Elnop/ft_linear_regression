import type { Thetas } from '../types/CoreTypes.ts';
import { hasFiniteThetas } from './hasFiniteThetas.ts';

export function hasDiverged(thetas: Thetas, cost: number): boolean {
	return !hasFiniteThetas(thetas) || !Number.isFinite(cost);
}
