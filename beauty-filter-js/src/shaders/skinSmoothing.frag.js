/**
 * Skin Smoothing Fragment Shader
 * Combines bilateral blur with skin detection
 * Only smooths skin regions, preserves edges and non-skin areas
 */

export const skinSmoothingFragmentSource = `
  precision highp float;

  uniform sampler2D u_original;
  uniform sampler2D u_blurred;
  uniform sampler2D u_edges;
  uniform float u_smoothness;
  uniform float u_brightness;

  varying vec2 v_texCoord;

  // Skin detection based on RGB color space
  bool isSkin(vec3 rgb) {
    float r = rgb.r;
    float g = rgb.g;
    float b = rgb.b;

    // Skin detection thresholds (ported from iOS version)
    return r > 0.3725 &&
           g > 0.1568 &&
           b > 0.0784 &&
           r > b &&
           (max(max(r, g), b) - min(min(r, g), b)) > 0.0588;
  }

  // Logarithmic tone curve for brightening
  vec3 brighten(vec3 color, float amount) {
    return color + log(color * amount + 1.0) * 0.2;
  }

  void main() {
    vec4 original = texture2D(u_original, v_texCoord);
    vec4 blurred = texture2D(u_blurred, v_texCoord);
    vec4 edge = texture2D(u_edges, v_texCoord);

    // Check if this pixel is skin and not an edge
    bool isSkinPixel = isSkin(original.rgb);
    bool isEdge = edge.r > 0.2;

    vec3 result;

    if (isSkinPixel && !isEdge) {
      // Smooth skin areas
      result = mix(original.rgb, blurred.rgb, u_smoothness);

      // Apply brightening to skin
      if (u_brightness > 0.0) {
        result = brighten(result, u_brightness);
      }
    } else {
      // Preserve non-skin areas and edges
      result = original.rgb;
    }

    gl_FragColor = vec4(result, original.a);
  }
`;
