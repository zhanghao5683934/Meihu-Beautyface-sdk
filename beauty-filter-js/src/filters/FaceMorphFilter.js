/**
 * Face Morphing Filter
 * Applies face thinning, eye enlargement, and nose narrowing
 * Based on facial landmark points
 */

import { BaseFilter } from '../core/BaseFilter.js';
import { faceMorphFragmentSource } from '../shaders/faceMorph.frag.js';

export class FaceMorphFilter extends BaseFilter {
  constructor(gl) {
    super(gl, faceMorphFragmentSource);

    // Facial landmark points (normalized coordinates 0-1)
    this.landmarks = {
      leftEye: { x: -1, y: -1 },
      rightEye: { x: -1, y: -1 },
      noseTip: { x: -1, y: -1 },
      leftCheek: { x: -1, y: -1 },
      rightCheek: { x: -1, y: -1 },
      chin: { x: -1, y: -1 }
    };

    // Effect parameters (0-1 range)
    this.thinFaceAmount = 0.0;
    this.bigEyesAmount = 0.0;
    this.noseNarrowAmount = 0.0;
  }

  getUniformLocations() {
    this.uniforms.leftEye = this.gl.getUniformLocation(this.program, 'u_leftEye');
    this.uniforms.rightEye = this.gl.getUniformLocation(this.program, 'u_rightEye');
    this.uniforms.noseTip = this.gl.getUniformLocation(this.program, 'u_noseTip');
    this.uniforms.leftCheek = this.gl.getUniformLocation(this.program, 'u_leftCheek');
    this.uniforms.rightCheek = this.gl.getUniformLocation(this.program, 'u_rightCheek');
    this.uniforms.chin = this.gl.getUniformLocation(this.program, 'u_chin');
    this.uniforms.thinFace = this.gl.getUniformLocation(this.program, 'u_thinFace');
    this.uniforms.bigEyes = this.gl.getUniformLocation(this.program, 'u_bigEyes');
    this.uniforms.noseNarrow = this.gl.getUniformLocation(this.program, 'u_noseNarrow');
  }

  setUniforms() {
    this.gl.uniform2f(this.uniforms.leftEye, this.landmarks.leftEye.x, this.landmarks.leftEye.y);
    this.gl.uniform2f(this.uniforms.rightEye, this.landmarks.rightEye.x, this.landmarks.rightEye.y);
    this.gl.uniform2f(this.uniforms.noseTip, this.landmarks.noseTip.x, this.landmarks.noseTip.y);
    this.gl.uniform2f(this.uniforms.leftCheek, this.landmarks.leftCheek.x, this.landmarks.leftCheek.y);
    this.gl.uniform2f(this.uniforms.rightCheek, this.landmarks.rightCheek.x, this.landmarks.rightCheek.y);
    this.gl.uniform2f(this.uniforms.chin, this.landmarks.chin.x, this.landmarks.chin.y);
    this.gl.uniform1f(this.uniforms.thinFace, this.thinFaceAmount);
    this.gl.uniform1f(this.uniforms.bigEyes, this.bigEyesAmount);
    this.gl.uniform1f(this.uniforms.noseNarrow, this.noseNarrowAmount);
  }

  /**
   * Update facial landmarks from MediaPipe/TensorFlow.js face mesh
   * @param {Array} keypoints - Array of facial landmark points
   */
  updateLandmarks(keypoints, videoWidth, videoHeight) {
    if (!keypoints || keypoints.length === 0) {
      // Reset landmarks if no face detected
      this.landmarks = {
        leftEye: { x: -1, y: -1 },
        rightEye: { x: -1, y: -1 },
        noseTip: { x: -1, y: -1 },
        leftCheek: { x: -1, y: -1 },
        rightCheek: { x: -1, y: -1 },
        chin: { x: -1, y: -1 }
      };
      return;
    }

    // MediaPipe Face Mesh landmark indices (468 points total)
    // Left eye: point 468 (left iris center) or approximate with 33
    // Right eye: point 473 (right iris center) or approximate with 263
    // Nose tip: point 1
    // Left cheek: point 234
    // Right cheek: point 454
    // Chin: point 152

    const normalize = (point) => ({
      x: point.x / videoWidth,
      y: point.y / videoHeight
    });

    // Extract key landmarks
    if (keypoints[33]) this.landmarks.leftEye = normalize(keypoints[33]);
    if (keypoints[263]) this.landmarks.rightEye = normalize(keypoints[263]);
    if (keypoints[1]) this.landmarks.noseTip = normalize(keypoints[1]);
    if (keypoints[234]) this.landmarks.leftCheek = normalize(keypoints[234]);
    if (keypoints[454]) this.landmarks.rightCheek = normalize(keypoints[454]);
    if (keypoints[152]) this.landmarks.chin = normalize(keypoints[152]);
  }

  setThinFace(value) {
    this.thinFaceAmount = Math.max(0, Math.min(1, value));
  }

  setBigEyes(value) {
    this.bigEyesAmount = Math.max(0, Math.min(1, value));
  }

  setNoseNarrow(value) {
    this.noseNarrowAmount = Math.max(0, Math.min(1, value));
  }
}
