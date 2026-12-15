import { compileProgram } from '@/features/graffiti/features/canvas/lib/compileProgram.ts';
import { coverRectangle } from '@/features/graffiti/features/canvas/lib/coverRectangle.ts';
import { createQuad } from '@/features/graffiti/features/canvas/lib/createQuad.ts';
import { LayerTextures } from '@/features/graffiti/features/canvas/lib/LayerTextures.ts';
import { uniformLocations } from '@/features/graffiti/features/canvas/lib/uniformLocations.ts';
import {
  PAINT_FRAGMENT_SHADER,
  QUAD_VERTEX_SHADER,
} from '@/features/graffiti/features/canvas/configs/ShadersConfig.ts';
import type {
  GpuLayer,
  Quad,
  Renderer,
} from '@/features/graffiti/features/canvas/types/RendererTypes.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

function webGl2Context(canvas: HTMLCanvasElement): WebGL2RenderingContext {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!gl) throw new Error('WebGL2 unavailable');
  return gl;
}

export class GlRenderer implements Renderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly gl: WebGL2RenderingContext;
  private readonly paintProgram: WebGLProgram;
  private readonly paintUniform: (name: string) => WebGLUniformLocation | null;
  private readonly quad: Quad;
  private readonly textures: LayerTextures;
  private wallTexture: WebGLTexture | null = null;
  private wallSize = { width: 1, height: 1 };
  private view = { width: 1, height: 1 };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.gl = webGl2Context(canvas);
    this.paintProgram = compileProgram(this.gl, QUAD_VERTEX_SHADER, PAINT_FRAGMENT_SHADER);
    this.paintUniform = uniformLocations(this.gl, this.paintProgram);
    this.quad = createQuad(this.gl);
    this.textures = new LayerTextures(this.gl);
  }

  resize(cssWidth: number, cssHeight: number): void {
    this.view = { width: cssWidth, height: cssHeight };
  }

  setWall(image: HTMLImageElement): void {
    const { gl } = this;
    if (this.wallTexture) gl.deleteTexture(this.wallTexture);
    this.wallTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.wallTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.wallSize = { width: image.naturalWidth, height: image.naturalHeight };
  }

  render(layers: Layer[]): void {
    const { gl } = this;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindVertexArray(this.quad.vertexArray);
    if (!this.wallTexture) return;
    this.beginPaint();
    for (const layer of layers) this.drawLayer(layer, this.wallTexture);
  }

  release(layer: Layer): void {
    this.textures.release(layer);
  }

  destroy(): void {
    const { gl } = this;
    this.textures.destroy();
    if (this.wallTexture) gl.deleteTexture(this.wallTexture);
    gl.deleteProgram(this.paintProgram);
    gl.deleteBuffer(this.quad.buffer);
    gl.deleteVertexArray(this.quad.vertexArray);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  private coverArea() {
    const rectangle = coverRectangle(
      this.wallSize.width,
      this.wallSize.height,
      this.view.width,
      this.view.height,
    );
    return [
      rectangle.x / this.view.width,
      rectangle.y / this.view.height,
      rectangle.width / this.view.width,
      rectangle.height / this.view.height,
    ] as const;
  }

  private beginPaint(): void {
    const { gl, paintUniform } = this;
    const cover = this.coverArea();
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(this.paintProgram);
    gl.uniform2f(paintUniform('uView'), this.view.width, this.view.height);
    gl.uniform4f(paintUniform('uCover'), ...cover);
    gl.uniform1i(paintUniform('uWall'), 0);
    gl.uniform1i(paintUniform('uFilm'), 1);
    gl.uniform1i(paintUniform('uMist'), 2);
    gl.uniform1i(paintUniform('uPool'), 3);
  }

  private drawLayer(layer: Layer, wall: WebGLTexture): void {
    const { gl } = this;
    const textures = this.textures.sync(layer);
    if (layer.opacity <= 0) return;
    this.bindTextures(wall, textures);
    this.setLayerUniforms(layer);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private bindTextures(wall: WebGLTexture, textures: GpuLayer): void {
    const { gl } = this;
    for (const [unit, texture] of [wall, textures.film, textures.mist, textures.pool].entries()) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
    }
  }

  private setLayerUniforms(layer: Layer): void {
    const { gl, paintUniform } = this;
    gl.uniform4f(
      paintUniform('uRect'),
      layer.shown.x,
      layer.shown.y,
      layer.shown.width,
      layer.shown.height,
    );
    gl.uniform3f(paintUniform('uColor'), ...layer.shownColor());
    gl.uniform1f(paintUniform('uOpacity'), layer.opacity);
    gl.uniform1f(paintUniform('uGloss'), layer.gloss);
  }
}
