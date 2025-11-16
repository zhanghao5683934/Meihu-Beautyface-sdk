/**
 * Skin Smoothing Filter
 * Combines bilateral blur, edge detection, and skin detection
 * This is a composite filter (like BBGPUImageBeautifyFilter from iOS)
 */

import { BaseFilter } from '../core/BaseFilter.js';
import { skinSmoothingFragmentSource } from '../shaders/skinSmoothing.frag.js';
import { BilateralFilter } from './BilateralFilter.js';
import { EdgeDetectionFilter } from './EdgeDetectionFilter.js';

export class SkinSmoothingFilter extends BaseFilter {
  constructor(gl) {
    super(gl, skinSmoothingFragmentSource);

    // Create sub-filters
    this.bilateralFilter = new BilateralFilter(gl);
    this.edgeFilter = new EdgeDetectionFilter(gl);

    // Parameters
    this.smoothness = 0.5;
    this.brightness = 0.0;
  }

  getUniformLocations() {
    this.uniforms.original = this.gl.getUniformLocation(this.program, 'u_original');
    this.uniforms.blurred = this.gl.getUniformLocation(this.program, 'u_blurred');
    this.uniforms.edges = this.gl.getUniformLocation(this.program, 'u_edges');
    this.uniforms.smoothness = this.gl.getUniformLocation(this.program, 'u_smoothness');
    this.uniforms.brightness = this.gl.getUniformLocation(this.program, 'u_brightness');
  }

  process(inputTexture, width, height) {
    this.resize(width, height);

    // Step 1: Generate blurred version
    const blurredTexture = this.bilateralFilter.process(inputTexture, width, height);

    // Step 2: Detect edges
    const edgeTexture = this.edgeFilter.process(inputTexture, width, height);

    // Step 3: Combine with skin detection
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebuffer);
    this.gl.viewport(0, 0, width, height);
    this.gl.useProgram(this.program);

    // Bind original texture
    this.gl.activeTexture(this.gl.TEXTURE0);
    this.gl.bindTexture(this.gl.TEXTURE_2D, inputTexture);
    this.gl.uniform1i(this.uniforms.original, 0);

    // Bind blurred texture
    this.gl.activeTexture(this.gl.TEXTURE1);
    this.gl.bindTexture(this.gl.TEXTURE_2D, blurredTexture);
    this.gl.uniform1i(this.uniforms.blurred, 1);

    // Bind edge texture
    this.gl.activeTexture(this.gl.TEXTURE2);
    this.gl.bindTexture(this.gl.TEXTURE_2D, edgeTexture);
    this.gl.uniform1i(this.uniforms.edges, 2);

    // Set custom uniforms
    this.setUniforms();

    // Draw
    this.drawQuad();

    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);

    return this.outputTexture;
  }

  setUniforms() {
    this.gl.uniform1f(this.uniforms.smoothness, this.smoothness);
    this.gl.uniform1f(this.uniforms.brightness, this.brightness);
  }

  setSmoothness(value) {
    this.smoothness = Math.max(0, Math.min(1, value));
  }

  setBrightness(value) {
    this.brightness = Math.max(0, Math.min(1, value));
  }

  destroy() {
    super.destroy();
    this.bilateralFilter.destroy();
    this.edgeFilter.destroy();
  }
}
