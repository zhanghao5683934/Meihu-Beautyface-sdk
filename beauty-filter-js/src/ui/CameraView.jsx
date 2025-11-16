/**
 * Camera View Component
 * Displays the camera feed with beauty filters applied
 */

import React, { useEffect, useRef, useState } from 'react';
import { BeautyCamera } from '../core/BeautyCamera.js';

export function CameraView({ filters, onCameraReady }) {
  const containerRef = useRef(null);
  const cameraRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let camera = null;

    const initCamera = async () => {
      try {
        camera = new BeautyCamera({
          width: 1280,
          height: 720,
          facingMode: 'user',
          enableFaceDetection: true
        });

        await camera.init();
        await camera.startCamera();

        // Add canvas to container
        const canvas = camera.getCanvas();
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.objectFit = 'cover';
        containerRef.current.appendChild(canvas);

        cameraRef.current = camera;
        setIsInitialized(true);

        if (onCameraReady) {
          onCameraReady(camera);
        }

        camera.start();
      } catch (err) {
        console.error('Camera initialization error:', err);
        setError(err.message);
      }
    };

    initCamera();

    return () => {
      if (camera) {
        camera.destroy();
      }
    };
  }, []);

  // Update filter parameters when props change
  useEffect(() => {
    if (isInitialized && cameraRef.current && filters) {
      const camera = cameraRef.current;

      if (filters.skinSmoothing !== undefined) {
        camera.setSkinSmoothing(filters.skinSmoothing);
      }
      if (filters.brightness !== undefined) {
        camera.setBrightness(filters.brightness);
      }
      if (filters.saturation !== undefined) {
        camera.setSaturation(filters.saturation);
      }
      if (filters.contrast !== undefined) {
        camera.setContrast(filters.contrast);
      }
      if (filters.thinFace !== undefined) {
        camera.setThinFace(filters.thinFace);
      }
      if (filters.bigEyes !== undefined) {
        camera.setBigEyes(filters.bigEyes);
      }
      if (filters.noseNarrow !== undefined) {
        camera.setNoseNarrow(filters.noseNarrow);
      }
    }
  }, [filters, isInitialized]);

  if (error) {
    return (
      <div style={styles.error}>
        <h3>Camera Error</h3>
        <p>{error}</p>
        <p>Please make sure you've granted camera permissions.</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} style={styles.container}>
      {!isInitialized && (
        <div style={styles.loading}>
          <p>Initializing camera...</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  loading: {
    color: '#fff',
    textAlign: 'center'
  },
  error: {
    color: '#fff',
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#f44336'
  }
};
