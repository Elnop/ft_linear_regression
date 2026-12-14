import { coverRectangle } from '@/features/graffiti/features/canvas/lib/coverRectangle.ts';
import {
  PAINT_FRAGMENT_SHADER,
  QUAD_VERTEX_SHADER,
} from '@/features/graffiti/features/canvas/configs/ShadersConfig.ts';
import type {
  CellRectangle,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Renderer } from '@/features/graffiti/features/canvas/types/RendererTypes.ts';

function compile(
  gl: WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string,
): WebGLProgram {
  const program = gl.createProgram();
  const shaders: WebGLShader[] = [];
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type)!;
    shaders.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? 'shader error');
    }
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'aPos');
  gl.linkProgram(program);
  for (const shader of shaders) {
    gl.detachShader(program, shader);
    gl.deleteShader(shader);
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'link error');
  }
  return program;
}

function uniforms(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const cache = new Map<string, WebGLUniformLocation | null>();
  return (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
    return cache.get(name) ?? null;
  };
}

type GpuLayer = { film: WebGLTexture; pool: WebGLTexture; mist: WebGLTexture };

function webGl2Context(canvas: HTMLCanvasElement): WebGL2RenderingContext {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!gl) throw new Error('WebGL2 unavailable');
  return gl;
}

export function createGlRenderer(canvas: HTMLCanvasElement): Renderer {
  const gl = webGl2Context(canvas);
  const paintProgram = compile(gl, QUAD_VERTEX_SHADER, PAINT_FRAGMENT_SHADER);
  const paintUniform = uniforms(gl, paintProgram);

  const vertexArray = gl.createVertexArray();
  gl.bindVertexArray(vertexArray);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  let wallTexture: WebGLTexture | null = null;
  let wallSize = { width: 1, height: 1 };
  let view = { width: 1, height: 1 };
  const gpu = new Map<number, GpuLayer>();

  function makeTexture(internalFormat: number, width: number, height: number) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, internalFormat, width, height);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  function upload(
    texture: WebGLTexture,
    stride: number,
    rectangle: CellRectangle,
    type: number,
    data: ArrayBufferView,
  ) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, stride);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, rectangle.x0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, rectangle.y0);
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      rectangle.x0,
      rectangle.y0,
      rectangle.x1 - rectangle.x0 + 1,
      rectangle.y1 - rectangle.y0 + 1,
      gl.RED,
      type,
      data,
    );
  }

  function free(textures: GpuLayer) {
    gl.deleteTexture(textures.film);
    gl.deleteTexture(textures.pool);
    gl.deleteTexture(textures.mist);
  }

  function sync(layer: Layer) {
    let textures = gpu.get(layer.id);
    if (!textures) {
      textures = {
        film: makeTexture(gl.R16F, layer.filmWidth, layer.filmHeight),
        pool: makeTexture(gl.R16F, layer.filmWidth, layer.filmHeight),
        mist: makeTexture(gl.R8, layer.mistWidth, layer.mistHeight),
      };
      gpu.set(layer.id, textures);
    }
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    if (!layer.filmDirty.empty) {
      const dirty = layer.filmDirty;
      const clamped = {
        x0: Math.max(0, dirty.x0),
        y0: Math.max(0, dirty.y0),
        x1: Math.min(layer.filmWidth - 1, dirty.x1),
        y1: Math.min(layer.filmHeight - 1, dirty.y1),
      };
      upload(textures.film, layer.filmWidth, clamped, gl.FLOAT, layer.film);
      upload(textures.pool, layer.filmWidth, clamped, gl.FLOAT, layer.pooled);
      dirty.reset();
    }
    if (!layer.mistDirty.empty) {
      upload(textures.mist, layer.mistWidth, layer.mistDirty, gl.UNSIGNED_BYTE, layer.mist);
      layer.mistDirty.reset();
    }
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
    return textures;
  }

  function coverArea() {
    const rectangle = coverRectangle(wallSize.width, wallSize.height, view.width, view.height);
    return [
      rectangle.x / view.width,
      rectangle.y / view.height,
      rectangle.width / view.width,
      rectangle.height / view.height,
    ] as const;
  }

  return {
    resize(cssWidth: number, cssHeight: number) {
      view = { width: cssWidth, height: cssHeight };
    },
    setWall(image: HTMLImageElement) {
      if (wallTexture) gl.deleteTexture(wallTexture);
      wallTexture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, wallTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      wallSize = { width: image.naturalWidth, height: image.naturalHeight };
    },
    render(layers: Layer[]) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindVertexArray(vertexArray);
      if (!wallTexture) return;
      const cover = coverArea();

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(paintProgram);
      gl.uniform2f(paintUniform('uView'), view.width, view.height);
      gl.uniform4f(paintUniform('uCover'), ...cover);
      gl.uniform1i(paintUniform('uWall'), 0);
      gl.uniform1i(paintUniform('uFilm'), 1);
      gl.uniform1i(paintUniform('uMist'), 2);
      gl.uniform1i(paintUniform('uPool'), 3);
      for (const layer of layers) {
        const textures = sync(layer);
        if (layer.opacity <= 0) continue;
        for (const [unit, texture] of [
          wallTexture,
          textures.film,
          textures.mist,
          textures.pool,
        ].entries()) {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, texture);
        }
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
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    },
    release(layer: Layer) {
      const textures = gpu.get(layer.id);
      if (!textures) return;
      free(textures);
      gpu.delete(layer.id);
    },
    destroy() {
      for (const textures of gpu.values()) free(textures);
      gpu.clear();
      if (wallTexture) gl.deleteTexture(wallTexture);
      gl.deleteProgram(paintProgram);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vertexArray);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
