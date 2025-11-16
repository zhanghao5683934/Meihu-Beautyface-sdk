/**
 * Main Application Component
 */

import React, { useState } from 'react';
import { CameraView } from './CameraView.jsx';
import { BeautyControls } from './BeautyControls.jsx';

export function App() {
  const [filters, setFilters] = useState({
    skinSmoothing: 0.5,
    brightness: 0.1,
    saturation: 0.0,
    contrast: 0.0,
    thinFace: 0.0,
    bigEyes: 0.0,
    noseNarrow: 0.0
  });

  const [camera, setCamera] = useState(null);

  const handleCameraReady = (cameraInstance) => {
    setCamera(cameraInstance);
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Meihu Beauty Filter</h1>
        <p style={styles.headerSubtitle}>
          Real-time beauty filters powered by WebGL and TensorFlow.js
        </p>
      </header>

      <div style={styles.main}>
        <div style={styles.cameraContainer}>
          <CameraView filters={filters} onCameraReady={handleCameraReady} />
        </div>

        <div style={styles.controlsContainer}>
          <BeautyControls filters={filters} onChange={setFilters} />
        </div>
      </div>

      <footer style={styles.footer}>
        <p>
          JavaScript port of Meihu Beauty SDK | Original iOS version:{' '}
          <a
            href="https://github.com/Alex-ardashev/Meihu-Beautyface-sdk"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: '#000',
    color: '#fff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  header: {
    padding: '20px',
    backgroundColor: '#1a1a1a',
    borderBottom: '2px solid #4CAF50',
    textAlign: 'center'
  },
  headerTitle: {
    margin: '0 0 10px 0',
    fontSize: '32px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #4CAF50, #8BC34A)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  headerSubtitle: {
    margin: 0,
    fontSize: '14px',
    color: '#aaa'
  },
  main: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden'
  },
  cameraContainer: {
    flex: '1 1 70%',
    position: 'relative',
    backgroundColor: '#000'
  },
  controlsContainer: {
    flex: '0 0 350px',
    backgroundColor: '#1e1e1e',
    borderLeft: '1px solid #333'
  },
  footer: {
    padding: '15px',
    backgroundColor: '#1a1a1a',
    borderTop: '1px solid #333',
    textAlign: 'center',
    fontSize: '12px',
    color: '#888'
  },
  link: {
    color: '#4CAF50',
    textDecoration: 'none'
  }
};
