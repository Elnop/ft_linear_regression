type Offset = { x?: number; y?: number };

export function revealMotion(visible: boolean, from: Offset) {
  return {
    style: visible ? {} : { pointerEvents: 'none' as const },
    animate: visible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: from.x ?? 0, y: from.y ?? 0 },
    transition: { duration: visible ? 0.7 : 0.3, ease: [0.22, 1, 0.36, 1] as const },
  };
}
