/**
 * Bilateral Filter Fragment Shader
 * Edge-preserving blur filter - preserves edges while smoothing
 */

export const bilateralFragmentSource = `
  precision highp float;

  uniform sampler2D u_image;
  uniform vec2 u_resolution;
  uniform float u_intensity;
  uniform float u_spatialSigma;
  uniform float u_rangeSigma;

  varying vec2 v_texCoord;

  void main() {
    vec2 texelSize = 1.0 / u_resolution;
    vec4 centerColor = texture2D(u_image, v_texCoord);
    vec4 sum = vec4(0.0);
    float weightSum = 0.0;

    // Bilateral filter kernel (9x9)
    int radius = 4;

    for (int x = -4; x <= 4; x++) {
      for (int y = -4; y <= 4; y++) {
        vec2 offset = vec2(float(x), float(y)) * texelSize;
        vec4 sampleColor = texture2D(u_image, v_texCoord + offset);

        // Spatial weight (Gaussian based on distance)
        float spatialDist = float(x * x + y * y);
        float spatialWeight = exp(-spatialDist / (2.0 * u_spatialSigma * u_spatialSigma));

        // Range weight (Gaussian based on color similarity)
        vec3 colorDiff = centerColor.rgb - sampleColor.rgb;
        float rangeDist = dot(colorDiff, colorDiff);
        float rangeWeight = exp(-rangeDist / (2.0 * u_rangeSigma * u_rangeSigma));

        // Combined weight
        float weight = spatialWeight * rangeWeight;

        sum += sampleColor * weight;
        weightSum += weight;
      }
    }

    vec4 blurred = sum / weightSum;

    // Mix with original based on intensity
    gl_FragColor = mix(centerColor, blurred, u_intensity);
  }
`;
