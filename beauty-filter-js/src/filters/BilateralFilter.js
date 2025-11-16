/**
 * Bilateral Filter
 * Edge-preserving blur filter
 */

import { BaseFilter } from '../core/BaseFilter.js';
import { bilateralFragmentSource } from '../shaders/bilateral.frag.js';

export class BilateralFilter extends BaseFilter {
  constructor(gl) {
    super(gl, bilateralFragmentSource);

    // Filter parameters
    this.intensity = 0.8;
    this.spatialSigma = 4.0;
    this.rangeSigma = 0.1;
  }

  getUniformLocations() {
    this.uniforms.intensity = this.gl.getUniformLocation(this.program, 'u_intensity');
    this.uniforms.spatialSigma = this.gl.getUniformLocation(this.program, 'u_spatialSigma');
    this.uniforms.rangeSigma = this.gl.getUniformLocation(this.program, 'u_rangeSigma');
  }

  setUniforms() {
    this.gl.uniform1f(this.uniforms.intensity, this.intensity);
    this.gl.uniform1f(this.uniforms.spatialSigma, this.spatialSigma);
    this.gl.uniform1f(this.uniforms.rangeSigma, this.rangeSigma);
  }

  setIntensity(value) {
    this.intensity = Math.max(0, Math.min(1, value));
  }

  setSpatialSigma(value) {
    this.spatialSigma = Math.max(1, value);
  }

  setRangeSigma(value) {
    this.rangeSigma = Math.max(0.01, value);
  }
}
