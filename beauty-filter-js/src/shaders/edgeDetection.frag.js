/**
 * Sobel Edge Detection Fragment Shader
 * Detects edges for preserving facial features during smoothing
 */

export const edgeDetectionFragmentSource = `
  precision highp float;

  uniform sampler2D u_image;
  uniform vec2 u_resolution;

  varying vec2 v_texCoord;

  void main() {
    vec2 texelSize = 1.0 / u_resolution;

    // Sobel kernels
    mat3 sobelX = mat3(
      -1.0, 0.0, 1.0,
      -2.0, 0.0, 2.0,
      -1.0, 0.0, 1.0
    );

    mat3 sobelY = mat3(
      -1.0, -2.0, -1.0,
       0.0,  0.0,  0.0,
       1.0,  2.0,  1.0
    );

    float gx = 0.0;
    float gy = 0.0;

    // Sample 3x3 neighborhood
    for (int i = 0; i < 3; i++) {
      for (int j = 0; j < 3; j++) {
        vec2 offset = vec2(float(i - 1), float(j - 1)) * texelSize;
        float sample = texture2D(u_image, v_texCoord + offset).r;

        gx += sample * sobelX[i][j];
        gy += sample * sobelY[i][j];
      }
    }

    float edge = sqrt(gx * gx + gy * gy);

    gl_FragColor = vec4(edge, edge, edge, 1.0);
  }
`;
