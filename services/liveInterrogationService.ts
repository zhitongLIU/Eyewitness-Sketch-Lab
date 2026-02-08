
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai'
import { logger } from '../utils/logger'

export interface InterrogationCallbacks {
	onTranscriptionUpdate: (text: string, isUser: boolean) => void
	onAudioStart: () => void
	onAudioStop: () => void
	onAgentStateChange: (isSpeaking: boolean) => void
	onClose: () => void
	onError: (err: any) => void
}

export class LiveInterrogationService {
	private session: any = null
	private stream: MediaStream | null = null
	private inputAudioContext: AudioContext | null = null
	private outputAudioContext: AudioContext | null = null
	private nextStartTime = 0
	private sources = new Set<AudioBufferSourceNode>()
	private isTerminated = false
	private isPaused = false

	constructor (private callbacks: InterrogationCallbacks) {}

	pauseInput () {
		logger.log('LIVE_SERVICE', 'Input paused manually')
		this.isPaused = true
	}

	async start () {
		logger.log('LIVE_SERVICE', 'Initializing Forensic Link...')
		this.isTerminated = false
		this.isPaused = false
		
		const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' })

		try {
			this.inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 })
			this.outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 })

			logger.log('LIVE_SERVICE', 'Requesting microphone access...')
			this.stream = await navigator.mediaDevices.getUserMedia({ audio: true })

			const sessionPromise = ai.live.connect({
				model: 'gemini-2.5-flash-native-audio-preview-12-2025',
				callbacks: {
					onopen: () => {
						if (this.isTerminated) return
						
						try {
							if (!this.inputAudioContext || !this.stream) return
							
							const source = this.inputAudioContext.createMediaStreamSource(this.stream)
							const scriptProcessor = this.inputAudioContext.createScriptProcessor(4096, 1, 1)
							
							scriptProcessor.onaudioprocess = (e) => {
								if (this.isTerminated || this.isPaused) return
								const inputData = e.inputBuffer.getChannelData(0)
								const pcmBlob = this.createBlob(inputData)
								
								// CRITICAL: Solely rely on sessionPromise resolves and then call `session.sendRealtimeInput`
								sessionPromise.then((session) => {
									if (session && !this.isTerminated && !this.isPaused) {
										session.sendRealtimeInput({ media: pcmBlob })
									}
								})
							}

							source.connect(scriptProcessor)
							scriptProcessor.connect(this.inputAudioContext.destination)
							
							this.callbacks.onAudioStart()

							// Removed text prompt sending via sendRealtimeInput as it is not supported in the SDK examples.
							// The model will initiate the conversation based on the systemInstruction when audio input starts.

						} catch (err) {
							this.callbacks.onError(err)
						}
					},
					onmessage: async (message: LiveServerMessage) => {
						if (this.isTerminated) return

						if (message.serverContent?.outputTranscription) {
							this.callbacks.onTranscriptionUpdate(message.serverContent.outputTranscription.text, false)
						} else if (message.serverContent?.inputTranscription) {
							this.callbacks.onTranscriptionUpdate(message.serverContent.inputTranscription.text, true)
						}

						const base64Audio = message.serverContent?.modelTurn?.parts?.find(p => p.inlineData)?.inlineData?.data
						if (base64Audio && this.outputAudioContext) {
							this.callbacks.onAgentStateChange(true)
							try {
								this.nextStartTime = Math.max(this.nextStartTime, this.outputAudioContext.currentTime)
								const audioBuffer = await this.decodeAudioData(
									this.decode(base64Audio),
									this.outputAudioContext,
									24000,
									1
								)
								
								if (this.isTerminated) return

								const source = this.outputAudioContext.createBufferSource()
								source.buffer = audioBuffer
								source.connect(this.outputAudioContext.destination)
								source.start(this.nextStartTime)
								this.nextStartTime += audioBuffer.duration
								this.sources.add(source)
								
								source.onended = () => {
									this.sources.delete(source)
									if (this.sources.size === 0) {
										this.callbacks.onAgentStateChange(false)
									}
								}
							} catch (audioErr) {
								this.callbacks.onAgentStateChange(false)
							}
						}

						if (message.serverContent?.interrupted) {
							for (const source of this.sources.values()) {
								try { source.stop() } catch (e) {}
							}
							this.sources.clear()
							this.nextStartTime = 0
							this.callbacks.onAgentStateChange(false)
						}
					},
					onerror: (e) => {
						if (this.isTerminated) return
						this.callbacks.onError(e)
					},
					onclose: () => {
						if (!this.isTerminated) this.callbacks.onClose()
					},
				},
				config: {
					responseModalities: [Modality.AUDIO],
					inputAudioTranscription: {},
					outputAudioTranscription: {},
					speechConfig: {
						voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
					},
					systemInstruction: 'You are a professional Forensic Interrogator. Ask short, clinical questions to get a suspect description. Focus on upper body profile description and less on weight and high of the overall stats'
				},
			})

			this.session = await sessionPromise
		} catch (err) {
			if (!this.isTerminated) throw err
		}
	}

	stop () {
		if (this.isTerminated) return
		this.isTerminated = true
		this.isPaused = true
		
		if (this.session) {
			try { this.session.close() } catch (e) {}
			this.session = null
		}
		
		if (this.stream) {
			this.stream.getTracks().forEach(track => track.stop())
			this.stream = null
		}
		
		if (this.inputAudioContext) {
			try { this.inputAudioContext.close() } catch (e) {}
			this.inputAudioContext = null
		}
		
		if (this.outputAudioContext) {
			try { this.outputAudioContext.close() } catch (e) {}
			this.outputAudioContext = null
		}
		
		for (const source of this.sources.values()) {
			try { source.stop() } catch (e) {}
		}
		this.sources.clear()
	}

	private createBlob (data: Float32Array) {
		const l = data.length
		const int16 = new Int16Array(l)
		for (let i = 0; i < l; i++) {
			int16[i] = data[i] * 32768
		}
		return {
			data: this.encode(new Uint8Array(int16.buffer)),
			mimeType: 'audio/pcm;rate=16000',
		}
	}

	private encode (bytes: Uint8Array) {
		let binary = ''
		const len = bytes.byteLength
		for (let i = 0; i < len; i++) {
			binary += String.fromCharCode(bytes[i])
		}
		return btoa(binary)
	}

	private decode (base64: string) {
		const binaryString = atob(base64)
		const len = binaryString.length
		const bytes = new Uint8Array(len)
		for (let i = 0; i < len; i++) {
			bytes[i] = binaryString.charCodeAt(i)
		}
		return bytes
	}

	private async decodeAudioData (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
		const dataInt16 = new Int16Array(data.buffer)
		const frameCount = dataInt16.length / numChannels
		const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate)

		for (let channel = 0; channel < numChannels; channel++) {
			const channelData = buffer.getChannelData(channel)
			for (let i = 0; i < frameCount; i++) {
				channelData[i] = dataInt16[i * numChannels + channel] / 32768.0
			}
		}
		return buffer
	}
}
