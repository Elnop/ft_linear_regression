import { CSS_VARIABLE, FOREGROUND_VARIABLE } from '../configs/AnnotateConfig.ts';

export function colorName(color: string | undefined): string | undefined {
	const name = color === undefined ? undefined : CSS_VARIABLE.exec(color)?.[1];
	return name === FOREGROUND_VARIABLE ? undefined : name;
}
