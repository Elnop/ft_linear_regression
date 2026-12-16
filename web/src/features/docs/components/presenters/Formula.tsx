import type { ReactNode } from 'react';
import '@/features/docs/styles/code.css';

type FormulaProps = { children: ReactNode };

export function Formula({ children }: FormulaProps) {
	return <pre className="documentation-code documentation-math">{children}</pre>;
}
