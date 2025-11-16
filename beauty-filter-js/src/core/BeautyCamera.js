/**
 * Beauty Camera Engine
 * Main class that integrates camera, face detection, and filters
 */

import { WebGLContext } from './WebGLContext.js';
import { FilterPipeline } from './FilterPipeline.js';
import { WebGLUtils } from '../utils/WebGLUtils.js';
import { FaceDetector } from '../detection/FaceDetector.js';
import { SkinSmoothingFilter } from '../filters/SkinSmoothingFilter.js';
import { ColorAdjustmentFilter } from '../filters/ColorAdjustmentFilter.js';
import { FaceMorphFilter } from '../filters/FaceMorphFilter.js';

export class BeautyCamera {
  constructor(options = {}) {
    this.video = null;
    this.stream = null;
    this.glContext = null;
    this.filterPipeline = null;
    this.faceDetector = null;

    // Filters
    this.skinSmoothingFilter = null;
    this.colorAdjustmentFilter = null;
    this.faceMorphFilter = null;

    // Textures
    this.videoTexture = null;

    // State
    this.isRunning = false;
    this.animationFrameId = null;

    // Options
    this.options = {
      width: options.width || 1280,
      height: options.height || 720,
      facingMode: options.facingMode || 'user',
      enableFaceDetection: options.enableFaceDetection !== false,
      fps: options.fps || 30
    };

    // Callbacks
    this.onFrame = options.onFrame || null;
    this.onFaceDetected = options.onFaceDetected || null;
  }

  async init() {
    try {
      // Create WebGL context
      this.glContext = new WebGLContext();
      const gl = this.glContext.getGL();

      // Initialize face detector
      if (this.options.enableFaceDetection) {
        this.faceDetector = new FaceDetector();
        await this.faceDetector.init();
      }

      // Create filter pipeline
      this.filterPipeline = new FilterPipeline(gl);

      // Create filters
      this.skinSmoothingFilter = new SkinSmoothingFilter(gl);
      this.colorAdjustmentFilter = new ColorAdjustmentFilter(gl);
      this.faceMorphFilter = new FaceMorphFilter(gl);

      // Add filters to pipeline
      this.filterPipeline.addFilter(this.skinSmoothingFilter);
      this.filterPipeline.addFilter(this.faceMorphFilter);
      this.filterPipeline.addFilter(this.colorAdjustmentFilter);

      // Create video element
      this.video = document.createElement('video');
      this.video.setAttribute('playsinline', '');
      this.video.muted = true;

      // Create video texture
      this.videoTexture = WebGLUtils.createTexture(gl);

      console.log('Beauty camera initialized');
      return true;
    } catch (error) {
      console.error('Failed to initialize beauty camera:', error);
      throw error;
    }
  }

  async startCamera() {
    try {
      // Get user media
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: this.options.width },
          height: { ideal: this.options.height },
          facingMode: this.options.facingMode
        },
        audio: false
      });

      this.video.srcObject = this.stream;
      await this.video.play();

      // Wait for video metadata to load
      await new Promise((resolve) => {
        this.video.onloadedmetadata = resolve;
      });

      // Resize canvas to match video
      const videoWidth = this.video.videoWidth;
      const videoHeight = this.video.videoHeight;
      this.glContext.resize(videoWidth, videoHeight);

      console.log(`Camera started: ${videoWidth}x${videoHeight}`);
      return true;
    } catch (error) {
      console.error('Failed to start camera:', error);
      throw error;
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.renderLoop();
  }

  stop() {
    this.isRunning = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  async renderLoop() {
    if (!this.isRunning) return;

    const gl = this.glContext.getGL();
    const width = this.video.videoWidth;
    const height = this.video.videoHeight;

    // Update video texture
    WebGLUtils.updateTexture(gl, this.videoTexture, this.video);

    // Detect faces
    if (this.faceDetector && this.faceMorphFilter) {
      const faces = await this.faceDetector.detectFaces(this.video);

      if (faces.length > 0) {
        const face = faces[0];
        this.faceMorphFilter.updateLandmarks(face.keypoints, width, height);

        if (this.onFaceDetected) {
          this.onFaceDetected(face);
        }
      } else {
        // No face detected, reset landmarks
        this.faceMorphFilter.updateLandmarks(null, width, height);
      }
    }

    // Process through filter pipeline
    const outputTexture = this.filterPipeline.process(this.videoTexture, width, height);

    // Render to canvas
    this.renderToCanvas(outputTexture, width, height);

    // Callback
    if (this.onFrame) {
      this.onFrame(this.glContext.getCanvas());
    }

    // Continue loop
    this.animationFrameId = requestAnimationFrame(() => this.renderLoop());
  }

  renderToCanvas(texture, width, height) {
    const gl = this.glContext.getGL();

    // Bind default framebuffer (canvas)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);

    // Simple passthrough render
    // You could use a passthrough filter here, but for simplicity:
    // We'll just render the final texture directly
    // (This assumes you have a simple shader to display the texture)

    // For now, we'll use the last filter's output which is already rendered
    // The canvas will show the last framebuffer content
  }

  getCanvas() {
    return this.glContext.getCanvas();
  }

  // Filter control methods
  setSkinSmoothing(value) {
    if (this.skinSmoothingFilter) {
      this.skinSmoothingFilter.setSmoothness(value);
    }
  }

  setBrightness(value) {
    if (this.colorAdjustmentFilter) {
      this.colorAdjustmentFilter.setBrightness(value);
    }
    if (this.skinSmoothingFilter) {
      this.skinSmoothingFilter.setBrightness(value);
    }
  }

  setSaturation(value) {
    if (this.colorAdjustmentFilter) {
      this.colorAdjustmentFilter.setSaturation(value);
    }
  }

  setContrast(value) {
    if (this.colorAdjustmentFilter) {
      this.colorAdjustmentFilter.setContrast(value);
    }
  }

  setThinFace(value) {
    if (this.faceMorphFilter) {
      this.faceMorphFilter.setThinFace(value);
    }
  }

  setBigEyes(value) {
    if (this.faceMorphFilter) {
      this.faceMorphFilter.setBigEyes(value);
    }
  }

  setNoseNarrow(value) {
    if (this.faceMorphFilter) {
      this.faceMorphFilter.setNoseNarrow(value);
    }
  }

  async destroy() {
    this.stop();

    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
    }

    if (this.filterPipeline) {
      this.filterPipeline.destroy();
    }

    if (this.faceDetector) {
      await this.faceDetector.destroy();
    }

    if (this.videoTexture) {
      this.glContext.getGL().deleteTexture(this.videoTexture);
    }
  }
}
