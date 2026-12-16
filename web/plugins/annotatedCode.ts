import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { AnnotationService } from './AnnotationService.ts';
import { ANNOTATED_SUFFIX } from './configs/AnnotateConfig.ts';

export function annotatedCode(): Plugin {
	let service: AnnotationService | undefined;
	return {
		name: 'annotated-code',
		configResolved(config) {
			service = new AnnotationService(resolve(config.root, '..'));
		},
		load(id) {
			if (!id.endsWith(ANNOTATED_SUFFIX)) return undefined;
			const file = id.slice(0, -ANNOTATED_SUFFIX.length);
			this.addWatchFile(file);
			return service?.moduleFor(file);
		},
		watchChange() {
			service?.stop();
		},
		buildEnd() {
			service?.stop();
		},
	};
}
