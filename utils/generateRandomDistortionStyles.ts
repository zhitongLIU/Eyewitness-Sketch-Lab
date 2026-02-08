
import React from 'react';

/**
 * Generates randomized CSS variables for the game's visual distortion effects.
 * Uses exclusively CSS variables to allow CSS classes to handle the core filter logic.
 */
export const generateRandomDistortionStyles = (effectId: string): React.CSSProperties => {
  const styles: any = {};
  const intensity = Math.random();

  switch (effectId) {
    case 'burn':
      styles['--x'] = `${Math.floor(Math.random() * 30) + 35}%`;
      styles['--y'] = `${Math.floor(Math.random() * 30) + 35}%`;
      styles['--size'] = `${Math.floor(Math.random() * 7) + 8}%`;
      styles['--spread'] = `${Math.floor(Math.random() * 15) + 25}%`;
      break;
    case 'scratched':
      styles['--angle'] = `${Math.floor(Math.random() * 40) - 20}deg`;
      styles['--scratch-opacity'] = (intensity * 0.4 + 0.5).toFixed(2);
      break;
    case 'reflex':
      styles['--angle'] = `${Math.floor(Math.random() * 360)}deg`;
      styles['--opacity'] = (intensity * 0.3 + 0.5).toFixed(2);
      break;
    case 'watermark':
      const words = ["CLASSIFIED", "EYES ONLY", "TOP SECRET", "REDACTED", "GOV_INTERNAL"];
      const selectedWord = words[Math.floor(Math.random() * words.length)];
      const opacity = (intensity * 0.3 + 0.4).toFixed(2);
      const angle = Math.floor(Math.random() * 60) - 30;
      
      const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="200">
        <style>
          text { 
            font-family: 'Courier Prime', monospace; 
            font-weight: 900; 
            fill: white; 
            text-transform: uppercase;
            letter-spacing: 4px;
          }
        </style>
        <text x="200" y="100" font-size="40" text-anchor="middle">${selectedWord}</text>
      </svg>`.trim();
      
      styles['--watermark-pattern'] = `url("data:image/svg+xml;base64,${btoa(svg)}")`;
      styles['--angle'] = `${angle}deg`;
      styles['--opacity'] = opacity;
      styles['--pattern-size'] = `400px 200px`;
      break;
    case 'mosaic':
      /* Number of blocks along one axis: fewer = bigger squares (like reference) */
      styles['--blocks'] = String(Math.floor(Math.random() * 6) + 10);
      break;
    case 'dark':
      // Night Vision Failure is now mostly handled by CSS hue-rotate, but variables can tune brightness
      styles['--nv-brightness'] = (intensity * 0.2 + 0.8).toFixed(2);
      break;
    case 'overexposed':
      styles['--exposure'] = (intensity * 2 + 3.5).toFixed(1);
      break;
    case 'blur':
      styles['--blur-amount'] = (intensity * 8 + 14).toFixed(0) + 'px';
      break;
    case 'sepia':
      styles['--sepia-intensity'] = (intensity * 0.5 + 1.8).toFixed(1);
      break;
    case 'extreme-noise':
      styles['--noise-opacity'] = (intensity * 0.2 + 0.75).toFixed(2);
      break;
    default:
      break;
  }
  
  return styles;
};
