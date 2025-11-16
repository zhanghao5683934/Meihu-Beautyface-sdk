/**
 * Main entry point for the beauty filter library
 * Exports all public APIs
 */

// Core classes
export { BeautyCamera } from './core/BeautyCamera.js';
export { WebGLContext } from './core/WebGLContext.js';
export { FilterPipeline } from './core/FilterPipeline.js';
export { BaseFilter } from './core/BaseFilter.js';

// Filters
export { BilateralFilter } from './filters/BilateralFilter.js';
export { EdgeDetectionFilter } from './filters/EdgeDetectionFilter.js';
export { SkinSmoothingFilter } from './filters/SkinSmoothingFilter.js';
export { ColorAdjustmentFilter } from './filters/ColorAdjustmentFilter.js';
export { FaceMorphFilter } from './filters/FaceMorphFilter.js';

// Face detection
export { FaceDetector } from './detection/FaceDetector.js';

// Utilities
export { WebGLUtils } from './utils/WebGLUtils.js';
