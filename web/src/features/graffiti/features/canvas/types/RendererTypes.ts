import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

export type Renderer = {
  resize: (cssWidth: number, cssHeight: number) => void;
  setWall: (image: HTMLImageElement) => void;
  render: (layers: Layer[]) => void;
  release: (layer: Layer) => void;
  destroy: () => void;
};

export type PixelSource = { stride: number; type: number; data: ArrayBufferView };

export type GpuLayer = { film: WebGLTexture; pool: WebGLTexture; mist: WebGLTexture };

export type Quad = { vertexArray: WebGLVertexArrayObject; buffer: WebGLBuffer };
