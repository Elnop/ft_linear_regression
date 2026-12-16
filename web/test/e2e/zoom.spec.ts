import { test } from '@test-e2e/fixtures.ts';
import { declareZoomSuites } from '@test-e2e/layoutChecks.ts';

test.use({ reducedMotion: 'reduce' });

declareZoomSuites(/kilométrage/u);
