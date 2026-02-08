import { GoogleGenAI } from '@google/genai'

/**
 * Creates a fresh instance of the Gemini client with current environment variables.
 * Adheres to the requirement of using a named parameter for apiKey.
 */
export function getAIClient () {
	return new GoogleGenAI({ apiKey: process.env.API_KEY || '' })
}
