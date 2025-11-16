/**
 * Face Morphing Fragment Shader
 * Implements face thinning, eye enlargement, and nose narrowing
 * Based on facial landmark points
 */

export const faceMorphFragmentSource = `
  precision highp float;

  uniform sampler2D u_image;
  uniform vec2 u_resolution;

  // Face landmark points (normalized 0-1)
  uniform vec2 u_leftEye;
  uniform vec2 u_rightEye;
  uniform vec2 u_noseTip;
  uniform vec2 u_leftCheek;
  uniform vec2 u_rightCheek;
  uniform vec2 u_chin;

  // Effect intensities
  uniform float u_thinFace;
  uniform float u_bigEyes;
  uniform float u_noseNarrow;

  varying vec2 v_texCoord;

  /**
   * Warp position toward a target point with smooth falloff
   */
  vec2 warpPoint(vec2 coord, vec2 center, vec2 target, float radius, float intensity) {
    vec2 diff = coord - center;
    float dist = length(diff);

    if (dist < radius && dist > 0.001) {
      // Smooth falloff using power function
      float weight = pow(1.0 - dist / radius, 2.0);
      vec2 direction = normalize(target - center);
      coord += direction * intensity * weight * radius;
    }

    return coord;
  }

  /**
   * Radial distortion for eye enlargement
   */
  vec2 enlargeEye(vec2 coord, vec2 eyeCenter, float radius, float intensity) {
    vec2 diff = coord - eyeCenter;
    float dist = length(diff);

    if (dist < radius && dist > 0.001) {
      // Use power function for smooth enlargement
      float weight = pow(1.0 - dist / radius, 2.0);
      float scaleFactor = 1.0 + intensity * weight;
      coord = eyeCenter + diff * scaleFactor;
    }

    return coord;
  }

  /**
   * Face thinning - warp contour points inward
   */
  vec2 thinFaceWarp(vec2 coord, float intensity) {
    if (intensity <= 0.0) return coord;

    float radius = 0.3;

    // Warp left cheek toward center
    if (length(coord - u_leftCheek) < radius) {
      vec2 target = u_leftCheek + vec2(0.05, 0.0);
      coord = warpPoint(coord, u_leftCheek, target, radius, intensity * 0.15);
    }

    // Warp right cheek toward center
    if (length(coord - u_rightCheek) < radius) {
      vec2 target = u_rightCheek - vec2(0.05, 0.0);
      coord = warpPoint(coord, u_rightCheek, target, radius, intensity * 0.15);
    }

    // Warp chin upward slightly
    if (length(coord - u_chin) < radius * 0.8) {
      vec2 target = u_chin - vec2(0.0, 0.03);
      coord = warpPoint(coord, u_chin, target, radius * 0.8, intensity * 0.1);
    }

    return coord;
  }

  /**
   * Nose narrowing - push sides toward center
   */
  vec2 narrowNoseWarp(vec2 coord, float intensity) {
    if (intensity <= 0.0 || u_noseTip.x < 0.0) return coord;

    float radius = 0.08;
    vec2 diff = coord - u_noseTip;
    float dist = length(diff);

    if (dist < radius && abs(diff.x) > 0.01) {
      float weight = pow(1.0 - dist / radius, 2.0);
      // Push horizontal positions toward nose center
      coord.x = mix(coord.x, u_noseTip.x, weight * intensity * 0.3);
    }

    return coord;
  }

  void main() {
    vec2 coord = v_texCoord;

    // Apply face thinning
    if (u_thinFace > 0.0) {
      coord = thinFaceWarp(coord, u_thinFace);
    }

    // Apply eye enlargement
    if (u_bigEyes > 0.0 && u_leftEye.x >= 0.0) {
      coord = enlargeEye(coord, u_leftEye, 0.1, u_bigEyes * 0.3);
      coord = enlargeEye(coord, u_rightEye, 0.1, u_bigEyes * 0.3);
    }

    // Apply nose narrowing
    if (u_noseNarrow > 0.0) {
      coord = narrowNoseWarp(coord, u_noseNarrow);
    }

    // Clamp coordinates to valid range
    coord = clamp(coord, 0.0, 1.0);

    gl_FragColor = texture2D(u_image, coord);
  }
`;
