import type { Run } from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';

export function fakeRun(instant: boolean) {
  const sleeps: number[] = [];
  const run: Run = {
    instant,
    signal: new AbortController().signal,
    sleep(duration) {
      sleeps.push(duration);
      return Promise.resolve();
    },
    wait: (promise) => promise,
  };
  return { run, sleeps };
}
