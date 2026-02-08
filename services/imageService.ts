
/**
 * Enhanced proxy helper with multiple distinct providers to bypass CORS and performance issues.
 */
export const getProxiedUrlVariants = (url: string): string[] => {
  if (!url) return [];
  const encoded = encodeURIComponent(url);
  return [
    `https://images.weserv.nl/?url=${encoded}&output=jpg&q=80`,       // High performance image proxy
    `https://api.allorigins.win/raw?url=${encoded}`,                // Reliable CORS bypass
    `https://corsproxy.io/?${encoded}`,                             // Simple CORS proxy
    url                                                             // Direct (final hope)
  ];
};

/**
 * Single-use proxy helper for general UI rendering.
 */
export const getProxiedUrl = (url: string) => {
  if (!url) return '';
  return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&output=jpg&q=80`;
};

/**
 * Utility to fetch and convert an image URL to a base64 string.
 */
export async function urlToBase64(url: string): Promise<string> {
  const response = await fetch(url, { mode: 'cors' });
  if (!response.ok) throw new Error(`HTTP error ${response.status}`);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (result.includes('base64,')) resolve(result.split(',')[1]);
      else reject(new Error("Base64 conversion failed"));
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
