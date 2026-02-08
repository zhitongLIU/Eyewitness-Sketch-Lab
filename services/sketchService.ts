
import { getAIClient } from './ai';
import { validateDescription } from './validationService';

/**
 * Generates a "Police Forensic Sketch" using Gemini 2.5 Flash Image.
 * Includes a mandatory pre-generation audit.
 */
export async function generateForensicSketch(description: string): Promise<string> {
  // Step 1: Pre-flight Safety and Realism Audit
  const audit = await validateDescription(description);
  if (!audit.isSafe) {
    throw new Error(`SECURITY ALERT: ${audit.reason || "Input violates forensic safety protocols (Inappropriate or non-human subject)."}`);
  }

  // Step 2: Image Generation
  const ai = getAIClient();
  const prompt = `A professional black and white charcoal forensic composite sketch of a human suspect based on these traits: ${description}. High contrast, hand-drawn on textured paper, realistic police sketching style. Head and shoulders only. No text. No color. The subject must look like a real person in a police sketch.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: { imageConfig: { aspectRatio: "1:1" } }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  throw new Error("Artist was unable to complete the sketch. Provide more anatomical details.");
}
