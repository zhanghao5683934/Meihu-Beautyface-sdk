/**
 * Face Detector
 * Integrates with TensorFlow.js Face Landmarks Detection
 */

import * as faceLandmarksDetection from '@tensorflow-models/face-landmarks-detection';
import '@tensorflow/tfjs-backend-webgl';

export class FaceDetector {
  constructor() {
    this.detector = null;
    this.isInitialized = false;
  }

  async init() {
    try {
      // Set backend to WebGL for GPU acceleration
      await tf.setBackend('webgl');
      await tf.ready();

      // Create MediaPipe FaceMesh detector
      this.detector = await faceLandmarksDetection.createDetector(
        faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh,
        {
          runtime: 'tfjs',
          refineLandmarks: true,
          maxFaces: 1
        }
      );

      this.isInitialized = true;
      console.log('Face detector initialized');
    } catch (error) {
      console.error('Failed to initialize face detector:', error);
      throw error;
    }
  }

  async detectFaces(video) {
    if (!this.isInitialized || !this.detector) {
      return [];
    }

    try {
      const faces = await this.detector.estimateFaces(video, {
        flipHorizontal: false,
        staticImageMode: false
      });

      return faces;
    } catch (error) {
      console.error('Face detection error:', error);
      return [];
    }
  }

  async destroy() {
    if (this.detector) {
      this.detector.dispose();
      this.detector = null;
    }
    this.isInitialized = false;
  }
}
