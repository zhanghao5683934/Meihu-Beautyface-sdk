/**
 * WebGL Context Manager
 * Manages WebGL context, canvas, and rendering state
 */

export class WebGLContext {
  constructor(canvas = null) {
    this.canvas = canvas || document.createElement('canvas');
    this.gl = null;
    this.width = 0;
    this.height = 0;
    this.init();
  }

  init() {
    // Try to get WebGL2 context, fallback to WebGL1
    this.gl = this.canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance'
    });

    if (!this.gl) {
      this.gl = this.canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance'
      });
    }

    if (!this.gl) {
      throw new Error('WebGL not supported');
    }

    // Check for required extensions
    this.checkExtensions();

    // Disable depth testing (we're doing 2D processing)
    this.gl.disable(this.gl.DEPTH_TEST);
    this.gl.disable(this.gl.BLEND);
  }

  checkExtensions() {
    // Check for floating point texture support (useful for some filters)
    const ext = this.gl.getExtension('OES_texture_float');
    if (!ext) {
      console.warn('OES_texture_float not supported, some filters may have reduced quality');
    }
  }

  resize(width, height) {
    if (this.width !== width || this.height !== height) {
      this.width = width;
      this.height = height;
      this.canvas.width = width;
      this.canvas.height = height;
      this.gl.viewport(0, 0, width, height);
    }
  }

  clear() {
    this.gl.clearColor(0, 0, 0, 1);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT);
  }

  getCanvas() {
    return this.canvas;
  }

  getGL() {
    return this.gl;
  }
}
