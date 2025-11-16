/**
 * Base Filter Class
 * All filters extend from this base class
 */

import { WebGLUtils } from '../utils/WebGLUtils.js';
import { vertexShaderSource } from '../shaders/common.js';

export class BaseFilter {
  constructor(gl, fragmentSource) {
    this.gl = gl;
    this.program = null;
    this.fragmentSource = fragmentSource;
    this.uniforms = {};
    this.attributes = {};
    this.quadBuffer = null;
    this.framebuffer = null;
    this.outputTexture = null;
    this.width = 0;
    this.height = 0;

    this.init();
  }

  init() {
    // Create shader program
    this.program = WebGLUtils.createProgram(
      this.gl,
      vertexShaderSource,
      this.fragmentSource
    );

    if (!this.program) {
      throw new Error('Failed to create shader program');
    }

    // Get attribute locations
    this.attributes.position = this.gl.getAttribLocation(this.program, 'a_position');
    this.attributes.texCoord = this.gl.getAttribLocation(this.program, 'a_texCoord');

    // Create quad buffer
    this.quadBuffer = WebGLUtils.createQuadBuffer(this.gl);

    // Get common uniform locations
    this.uniforms.image = this.gl.getUniformLocation(this.program, 'u_image');
    this.uniforms.resolution = this.gl.getUniformLocation(this.program, 'u_resolution');

    // Subclasses can override this to get additional uniform locations
    this.getUniformLocations();
  }

  getUniformLocations() {
    // Override in subclasses
  }

  resize(width, height) {
    if (this.width !== width || this.height !== height) {
      this.width = width;
      this.height = height;

      // Recreate framebuffer
      if (this.framebuffer) {
        this.gl.deleteFramebuffer(this.framebuffer);
        this.gl.deleteTexture(this.outputTexture);
      }

      const fbo = WebGLUtils.createFramebuffer(this.gl, width, height);
      this.framebuffer = fbo.framebuffer;
      this.outputTexture = fbo.texture;
    }
  }

  process(inputTexture, width, height) {
    this.resize(width, height);

    // Bind framebuffer for off-screen rendering
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebuffer);
    this.gl.viewport(0, 0, width, height);

    // Use program
    this.gl.useProgram(this.program);

    // Bind input texture
    this.gl.activeTexture(this.gl.TEXTURE0);
    this.gl.bindTexture(this.gl.TEXTURE_2D, inputTexture);
    this.gl.uniform1i(this.uniforms.image, 0);

    // Set resolution uniform
    if (this.uniforms.resolution) {
      this.gl.uniform2f(this.uniforms.resolution, width, height);
    }

    // Set custom uniforms
    this.setUniforms();

    // Draw quad
    this.drawQuad();

    // Unbind framebuffer
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);

    return this.outputTexture;
  }

  setUniforms() {
    // Override in subclasses
  }

  drawQuad() {
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.quadBuffer);

    // Position attribute
    this.gl.enableVertexAttribArray(this.attributes.position);
    this.gl.vertexAttribPointer(
      this.attributes.position,
      2,
      this.gl.FLOAT,
      false,
      16,
      0
    );

    // Texture coordinate attribute
    this.gl.enableVertexAttribArray(this.attributes.texCoord);
    this.gl.vertexAttribPointer(
      this.attributes.texCoord,
      2,
      this.gl.FLOAT,
      false,
      16,
      8
    );

    this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4);
  }

  destroy() {
    if (this.program) {
      this.gl.deleteProgram(this.program);
    }
    if (this.quadBuffer) {
      this.gl.deleteBuffer(this.quadBuffer);
    }
    if (this.framebuffer) {
      this.gl.deleteFramebuffer(this.framebuffer);
    }
    if (this.outputTexture) {
      this.gl.deleteTexture(this.outputTexture);
    }
  }
}
