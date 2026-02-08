
export enum Difficulty {
	EASY = 'EASY',
	MEDIUM = 'MEDIUM',
	HARD = 'HARD',
	EXTREME = 'EXTREME'
}

export interface Suspect {
	id: string
	name: string
	imageUrl: string
	description: string
	crime: string
	reward: string
	source: string
	groundingSources?: { title: string; uri: string }[]
}

export type GameState = 'LOBBY' | 'PREPARING' | 'COUNTDOWN' | 'GLANCE' | 'DESCRIBE' | 'SKETCHING' | 'RESULT' | 'GALLERY'

export interface EvaluationResult {
	score: number
	reliabilityScore: number
	reliabilityReason: string
	feedback: string
	similarities: string[]
	differences: string[]
	instructorTips: string[]
}
