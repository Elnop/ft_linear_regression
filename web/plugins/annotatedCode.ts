import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { AnnotationService } from './AnnotationService.ts';
import { ANNOTATED_SUFFIX } from './configs/AnnotateConfig.ts';

async function moduleOf(service: AnnotationService, file: string): Promise<string> {
	try {
		return await service.moduleFor(file);
	} catch (cause) {
		const reason = cause instanceof Error ? cause.message : String(cause);
		throw new Error(`annotated-code: cannot annotate ${file}: ${reason}`, { cause });
	}
}

export function annotatedCode(): Plugin {
	let service: AnnotationService | undefined;
	return {
		name: 'annotated-code',
		configResolved(config) {
			service = new AnnotationService(resolve(config.root, '..'));
		},
		load(id) {
			if (!id.endsWith(ANNOTATED_SUFFIX) || !service) return undefined;
			const file = id.slice(0, -ANNOTATED_SUFFIX.length);
			this.addWatchFile(file);
			return moduleOf(service, file);
		},
		watchChange(id) {
			service?.invalidate(id);
		},
		buildEnd() {
			service?.stop();
		},
		closeBundle() {
			service?.stop();
		},
	};
}
