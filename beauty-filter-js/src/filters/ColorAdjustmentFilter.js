/**
 * Color Adjustment Filter
 * Adjusts brightness, saturation, and contrast
 */

import { BaseFilter } from '../core/BaseFilter.js';
import { colorAdjustmentFragmentSource } from '../shaders/colorAdjustment.frag.js';

export class ColorAdjustmentFilter extends BaseFilter {
  constructor(gl) {
    super(gl, colorAdjustmentFragmentSource);

    // Parameters
    this.brightness = 0.0;
    this.saturation = 0.0;
    this.contrast = 0.0;
  }

  getUniformLocations() {
    this.uniforms.brightness = this.gl.getUniformLocation(this.program, 'u_brightness');
    this.uniforms.saturation = this.gl.getUniformLocation(this.program, 'u_saturation');
    this.uniforms.contrast = this.gl.getUniformLocation(this.program, 'u_contrast');
  }

  setUniforms() {
    this.gl.uniform1f(this.uniforms.brightness, this.brightness);
    this.gl.uniform1f(this.uniforms.saturation, this.saturation);
    this.gl.uniform1f(this.uniforms.contrast, this.contrast);
  }

  setBrightness(value) {
    this.brightness = Math.max(-1, Math.min(1, value));
  }

  setSaturation(value) {
    this.saturation = Math.max(-1, Math.min(1, value));
  }

  setContrast(value) {
    this.contrast = Math.max(-1, Math.min(1, value));
  }
}
