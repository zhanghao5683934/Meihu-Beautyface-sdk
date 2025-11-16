/**
 * Beauty Controls Component
 * Slider controls for adjusting beauty filter parameters
 */

import React from 'react';

export function BeautyControls({ filters, onChange }) {
  const handleChange = (name, value) => {
    onChange({ ...filters, [name]: parseFloat(value) });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Beauty Filters</h2>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Skin Beauty</h3>

        <div style={styles.control}>
          <label style={styles.label}>
            Skin Smoothing: {(filters.skinSmoothing * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={filters.skinSmoothing}
            onChange={(e) => handleChange('skinSmoothing', e.target.value)}
            style={styles.slider}
          />
        </div>

        <div style={styles.control}>
          <label style={styles.label}>
            Brightness: {(filters.brightness * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="0.5"
            step="0.01"
            value={filters.brightness}
            onChange={(e) => handleChange('brightness', e.target.value)}
            style={styles.slider}
          />
        </div>

        <div style={styles.control}>
          <label style={styles.label}>
            Saturation: {((filters.saturation + 1) * 50).toFixed(0)}%
          </label>
          <input
            type="range"
            min="-0.5"
            max="0.5"
            step="0.01"
            value={filters.saturation}
            onChange={(e) => handleChange('saturation', e.target.value)}
            style={styles.slider}
          />
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Face Morphing</h3>

        <div style={styles.control}>
          <label style={styles.label}>
            Thin Face: {(filters.thinFace * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={filters.thinFace}
            onChange={(e) => handleChange('thinFace', e.target.value)}
            style={styles.slider}
          />
        </div>

        <div style={styles.control}>
          <label style={styles.label}>
            Big Eyes: {(filters.bigEyes * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={filters.bigEyes}
            onChange={(e) => handleChange('bigEyes', e.target.value)}
            style={styles.slider}
          />
        </div>

        <div style={styles.control}>
          <label style={styles.label}>
            Narrow Nose: {(filters.noseNarrow * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={filters.noseNarrow}
            onChange={(e) => handleChange('noseNarrow', e.target.value)}
            style={styles.slider}
          />
        </div>
      </div>

      <div style={styles.section}>
        <button
          onClick={() =>
            onChange({
              skinSmoothing: 0,
              brightness: 0,
              saturation: 0,
              contrast: 0,
              thinFace: 0,
              bigEyes: 0,
              noseNarrow: 0
            })
          }
          style={styles.resetButton}
        >
          Reset All
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#1e1e1e',
    color: '#fff',
    height: '100%',
    overflowY: 'auto'
  },
  title: {
    fontSize: '24px',
    marginBottom: '20px',
    borderBottom: '2px solid #444',
    paddingBottom: '10px'
  },
  section: {
    marginBottom: '30px'
  },
  sectionTitle: {
    fontSize: '18px',
    marginBottom: '15px',
    color: '#4CAF50'
  },
  control: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    color: '#ccc'
  },
  slider: {
    width: '100%',
    height: '6px',
    borderRadius: '3px',
    background: '#444',
    outline: 'none',
    cursor: 'pointer'
  },
  resetButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#f44336',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  }
};
