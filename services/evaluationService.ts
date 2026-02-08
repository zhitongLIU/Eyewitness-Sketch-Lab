
import { Type } from '@google/genai'
import { EvaluationResult } from '../types'
import { getAIClient } from './ai'
import { urlToBase64, getProxiedUrlVariants } from './imageService'

/**
 * Compares the original suspect photo with the AI generated sketch.
 */
export async function evaluateSketch (
	originalImageUrl: string,
	sketchBase64: string,
	witnessDescription: string
): Promise<EvaluationResult> {
	const ai = getAIClient()
	
	let originalBase64 = ''
	const variants = getProxiedUrlVariants(originalImageUrl)
	
	for (const url of variants) {
		try {
			originalBase64 = await urlToBase64(url)
			if (originalBase64) break
		} catch (e) {
			console.warn(`Proxy failed: ${url}`)
		}
	}

	if (!originalBase64) {
		throw new Error('Unable to retrieve original biometric data for audit.')
	}

	const prompt = `Forensic Audit & Witness Cognitive Analysis:
	
	INPUT DATA:
	1. Official Biometric Record (Image 1)
	2. Forensic Sketch from Witness (Image 2)
	3. Raw Witness Statement: "${witnessDescription}"
	
	TASKS:
	1. MORPHOLOGICAL MATCH: Compare Image 1 and Image 2. Focus on structural facial geometry.
	2. WITNESS RELIABILITY INDEX (WRI): Analyze the 'Witness Statement' against Image 1.
	3. Return JSON with scores and clinical feedback.`

	try {
		const response = await ai.models.generateContent({
			model: 'gemini-3-flash-preview',
			contents: {
				parts: [
					{ inlineData: { data: originalBase64, mimeType: 'image/jpeg' } },
					{ inlineData: { data: sketchBase64.split(',')[1], mimeType: 'image/png' } },
					{ text: prompt }
				]
			},
			config: {
				responseMimeType: 'application/json',
				responseSchema: {
					type: Type.OBJECT,
					properties: {
						score: { type: Type.NUMBER },
						reliabilityScore: { type: Type.NUMBER },
						reliabilityReason: { type: Type.STRING },
						feedback: { type: Type.STRING },
						similarities: { type: Type.ARRAY, items: { type: Type.STRING } },
						differences: { type: Type.ARRAY, items: { type: Type.STRING } },
						instructorTips: { type: Type.ARRAY, items: { type: Type.STRING } }
					},
					required: ['score', 'reliabilityScore', 'reliabilityReason', 'feedback', 'similarities', 'differences', 'instructorTips']
				}
			}
		})

		const text = response.text || '{}'
		return JSON.parse(text)
	} catch (err: any) {
		// If the request fails with "Requested entity was not found.", prompt the user to select a key again.
		if (err.message?.includes("Requested entity was not found") && window.aistudio) {
			await window.aistudio.openSelectKey();
			throw new Error("API configuration invalid. Please select a valid paid API key and try again.");
		}
		throw err;
	}
}
