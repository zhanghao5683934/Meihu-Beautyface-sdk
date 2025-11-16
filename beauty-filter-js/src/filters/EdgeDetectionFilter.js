/**
 * Edge Detection Filter
 * Uses Sobel operator to detect edges
 */

import { BaseFilter } from '../core/BaseFilter.js';
import { edgeDetectionFragmentSource } from '../shaders/edgeDetection.frag.js';

export class EdgeDetectionFilter extends BaseFilter {
  constructor(gl) {
    super(gl, edgeDetectionFragmentSource);
  }

  // No additional parameters needed for basic edge detection
}
