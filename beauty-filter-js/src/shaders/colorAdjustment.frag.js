/**
 * Color Adjustment Fragment Shader
 * HSB (Hue, Saturation, Brightness) adjustments
 */

export const colorAdjustmentFragmentSource = `
  precision highp float;

  uniform sampler2D u_image;
  uniform float u_brightness;
  uniform float u_saturation;
  uniform float u_contrast;

  varying vec2 v_texCoord;

  // RGB to HSV conversion
  vec3 rgb2hsv(vec3 c) {
    vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
    vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
    vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));

    float d = q.x - min(q.w, q.y);
    float e = 1.0e-10;
    return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
  }

  // HSV to RGB conversion
  vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }

  void main() {
    vec4 color = texture2D(u_image, v_texCoord);

    // Convert to HSV
    vec3 hsv = rgb2hsv(color.rgb);

    // Adjust saturation
    hsv.y = clamp(hsv.y * (1.0 + u_saturation), 0.0, 1.0);

    // Adjust brightness
    hsv.z = clamp(hsv.z + u_brightness, 0.0, 1.0);

    // Convert back to RGB
    vec3 rgb = hsv2rgb(hsv);

    // Apply contrast
    if (u_contrast != 0.0) {
      rgb = ((rgb - 0.5) * (1.0 + u_contrast)) + 0.5;
      rgb = clamp(rgb, 0.0, 1.0);
    }

    gl_FragColor = vec4(rgb, color.a);
  }
`;
