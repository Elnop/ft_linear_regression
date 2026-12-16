import { test } from '@test-e2e/fixtures.ts';
import { declareZoomSuites } from '@test-e2e/layoutChecks.ts';

test.use({ locale: 'en-US', reducedMotion: 'reduce' });

declareZoomSuites(/mileage/u);
