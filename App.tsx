
import { Difficulty, GameState, Suspect, EvaluationResult } from './types'
import { GLANCE_TIMES, MOCK_SUSPECTS, DISTORTION_FILTERS } from './constants'
import { fetchRealtimeFBISuspect, getCachedSuspects } from './services/suspectService'
import { generateForensicSketch } from './services/sketchService'
import { evaluateSketch } from './services/evaluationService'
import { getProxiedUrl } from './services/imageService'
import { shuffle, attemptToLoadImage, generateRandomDistortionStyles, playTick, playScan, playSuccess, playFailure, playClick, logger } from './utils/index'
import React, { useState, useEffect, useRef } from 'react'

// Components
import { Layout } from './components/Layout'
import { LobbyPage } from './pages/Lobby'
import { PreparingPage } from './pages/GamePreparation/PreparingPage'
import { CountdownPage } from './pages/GamePreparation/CountdownPage'
import { GlancePage } from './pages/GamePreparation/GlancePage'
import { DescribePage, SketchingPage, ResultPage } from './pages/WitnessWorkflow/index'
import { GalleryPage } from './pages/Gallery'

interface LogEntry {
	message: string
	status: 'pending' | 'success' | 'error'
	timestamp: number
}

function App () {
	const [gameState, setGameState] = useState<GameState>('LOBBY')
	const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM)
	const [suspect, setSuspect] = useState<(Suspect & { officialUrl: string }) | null>(null)
	const [glanceTimeLeft, setGlanceTimeLeft] = useState(0)
	const [countdown, setCountdown] = useState(3)
	const [description, setDescription] = useState('')
	const [sketchUrl, setSketchUrl] = useState<string | null>(null)
	const [isProcessing, setIsProcessing] = useState(false)
	const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null)
	const [error, setError] = useState<string | null>(null)
	const [currentDistortion, setCurrentDistortion] = useState<typeof DISTORTION_FILTERS[0] | null>(null)
	const [distortionStyles, setDistortionStyles] = useState<React.CSSProperties>({})
	
	const [archivedSuspects, setArchivedSuspects] = useState<Suspect[]>(() => {
		const saved = localStorage.getItem('forensic_unlocked_suspects_v2')
		return saved ? JSON.parse(saved) : []
	})

	const [hasClaimedBounty, setHasClaimedBounty] = useState(false)
	const [agentLogs, setAgentLogs] = useState<LogEntry[]>([])
	const [dataSourcePreference, setDataSourcePreference] = useState<'realtime' | 'cache'>('realtime')
	
	const sessionUsedIdsRef = useRef<string[]>([])
	const MAX_DESCRIPTION_LENGTH = 500

	useEffect(() => {
		localStorage.setItem('forensic_unlocked_suspects_v2', JSON.stringify(archivedSuspects))
	}, [archivedSuspects])

	const addAgentLog = (msg: string, status: 'pending' | 'success' | 'error' = 'pending') => {
		setAgentLogs(prev => [...prev.slice(-5), { message: msg, status, timestamp: Date.now() }])
	}

	const updateLastLogStatus = (status: 'success' | 'error') => {
		setAgentLogs(prev => {
			if (prev.length === 0) return prev
			const last = prev[prev.length - 1]
			return [...prev.slice(0, -1), { ...last, status }]
		})
	}

	const useFallbackSuspect = async (forceCache = false) => {
		if (!forceCache) {
			addAgentLog('FBI Gateway restricted. Initiating fallback...', 'error')
			await new Promise(r => setTimeout(r, 800))
		}
		addAgentLog('Querying internal biometric pool...', 'pending')
		await new Promise(r => setTimeout(r, 600))
		updateLastLogStatus('success')
		
		const biometricCache = getCachedSuspects()
		const fullPool = [...biometricCache, ...MOCK_SUSPECTS]
		const uniquePool = Array.from(new Map(fullPool.map(s => [s.id, s])).values())
		
		let candidates = shuffle(uniquePool).filter(s => !sessionUsedIdsRef.current.includes(s.id))
		if (candidates.length === 0) {
			sessionUsedIdsRef.current = []
			candidates = shuffle(uniquePool)
		}
		
		for (const mock of candidates) {
			try {
				await attemptToLoadImage(mock.imageUrl)
				addAgentLog('Forensic profile reconstruction complete.', 'success')
				sessionUsedIdsRef.current.push(mock.id)
				setSuspect(mock)
				setCountdown(3)
				setTimeout(() => setGameState('COUNTDOWN'), 1000)
				return
			} catch (err) {}
		}
		
		updateLastLogStatus('error')
		setError('NETWORK ERROR: Biometric data transfers blocked.')
		setTimeout(() => setGameState('LOBBY'), 4000)
	}

	const startNewGame = async (diff: Difficulty, filterId?: string) => {
		setDifficulty(diff)
		setGameState('PREPARING')
		setError(null)
		setSketchUrl(null)
		setDescription('')
		setEvaluation(null)
		setHasClaimedBounty(false)
		setAgentLogs([])
		
		addAgentLog('Connecting to Forensic Agent...', 'pending')
		
		// Apply visual filters if selected (now available for all levels)
		if (filterId && filterId !== 'none') {
			const finalFilterId = filterId === 'random' 
				? DISTORTION_FILTERS[Math.floor(Math.random() * DISTORTION_FILTERS.length)].id
				: filterId;
				
			const effect = DISTORTION_FILTERS.find(e => e.id === finalFilterId) || DISTORTION_FILTERS[0]
			setCurrentDistortion(effect)
			setDistortionStyles(generateRandomDistortionStyles(effect.id))
		} else {
			setCurrentDistortion(null)
			setDistortionStyles({})
		}
		
		if (dataSourcePreference === 'cache') {
			await useFallbackSuspect(true)
			return
		}

		try {
			await new Promise(r => setTimeout(r, 600))
			updateLastLogStatus('success')
			addAgentLog('Scanning FBI Live Directory...', 'pending')
			const realSuspect = await fetchRealtimeFBISuspect()
			updateLastLogStatus('success')
			addAgentLog('Target Confirmed: Biometric Signature Matched', 'success')
			await attemptToLoadImage(realSuspect.imageUrl)
			setSuspect(realSuspect)
			setCountdown(3)
			setTimeout(() => setGameState('COUNTDOWN'), 1000)
		} catch (err: any) {
			updateLastLogStatus('error')
			useFallbackSuspect()
		}
	}

	useEffect(() => {
		if (gameState === 'COUNTDOWN' && countdown > 0) {
			playTick(false)
			const timer = window.setInterval(() => setCountdown(prev => prev - 1), 1000)
			return () => clearInterval(timer)
		} else if (gameState === 'COUNTDOWN' && countdown === 0) {
			playTick(true)
			setGlanceTimeLeft(GLANCE_TIMES[difficulty])
			setGameState('GLANCE')
			playScan()
		}
	}, [gameState, countdown, difficulty])

	useEffect(() => {
		if (gameState === 'GLANCE') {
			if (glanceTimeLeft <= 0) {
				setGameState('DESCRIBE')
				return
			}
			const timer = window.setInterval(() => {
				setGlanceTimeLeft((prev) => {
					const next = parseFloat((prev - 0.1).toFixed(1));
					return next <= 0 ? 0 : next;
				})
			}, 100)
			return () => clearInterval(timer)
		}
	}, [gameState, glanceTimeLeft])

	const handleGenerateSketch = async () => {
		if (!description.trim()) return
		setIsProcessing(true)
		setError(null)
		try {
			const url = await generateForensicSketch(description)
			setSketchUrl(url)
			setGameState('SKETCHING')
		} catch (err: any) {
			setError(err.message || 'Sketching blocked. Re-describe.')
			playFailure()
		} finally {
			setIsProcessing(false)
		}
	}

	const handleFinalSubmit = async () => {
		if (!sketchUrl || !suspect) return
		setIsProcessing(true)
		try {
			const result = await evaluateSketch(suspect.imageUrl, sketchUrl, description)
			setEvaluation(result)
			if (result.score >= 70) {
				playSuccess()
				setArchivedSuspects(prev => {
					if (!prev.find(s => s.id === suspect.id)) return [...prev, suspect]
					return prev
				})
				setHasClaimedBounty(true)
			} else {
				playFailure()
			}
			setGameState('RESULT')
		} catch (err: any) {
			setError(err.message || 'Audit failed.')
			playFailure()
		} finally {
			setIsProcessing(false)
		}
	}

	return (
		<Layout onHome={() => setGameState('LOBBY')}>
			{gameState === 'LOBBY' && (
				<LobbyPage 
					onStart={startNewGame} 
					onOpenVault={() => setGameState('GALLERY')} 
					vaultCount={archivedSuspects.length} 
					dataSource={dataSourcePreference}
					setDataSource={setDataSourcePreference}
				/>
			)}
			{gameState === 'PREPARING' && <PreparingPage logs={agentLogs} error={error} />}
			{gameState === 'COUNTDOWN' && <CountdownPage count={countdown} difficulty={difficulty} />}
			{gameState === 'GLANCE' && suspect && (
				<GlancePage 
					timeLeft={glanceTimeLeft} 
					difficulty={difficulty} 
					imageUrl={getProxiedUrl(suspect.imageUrl)}
					distortion={currentDistortion}
					distortionStyles={distortionStyles}
				/>
			)}
			{gameState === 'DESCRIBE' && (
				<DescribePage 
					description={description} 
					onDescriptionChange={setDescription} 
					onSubmit={handleGenerateSketch} 
					onAbort={() => setGameState('LOBBY')} 
					isProcessing={isProcessing} 
					error={error} 
					maxLength={MAX_DESCRIPTION_LENGTH} 
				/>
			)}
			{gameState === 'SKETCHING' && (
				<SketchingPage 
					description={description} 
					sketchUrl={sketchUrl} 
					onEdit={() => setGameState('DESCRIBE')} 
					onMatch={handleFinalSubmit} 
					isProcessing={isProcessing} 
				/>
			)}
			{gameState === 'RESULT' && evaluation && suspect && (
				<ResultPage 
					evaluation={evaluation} 
					suspect={suspect} 
					sketchUrl={sketchUrl!} 
					hasClaimed={hasClaimedBounty} 
					onClaim={() => {}} 
					onFinish={() => setGameState('LOBBY')} 
					onRestart={() => startNewGame(difficulty)} 
					proxiedUrl={getProxiedUrl(suspect.imageUrl)}
				/>
			)}
			{gameState === 'GALLERY' && (
				<GalleryPage 
					unlockedSuspects={archivedSuspects} 
					onBack={() => setGameState('LOBBY')} 
					onClear={() => setArchivedSuspects([])}
				/>
			)}
		</Layout>
	)
}

export default App
