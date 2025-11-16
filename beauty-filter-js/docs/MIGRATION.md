# Migration Guide: iOS to JavaScript

Guide for developers familiar with the iOS version who want to use the JavaScript port.

## Overview

This JavaScript version maintains the same core concepts and algorithms as the iOS version, but uses web technologies:

| iOS | JavaScript |
|-----|------------|
| Objective-C | JavaScript/ES6 |
| OpenGL ES | WebGL |
| Face++ SDK | TensorFlow.js |
| UIKit | React (optional) |
| AVFoundation | getUserMedia API |

## Architecture Comparison

### iOS Version

```objective-c
MHOpenSourceViewController
├── GPUImageVideoCamera
├── BBGPUImageBeautifyFilter
├── GLImageFaceChangeFilterGroup
├── MGFacepp (Face++)
└── GPUImageView
```

### JavaScript Version

```javascript
BeautyCamera
├── getUserMedia (camera)
├── SkinSmoothingFilter
├── FaceMorphFilter
├── FaceDetector (TensorFlow.js)
└── Canvas (WebGL)
```

## Code Examples

### Camera Setup

**iOS:**
```objective-c
self.videoCamera = [[GPUImageVideoCamera alloc]
    initWithSessionPreset:AVCaptureSessionPreset1280x720
    cameraPosition:AVCaptureDevicePositionFront];

[self.videoCamera addTarget:self.beautifyFilter];
[self.beautifyFilter addTarget:self.preview];

[self.videoCamera startCameraCapture];
```

**JavaScript:**
```javascript
const camera = new BeautyCamera({
  width: 1280,
  height: 720,
  facingMode: 'user'
});

await camera.init();
await camera.startCamera();
camera.start();
```

### Beauty Filter Parameters

**iOS:**
```objective-c
// Skin smoothing (美肤)
self.beautyValue = 0.5;
[self.beautifyFilter setBlurAlpha:self.beautyValue];

// Brightness (美白)
self.whithValue = 0.2;

// Saturation
self.saturationValue = 0.1;
```

**JavaScript:**
```javascript
// Skin smoothing
camera.setSkinSmoothing(0.5);

// Brightness
camera.setBrightness(0.2);

// Saturation
camera.setSaturation(0.1);
```

### Face Morphing

**iOS:**
```objective-c
// Thin face (瘦脸)
self.thinFaceValue = 50; // 0-100
[self.faceChangeFilterGroup setThinFace:self.thinFaceValue];

// Big eyes (大眼)
self.eyeValue = 30; // 0-100
[self.faceChangeFilterGroup setBigEye:self.eyeValue];
```

**JavaScript:**
```javascript
// Thin face (0-1 instead of 0-100)
camera.setThinFace(0.5);

// Big eyes
camera.setBigEyes(0.3);
```

### Face Detection

**iOS:**
```objective-c
// Initialize Face++
self.markManager = [[MGFacepp alloc]
    initWithModel:KMGFACEMODELNAME
    maxFaceCount:1];

// Set detection mode
[self.markManager setTrackingModeOn:YES];

// Detect in callback
- (void)willOutputSampleBuffer:(CMSampleBufferRef)sampleBuffer {
    MGImageDataDetectFaceInput *input = ...;
    NSArray<MGFaceInfo *> *faces = [self.markManager detectWithInput:input];
}
```

**JavaScript:**
```javascript
// Initialize TensorFlow.js
const detector = new FaceDetector();
await detector.init();

// Detect faces
const faces = await detector.detectFaces(video);

// Update filter
if (faces.length > 0) {
  faceMorphFilter.updateLandmarks(
    faces[0].keypoints,
    videoWidth,
    videoHeight
  );
}
```

## Filter Pipeline

### iOS (GPUImage)

```objective-c
// Create filter chain
GPUImageBilateralFilter *bilateral = [[GPUImageBilateralFilter alloc] init];
GPUImageSobelEdgeDetectionFilter *sobel = [[GPUImageSobelEdgeDetectionFilter alloc] init];
GPUImageCombinationFilter *combination = [[GPUImageCombinationFilter alloc] init];

[source addTarget:bilateral];
[bilateral addTarget:combination];
[sobel addTarget:combination];
```

### JavaScript

```javascript
// Create filter pipeline
const pipeline = new FilterPipeline(gl);

const bilateral = new BilateralFilter(gl);
const edge = new EdgeDetectionFilter(gl);
const smoothing = new SkinSmoothingFilter(gl);

pipeline.addFilter(bilateral);
pipeline.addFilter(edge);
pipeline.addFilter(smoothing);

// Process
const output = pipeline.process(inputTexture, width, height);
```

## Shader Translation

Shaders are nearly identical between iOS and JavaScript (both use GLSL).

**iOS:**
```glsl
// In .m file
NSString *const kGPUImageSobelEdgeDetectionFragmentShaderString = SHADER_STRING
(
  precision highp float;
  varying vec2 v_texCoord;
  // ... shader code
);
```

**JavaScript:**
```javascript
// In .frag.js file
export const edgeDetectionFragmentSource = `
  precision highp float;
  varying vec2 v_texCoord;
  // ... same shader code
`;
```

## Key Differences

### 1. Coordinate System

**iOS**: Origin at bottom-left (OpenGL default)
**JavaScript**: Can be flipped - handle in vertex shader or texture upload

### 2. Face Landmarks

**iOS (Face++)**: 106 points
**JavaScript (MediaPipe)**: 468 points (more detailed!)

Landmark mapping:
- **Left eye**: iOS point ≈ 74, JS point ≈ 33
- **Right eye**: iOS point ≈ 77, JS point ≈ 263
- **Nose tip**: iOS point ≈ 48, JS point ≈ 1
- **Chin**: iOS point ≈ 28, JS point ≈ 152

### 3. License Requirements

**iOS**: Requires Face++ commercial license for face detection
**JavaScript**: No license needed - TensorFlow.js is free!

### 4. Parameter Ranges

**iOS**: Often uses 0-100 scale
**JavaScript**: Uses normalized 0-1 scale

```javascript
// Convert iOS to JS
const jsValue = iosValue / 100.0;

// Convert JS to iOS
const iosValue = jsValue * 100;
```

## Performance Considerations

### iOS
- Native code (faster)
- Metal/OpenGL ES (optimized)
- Runs on device CPU/GPU

### JavaScript
- JIT compilation (good performance)
- WebGL (GPU accelerated)
- Runs in browser sandbox
- May have slightly higher latency

**Tip**: Use WebGL 2.0 for best performance.

## React Native Alternative

If you need native mobile performance with JavaScript:

```bash
npm install react-native-vision-camera
npm install @tensorflow/tfjs-react-native
```

This gives you:
- Native camera access
- Better performance
- Smaller app size
- Similar API to web version

## Migration Checklist

- [ ] Update parameter ranges (100 → 1.0)
- [ ] Replace Face++ with TensorFlow.js
- [ ] Adapt landmark indices (106 → 468 points)
- [ ] Use WebGL instead of OpenGL ES
- [ ] Update coordinate system if needed
- [ ] Test on target browsers
- [ ] Handle camera permissions (getUserMedia)
- [ ] Setup HTTPS for production (required for getUserMedia)

## Common Issues

### Camera Not Starting

**iOS:** Check Info.plist for camera permissions
**JavaScript:** Check HTTPS and browser permissions

### Face Detection Not Working

**iOS:** Verify Face++ license
**JavaScript:** Ensure TensorFlow.js models loaded

### Low FPS

**iOS:** Reduce camera resolution
**JavaScript:** Same + check WebGL support + disable other tabs

## Advantages of JavaScript Version

✅ **No App Store approval needed**
✅ **Cross-platform (Windows, Mac, Linux, mobile)**
✅ **Instant updates (no app updates)**
✅ **Free face detection**
✅ **More facial landmarks (468 vs 106)**
✅ **Easier deployment**

## When to Use Each

**Use iOS version when:**
- Need native app performance
- Targeting iOS only
- Already have Face++ license
- Need App Store distribution

**Use JavaScript version when:**
- Want cross-platform support
- Prefer web deployment
- Don't want licensing costs
- Need rapid iteration

## Further Reading

- [WebGL Specification](https://www.khronos.org/webgl/)
- [TensorFlow.js Face Detection](https://github.com/tensorflow/tfjs-models/tree/master/face-landmarks-detection)
- [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
