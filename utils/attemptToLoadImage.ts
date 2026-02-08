
import { getProxiedUrlVariants } from '../services/imageService';

/**
 * Attempts to preload an image using multiple proxy variants to bypass CORS.
 */
export const attemptToLoadImage = async (url: string): Promise<void> => {
  const variants = getProxiedUrlVariants(url);
  for (const variant of variants) {
    try {
      await new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = variant;
        img.onload = () => resolve();
        img.onerror = () => reject();
      });
      return; 
    } catch { }
  }
  throw new Error("Biometric scan blocked by host server.");
};
