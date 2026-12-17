import type { CSSProperties, ReactNode, RefObject } from 'react';
import type { Sample, Scale, Thetas } from '@core/types/CoreTypes.ts';
import type { SECTIONS } from '@/features/docs/configs/SectionsConfig.ts';
import type { TABS } from '@/features/docs/configs/TabsConfig.ts';

type SectionId = (typeof SECTIONS)[number];

export type DocStep = {
	id: string;
	sectionId: SectionId;
	label?: ReactNode;
	title: ReactNode;
	aside: ReactNode;
	children: ReactNode;
	blocks?: CodeBlock[];
};

export type TabId = (typeof TABS)[number];

export type TableOfContentsSection = {
	id: SectionId;
	items: { step: DocStep; index: number }[];
};

type AnnotatedToken = { text: string; color?: string; hover?: string };

export type AnnotatedLine = AnnotatedToken[];

export type CodeBlockPart = { lines: number; explanation: ReactNode };

export type CodeBlock = { file: string; lines: AnnotatedLine[]; explanation: ReactNode };

export type LineRange = { from?: number; to?: number };

export type CodeCell = { key: string; text: string; style?: CSSProperties; hover?: string };

export type CodeRow = { key: string; cells: CodeCell[] };

export type DocFigures = {
	sampleCount: number;
	firstSamples: [Sample, Sample];
	kmMin: number;
	kmMax: number;
	meanSquaredKm: number;
	learningRate: number;
	iterations: number;
	descent: Thetas & { cost: number };
	leastSquares: Thetas;
	r2: number;
	rmse: number;
	mae: number;
	meanPrice: number;
	exampleMileage: number;
	examplePrice: number;
	divergentLearningRate: number;
	divergenceIteration: number;
	scale: Scale;
	firstNormalizedKm: number;
	initialCost: number;
	normalizedDescent: Thetas;
	stableLearningRate: number;
};

export type FigurePoint = { x: number; y: number };

export type DescentGeometry = {
	path: string;
	start: FigurePoint;
	dots: FigurePoint[];
	strides: { from: FigurePoint; to: FigurePoint }[];
};

export type CodeTooltip = { key: string; text: string; style: CSSProperties };

export type CodeBubble = {
	tooltip: CodeTooltip | null;
	id: string;
	label: string;
	ref: RefObject<HTMLDivElement | null>;
};

export type CodeHandlers = {
	onShow: (target: HTMLElement, key: string, text: string) => void;
	onFocusCell: (target: HTMLElement, key: string, text: string) => void;
	onLeave: () => void;
	onBlur: () => void;
	onKeep: () => void;
	onNavigate: (pressed: string, from: string) => boolean;
};
