import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { tooltipPlacement } from '@/features/docs/lib/tooltipPlacement.ts';

type Placement = { top: number; left: number };

export function useTooltipPlacement(target: HTMLElement | null) {
	const bubbleRef = useRef<HTMLDivElement>(null);
	const [placement, setPlacement] = useState<Placement | null>(null);

	const place = useCallback(() => {
		const box = bubbleRef.current?.getBoundingClientRect();
		const viewport = { width: window.innerWidth, height: window.innerHeight };
		setPlacement(
			target && box ? tooltipPlacement(target.getBoundingClientRect(), box, viewport) : null,
		);
	}, [target]);

	useLayoutEffect(place, [place]);

	useEffect(() => {
		window.addEventListener('resize', place);
		document.addEventListener('scroll', place, true);
		return () => {
			window.removeEventListener('resize', place);
			document.removeEventListener('scroll', place, true);
		};
	}, [place]);

	return { bubbleRef, placement };
}
