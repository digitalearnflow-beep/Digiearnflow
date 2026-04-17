import { useState, useEffect, useRef, useCallback } from 'react'
import {
  INTENTS, GREETINGS, FALLBACK_RESPONSES, IDLE_PROMPT, VOICE_CONFIG
} from '../data/voiceKnowledge'

// ── Detect browser support ──
const hasSpeechRecognition = () =>
  typeof window !== 'undefined' &&
  (window.SpeechRecognition || window.webkitSpeechRecognition)

const hasSpeechSynthesis = () =>
  typeof window !== 'undefined' && window.speechSynthesis

// ── Match user input to intent ──
function matchIntent(text) {
  const lower = text.toLowerCase().trim()
  let best = null
  let bestScore = 0

  for (const intent of INTENTS) {
    for (const trigger of intent.triggers) {
      if (lower.includes(trigger)) {
        // Prefer longer / more specific trigger matches
        const score = trigger.length
        if (score > bestScore) {
          bestScore = score
          best = intent
        }
      }
    }
  }
  return best
}

// ── Pick preferred voice ──
function getBestVoice() {
  if (!hasSpeechSynthesis()) return null
  const voices = window.speechSynthesis.getVoices()
  for (const preferred of VOICE_CONFIG.preferredVoices) {
    const found = voices.find(
      v => v.name.includes(preferred) || v.lang.startsWith(preferred)
    )
    if (found) return found
  }
  // Fallback: any English voice
  return voices.find(v => v.lang.startsWith('en')) || voices[0] || null
}

// ── Speak text via Web Speech Synthesis ──
function speakText(text, onStart, onEnd, onError) {
  if (!hasSpeechSynthesis()) {
    if (onEnd) onEnd()
    return
  }
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate   = VOICE_CONFIG.rate
  utterance.pitch  = VOICE_CONFIG.pitch
  utterance.volume = VOICE_CONFIG.volume

  // Set voice (may need to wait for voices to load)
  const setVoice = () => {
    const voice = getBestVoice()
    if (voice) utterance.voice = voice
  }

  if (window.speechSynthesis.getVoices().length > 0) {
    setVoice()
  } else {
    window.speechSynthesis.onvoiceschanged = setVoice
  }

  utterance.onstart = () => { if (onStart) onStart() }
  utterance.onend   = () => { if (onEnd) onEnd() }
  utterance.onerror = (e) => { if (onError) onError(e) }

  window.speechSynthesis.speak(utterance)
}

// ═══════════════════════════════════════════════
// Main hook
// ═══════════════════════════════════════════════
export function useVoiceAgent({ onNavigate } = {}) {
  const [open,          setOpen]         = useState(false)
  const [listening,     setListening]    = useState(false)
  const [speaking,      setSpeaking]     = useState(false)
  const [transcript,    setTranscript]   = useState('')
  const [agentText,     setAgentText]    = useState('')
  const [status,        setStatus]       = useState('idle') // idle | listening | thinking | speaking | error
  const [messages,      setMessages]     = useState([])
  const [pendingAction, setPendingAction] = useState(null)
  const [supported,     setSupported]    = useState(true)

  const recognitionRef = useRef(null)
  const idleTimerRef   = useRef(null)
  const greetedRef     = useRef(false)

  // ── Add message to conversation ──
  const addMessage = useCallback((role, text, action = null) => {
    setMessages(prev => [
      ...prev,
      { id: Date.now() + Math.random(), role, text, action, time: new Date() }
    ])
  }, [])

  // ── Speak + update UI ──
  const speak = useCallback((text, action = null) => {
    setAgentText(text)
    setStatus('speaking')
    setSpeaking(true)
    addMessage('agent', text, action)

    speakText(
      text,
      () => { setSpeaking(true) },
      () => {
        setSpeaking(false)
        setStatus('idle')
        if (action?.type === 'close') {
          setTimeout(() => setOpen(false), 800)
        }
        // Start idle timer after speaking
        clearTimeout(idleTimerRef.current)
        idleTimerRef.current = setTimeout(() => {
          if (open) speak(IDLE_PROMPT)
        }, 18000)
      },
      () => {
        setSpeaking(false)
        setStatus('idle')
      }
    )
  }, [addMessage, open])

  // ── Process user input ──
  const processInput = useCallback((text) => {
    if (!text.trim()) return
    setTranscript('')
    addMessage('user', text)
    setStatus('thinking')

    // Small delay to feel more natural
    setTimeout(() => {
      const intent = matchIntent(text)

      if (intent) {
        const response = intent.response
        const action   = intent.action

        speak(response, action)

        // Handle navigation actions
        if (action?.type === 'navigate' && onNavigate) {
          setTimeout(() => onNavigate(action.path), 1200)
        }

        if (action?.type === 'offer_navigate') {
          setPendingAction(action)
        } else {
          setPendingAction(null)
        }
      } else {
        // Fallback
        const fallback = FALLBACK_RESPONSES[
          Math.floor(Math.random() * FALLBACK_RESPONSES.length)
        ]
        speak(fallback)
        setPendingAction({ type: 'offer_navigate', path: '/blog', label: 'Browse All Guides' })
      }
    }, 400)
  }, [speak, addMessage, onNavigate])

  // ── Start speech recognition ──
  const startListening = useCallback(() => {
    if (!hasSpeechRecognition()) {
      setSupported(false)
      return
    }

    window.speechSynthesis.cancel()
    setSpeaking(false)

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SR()
    recognitionRef.current = recognition

    recognition.lang          = 'en-US'
    recognition.continuous    = false
    recognition.interimResults = true
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setListening(true)
      setStatus('listening')
      clearTimeout(idleTimerRef.current)
    }

    recognition.onresult = (event) => {
      let interim = ''
      let final   = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript
        if (event.results[i].isFinal) final += t
        else interim += t
      }
      setTranscript(final || interim)
      if (final) processInput(final)
    }

    recognition.onerror = (e) => {
      setListening(false)
      setStatus(e.error === 'no-speech' ? 'idle' : 'error')
    }

    recognition.onend = () => {
      setListening(false)
      if (status === 'listening') setStatus('idle')
    }

    recognition.start()
  }, [processInput, status])

  // ── Stop listening ──
  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      recognitionRef.current = null
    }
    setListening(false)
    setStatus('idle')
  }, [])

  // ── Open agent ──
  const openAgent = useCallback(() => {
    setOpen(true)
    setMessages([])
    setPendingAction(null)
    setStatus('idle')

    if (!hasSpeechSynthesis()) {
      setSupported(false)
    }

    // Greet on first open
    setTimeout(() => {
      if (!greetedRef.current) {
        greetedRef.current = true
        const greeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)]
        speak(greeting)
      }
    }, 400)
  }, [speak])

  // ── Close agent ──
  const closeAgent = useCallback(() => {
    stopListening()
    window.speechSynthesis?.cancel()
    clearTimeout(idleTimerRef.current)
    setOpen(false)
    setSpeaking(false)
    setListening(false)
    setStatus('idle')
    setTranscript('')
    greetedRef.current = false
  }, [stopListening])

  // ── Text input fallback ──
  const submitText = useCallback((text) => {
    if (text.trim()) processInput(text)
  }, [processInput])

  // ── Confirm pending navigation ──
  const confirmNavigate = useCallback(() => {
    if (pendingAction && onNavigate) {
      onNavigate(pendingAction.path)
      speak(`Taking you there now! ${pendingAction.label || ''}`)
      setPendingAction(null)
    }
  }, [pendingAction, onNavigate, speak])

  // ── Cleanup ──
  useEffect(() => {
    return () => {
      stopListening()
      window.speechSynthesis?.cancel()
      clearTimeout(idleTimerRef.current)
    }
  }, [stopListening])

  return {
    open, listening, speaking, transcript, agentText,
    status, messages, pendingAction, supported,
    openAgent, closeAgent, startListening, stopListening,
    submitText, confirmNavigate,
  }
}
