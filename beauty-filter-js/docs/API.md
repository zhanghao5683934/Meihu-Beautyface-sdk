# API Documentation

Complete API reference for Meihu Beauty Filter JavaScript SDK.

## Core Classes

### BeautyCamera

Main class for camera capture and filter processing.

#### Constructor

```javascript
new BeautyCamera(options)
```

**Options:**
- `width` (number): Desired camera width (default: 1280)
- `height` (number): Desired camera height (default: 720)
- `facingMode` (string): 'user' or 'environment' (default: 'user')
- `enableFaceDetection` (boolean): Enable face detection (default: true)
- `fps` (number): Target frame rate (default: 30)
- `onFrame` (function): Callback called on each frame
- `onFaceDetected` (function): Callback when face is detected

#### Methods

**`async init()`**
Initializes WebGL context, filters, and face detector.

```javascript
await camera.init();
```

**`async startCamera()`**
Starts camera capture.

```javascript
await camera.startCamera();
```

**`start()`**
Begins render loop.

```javascript
camera.start();
```

**`stop()`**
Stops render loop.

```javascript
camera.stop();
```

**`getCanvas(): HTMLCanvasElement`**
Returns the output canvas element.

```javascript
const canvas = camera.getCanvas();
document.body.appendChild(canvas);
```

**`setSkinSmoothing(value: number)`**
Set skin smoothing intensity (0-1).

```javascript
camera.setSkinSmoothing(0.7);
```

**`setBrightness(value: number)`**
Set brightness/whitening (0-1).

```javascript
camera.setBrightness(0.2);
```

**`setSaturation(value: number)`**
Set color saturation (-1 to 1).

```javascript
camera.setSaturation(0.3);
```

**`setContrast(value: number)`**
Set contrast (-1 to 1).

```javascript
camera.setContrast(0.1);
```

**`setThinFace(value: number)`**
Set face thinning amount (0-1).

```javascript
camera.setThinFace(0.5);
```

**`setBigEyes(value: number)`**
Set eye enlargement amount (0-1).

```javascript
camera.setBigEyes(0.3);
```

**`setNoseNarrow(value: number)`**
Set nose narrowing amount (0-1).

```javascript
camera.setNoseNarrow(0.2);
```

**`async destroy()`**
Cleanup resources.

```javascript
await camera.destroy();
```

---

### WebGLContext

Manages WebGL context and canvas.

#### Constructor

```javascript
new WebGLContext(canvas?: HTMLCanvasElement)
```

#### Methods

**`init()`**
Initializes WebGL context.

**`resize(width: number, height: number)`**
Resizes the canvas and viewport.

**`getGL(): WebGLRenderingContext`**
Returns the WebGL context.

**`getCanvas(): HTMLCanvasElement`**
Returns the canvas element.

---

### FilterPipeline

Manages a chain of filters.

#### Constructor

```javascript
new FilterPipeline(gl: WebGLRenderingContext)
```

#### Methods

**`addFilter(filter: BaseFilter)`**
Adds a filter to the pipeline.

```javascript
pipeline.addFilter(new SkinSmoothingFilter(gl));
```

**`removeFilter(filter: BaseFilter)`**
Removes a filter from the pipeline.

**`clearFilters()`**
Removes all filters.

**`process(inputTexture, width, height): WebGLTexture`**
Processes a texture through all filters.

```javascript
const output = pipeline.process(inputTexture, 1280, 720);
```

**`destroy()`**
Cleanup all filters.

---

## Filter Classes

All filters extend `BaseFilter` and share common methods.

### BaseFilter

Base class for all filters.

#### Methods

**`process(inputTexture, width, height): WebGLTexture`**
Process input texture and return output texture.

**`resize(width, height)`**
Resize internal framebuffers.

**`destroy()`**
Cleanup resources.

---

### SkinSmoothingFilter

Composite filter for skin beautification.

#### Constructor

```javascript
new SkinSmoothingFilter(gl: WebGLRenderingContext)
```

#### Methods

**`setSmoothness(value: number)`**
Set smoothing intensity (0-1).

```javascript
filter.setSmoothness(0.8);
```

**`setBrightness(value: number)`**
Set brightness (0-1).

```javascript
filter.setBrightness(0.15);
```

---

### BilateralFilter

Edge-preserving blur filter.

#### Constructor

```javascript
new BilateralFilter(gl: WebGLRenderingContext)
```

#### Properties

- `intensity` (number): Blur intensity (0-1)
- `spatialSigma` (number): Spatial Gaussian sigma (default: 4.0)
- `rangeSigma` (number): Range Gaussian sigma (default: 0.1)

#### Methods

**`setIntensity(value: number)`**
Set blur intensity (0-1).

**`setSpatialSigma(value: number)`**
Set spatial sigma (controls blur radius).

**`setRangeSigma(value: number)`**
Set range sigma (controls edge preservation).

---

### ColorAdjustmentFilter

HSB color adjustment filter.

#### Constructor

```javascript
new ColorAdjustmentFilter(gl: WebGLRenderingContext)
```

#### Properties

- `brightness` (number): -1 to 1
- `saturation` (number): -1 to 1
- `contrast` (number): -1 to 1

#### Methods

**`setBrightness(value: number)`**

**`setSaturation(value: number)`**

**`setContrast(value: number)`**

---

### FaceMorphFilter

Face warping filter.

#### Constructor

```javascript
new FaceMorphFilter(gl: WebGLRenderingContext)
```

#### Properties

- `thinFaceAmount` (number): 0-1
- `bigEyesAmount` (number): 0-1
- `noseNarrowAmount` (number): 0-1

#### Methods

**`updateLandmarks(keypoints, videoWidth, videoHeight)`**
Update facial landmarks from face detection.

```javascript
const faces = await detector.detectFaces(video);
if (faces.length > 0) {
  filter.updateLandmarks(faces[0].keypoints, 1280, 720);
}
```

**`setThinFace(value: number)`**

**`setBigEyes(value: number)`**

**`setNoseNarrow(value: number)`**

---

### EdgeDetectionFilter

Sobel edge detection filter.

#### Constructor

```javascript
new EdgeDetectionFilter(gl: WebGLRenderingContext)
```

No additional parameters.

---

## Face Detection

### FaceDetector

Wrapper for TensorFlow.js face landmarks detection.

#### Constructor

```javascript
new FaceDetector()
```

#### Methods

**`async init()`**
Initialize the face detector.

```javascript
const detector = new FaceDetector();
await detector.init();
```

**`async detectFaces(video: HTMLVideoElement): Promise<Face[]>`**
Detect faces in video frame.

```javascript
const faces = await detector.detectFaces(videoElement);
```

**Returns:** Array of face objects with:
- `keypoints`: Array of 468 facial landmark points
- `box`: Bounding box { xMin, yMin, xMax, yMax, width, height }

**`async destroy()`**
Cleanup resources.

---

## Utilities

### WebGLUtils

Static utility methods for WebGL operations.

#### Methods

**`createShader(gl, type, source): WebGLShader`**
Compile a shader.

**`createProgram(gl, vertexSource, fragmentSource): WebGLProgram`**
Create a shader program.

**`createTexture(gl, source?): WebGLTexture`**
Create a texture from image/video/canvas.

**`updateTexture(gl, texture, source)`**
Update existing texture.

**`createFramebuffer(gl, width, height): { framebuffer, texture }`**
Create a framebuffer with texture attachment.

**`createQuadBuffer(gl): WebGLBuffer`**
Create a full-screen quad vertex buffer.

**`resizeCanvas(canvas, width, height): boolean`**
Resize canvas, returns true if size changed.

---

## Examples

### Complete Example

```javascript
import { BeautyCamera } from './src/core/BeautyCamera.js';

async function main() {
  // Create camera
  const camera = new BeautyCamera({
    width: 1280,
    height: 720,
    onFaceDetected: (face) => {
      console.log('Face detected:', face.box);
    }
  });

  // Initialize
  await camera.init();
  await camera.startCamera();

  // Configure filters
  camera.setSkinSmoothing(0.7);
  camera.setBrightness(0.15);
  camera.setThinFace(0.4);
  camera.setBigEyes(0.2);

  // Add to DOM
  document.body.appendChild(camera.getCanvas());

  // Start processing
  camera.start();
}

main();
```

### Custom Pipeline

```javascript
import { WebGLContext } from './src/core/WebGLContext.js';
import { FilterPipeline } from './src/core/FilterPipeline.js';
import { BilateralFilter } from './src/filters/BilateralFilter.js';

const context = new WebGLContext();
const gl = context.getGL();

const pipeline = new FilterPipeline(gl);

const blur = new BilateralFilter(gl);
blur.setIntensity(0.6);
blur.setSpatialSigma(5.0);

pipeline.addFilter(blur);

// Process video frame
const outputTexture = pipeline.process(videoTexture, width, height);
```
