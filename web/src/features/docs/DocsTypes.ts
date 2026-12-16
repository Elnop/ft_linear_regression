import type { ReactNode } from 'react';
import type { Sample, Thetas } from '@core/types/CoreTypes.ts';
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
};

export type TabId = (typeof TABS)[number];

export type TableOfContentsSection = {
	id: SectionId;
	items: { step: DocStep; index: number }[];
};

export type Token = {
	kind: 'string' | 'number' | 'keyword' | 'type' | 'call' | 'text';
	text: string;
	offset: number;
};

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
};

export type FigurePoint = { x: number; y: number };

export type DescentGeometry = {
	path: string;
	start: FigurePoint;
	dots: FigurePoint[];
	strides: { from: FigurePoint; to: FigurePoint }[];
};
