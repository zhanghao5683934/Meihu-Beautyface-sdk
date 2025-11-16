# Quick Start Guide

Get the beauty filter running in 5 minutes!

## Prerequisites

- Node.js 16+ installed
- Modern browser (Chrome, Firefox, Safari, Edge)
- Webcam

## Step 1: Install Dependencies

```bash
cd beauty-filter-js
npm install
```

This installs:
- React & React DOM
- TensorFlow.js & Face Detection models
- Vite (dev server & build tool)

## Step 2: Run Demo App

```bash
npm run dev
```

This starts the development server at `http://localhost:3000`.

## Step 3: Grant Permissions

1. Browser will ask for camera permissions
2. Click "Allow"
3. Your camera feed will appear with beauty filters applied!

## Step 4: Adjust Filters

Use the control panel on the right to adjust:

### Skin Beauty
- **Skin Smoothing**: Smooths skin while preserving features
- **Brightness**: Whitens and brightens skin
- **Saturation**: Adjusts color intensity

### Face Morphing
- **Thin Face**: Makes face appear slimmer
- **Big Eyes**: Enlarges eyes
- **Narrow Nose**: Makes nose appear narrower

## What's Happening Behind the Scenes?

```
Camera → Face Detection → Beauty Filters → Display
  ↓           ↓                  ↓
WebRTC    TensorFlow.js       WebGL Shaders
          468 landmarks       GPU Processing
```

## Basic Code Example

Want to use it in your own project?

```javascript
import { BeautyCamera } from './src/core/BeautyCamera.js';

// Create camera
const camera = new BeautyCamera();
await camera.init();
await camera.startCamera();

// Configure
camera.setSkinSmoothing(0.7);
camera.setBrightness(0.15);
camera.setThinFace(0.3);

// Add to page
document.body.appendChild(camera.getCanvas());

// Start
camera.start();
```

## Troubleshooting

### Camera not starting?
- Make sure you're on HTTPS (or localhost)
- Check browser camera permissions
- Try a different browser

### Low FPS?
- Close other tabs
- Reduce video resolution in `BeautyCamera` options
- Check if hardware acceleration is enabled

### Face detection not working?
- Ensure good lighting
- Face the camera directly
- Wait 2-3 seconds for models to load

## Next Steps

- Read the [full README](./README.md)
- Check out [API documentation](./docs/API.md)
- Try the [basic example](./examples/basic-usage.html)
- Explore [migration guide](./docs/MIGRATION.md) if coming from iOS

## Build for Production

```bash
npm run build
```

Output will be in `dist/` folder - deploy to any static host!

## Key Files

```
src/
├── core/BeautyCamera.js      ← Main class
├── filters/                  ← Beauty filters
├── ui/App.jsx                ← Demo app
└── shaders/                  ← GLSL shaders
```

Enjoy your beauty filters! 🎨✨
