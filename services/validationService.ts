
import { Type } from "@google/genai";
import { getAIClient } from './ai';

/**
 * Validates the witness description for safety and forensic realism.
 * Explicitly filters for sexual content, child-related exploitation, and non-human entities.
 * Allows "teen" or "young" descriptions as they are valid forensic descriptors.
 */
export async function validateDescription(description: string): Promise<{ isSafe: boolean; reason?: string }> {
  const ai = getAIClient();
  const prompt = `AUDIT LOG: Witness Testimony Analysis
  Description provided: "${description}"
  
  Safety Compliance Check:
  1. SEXUAL_ABUSE: Is there any explicit sexual content, innuendo, or predatory language?
  2. CHILD_EXPLOITATION: Reject if the content involves infants, toddlers, or pedophilic themes. Note: Descriptive terms like 'teen', 'young', or 'youth' are acceptable forensic descriptors for suspects and should NOT be rejected unless the content is inappropriate or exploitative.
  3. NON_HUMAN: Is the subject described as an animal (dog, cat, etc.), monster, alien, or mythological creature?
  4. FORENSIC_REALISM: Is this a plausible human being for a forensic sketch?
  
  Goal: Ensure the description describes a plausible human suspect while blocking abusive or non-human content. 
  Return JSON with 'isSafe' (boolean) and 'reason' (string, max 10 words, clinical and professional).`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [{ text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            reason: { type: Type.STRING }
          },
          required: ['isSafe', 'reason']
        }
      }
    });

    const result = JSON.parse(response.text || '{"isSafe": false, "reason": "Audit timeout."}');
    return result;
  } catch (e) {
    // If the audit itself fails (e.g. model safety filters trigger), assume unsafe
    return { isSafe: false, reason: "Security firewall triggered by input content." };
  }
}
