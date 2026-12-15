import { INTRODUCTION } from '@/features/docs/IntroductionContent.tsx';
import { MATHS } from '@/features/docs/MathsContent.tsx';
import { REGRESSION } from '@/features/docs/RegressionContent.tsx';
import { DESCENT } from '@/features/docs/DescentContent.tsx';
import { PROJECT } from '@/features/docs/ProjectContent.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';

export const THEORY: DocStep[] = [...INTRODUCTION, ...MATHS, ...REGRESSION, ...DESCENT, ...PROJECT];
