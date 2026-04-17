import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useVoiceAgent } from '../hooks/useVoiceAgent'
import { QUICK_SUGGESTIONS } from '../data/voiceKnowledge'

/* ─── Design tokens ─── */
const GOLD   = '#C9A84C'
const GOLD_L = '#F0D080'
const INK    = '#060611'
const GLASS  = 'rgba(6,6,17,0.88)'

/* ─── Sound-wave bars animation ─── */
function Waveform({ active, color = GOLD }) {
  const bars = [3, 6, 9, 7, 5, 8, 4, 7, 6, 4, 8, 5, 9, 3, 6]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, height: 28 }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: 3, height: active ? h * 2 : 4,
            background: active ? color : 'rgba(201,168,76,0.25)',
            borderRadius: 2,
            transition: 'height 0.15s ease',
            animation: active
              ? `wave ${0.4 + i * 0.06}s ease-in-out infinite alternate`
              : 'none',
          }}
        />
      ))}
      <style>{`
        @keyframes wave {
          from { transform: scaleY(0.4); }
          to   { transform: scaleY(1.2); }
        }
      `}</style>
    </div>
  )
}

/* ─── Pulsing microphone button ─── */
function MicButton({ listening, speaking, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || speaking}
      aria-label={listening ? 'Stop listening' : 'Start listening'}
      style={{
        width: 64, height: 64,
        borderRadius: '50%',
        border: 'none',
        background: listening
          ? 'linear-gradient(135deg, #EF4444, #DC2626)'
          : `linear-gradient(135deg, ${GOLD}, ${GOLD_L})`,
        color: '#0A0A0F',
        fontSize: 26,
        cursor: disabled || speaking ? 'not-allowed' : 'pointer',
        opacity: disabled || speaking ? 0.5 : 1,
        transition: 'all 0.25s',
        position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: listening
          ? '0 0 0 0 rgba(239,68,68,0.5)'
          : `0 0 0 0 rgba(201,168,76,0.4)`,
        animation: listening ? 'micPulse 1.2s ease-in-out infinite' : 'none',
        flexShrink: 0,
      }}
    >
      {listening ? '⏹' : '🎤'}
      <style>{`
        @keyframes micPulse {
          0%   { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
          70%  { box-shadow: 0 0 0 18px rgba(239,68,68,0); }
          100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); }
        }
      `}</style>
    </button>
  )
}

/* ─── Status indicator ─── */
function StatusDot({ status }) {
  const map = {
    idle:      { color: '#6B7280', label: 'Ready' },
    listening: { color: '#EF4444', label: 'Listening...' },
    thinking:  { color: '#F59E0B', label: 'Thinking...' },
    speaking:  { color: '#10B981', label: 'Speaking...' },
    error:     { color: '#EF4444', label: 'Error — try again' },
  }
  const { color, label } = map[status] || map.idle
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{
        width: 8, height: 8, borderRadius: '50%', background: color,
        animation: status === 'listening' || status === 'speaking'
          ? 'blink 1s step-end infinite' : 'none',
      }} />
      <span style={{ fontSize: 12, color: '#9CA3AF', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{label}</span>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
      `}</style>
    </div>
  )
}

/* ─── Chat message bubble ─── */
function MessageBubble({ role, text, action, onNavigate }) {
  const isAgent = role === 'agent'
  return (
    <div style={{
      display: 'flex',
      justifyContent: isAgent ? 'flex-start' : 'flex-end',
      marginBottom: 10,
      animation: 'slideIn 0.25s ease',
    }}>
      {isAgent && (
        <div style={{
          width: 30, height: 30, borderRadius: '50%',
          background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, marginRight: 8, flexShrink: 0, alignSelf: 'flex-end',
        }}>🤖</div>
      )}
      <div style={{ maxWidth: '78%' }}>
        <div style={{
          background: isAgent
            ? 'rgba(255,255,255,0.07)'
            : `linear-gradient(135deg, ${GOLD}CC, ${GOLD_L}CC)`,
          color: isAgent ? '#E5E7EB' : '#0A0A0F',
          padding: '10px 14px',
          borderRadius: isAgent ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
          fontSize: 13.5,
          lineHeight: 1.65,
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          backdropFilter: 'blur(8px)',
          border: isAgent ? '1px solid rgba(255,255,255,0.08)' : 'none',
        }}>
          {text}
        </div>
        {/* Navigate action button inside message */}
        {action?.type === 'offer_navigate' && (
          <button
            onClick={() => onNavigate && onNavigate(action.path)}
            style={{
              marginTop: 6,
              background: 'transparent',
              border: `1px solid ${GOLD}66`,
              color: GOLD,
              padding: '5px 12px', borderRadius: 100,
              fontSize: 12, cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontWeight: 600, transition: 'all 0.2s',
            }}
            onMouseOver={e => { e.target.style.background = GOLD + '22' }}
            onMouseOut={e => { e.target.style.background = 'transparent' }}
          >
            {action.label || 'Go there →'}
          </button>
        )}
      </div>
      <style>{`
        @keyframes slideIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }
      `}</style>
    </div>
  )
}

/* ─── Text input row ─── */
function TextInput({ onSubmit, disabled }) {
  const [val, setVal] = useState('')
  const submit = () => {
    if (val.trim()) { onSubmit(val); setVal('') }
  }
  return (
    <div style={{ display: 'flex', gap: 8, padding: '10px 16px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <input
        value={val}
        onChange={e => setVal(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && submit()}
        placeholder="Or type your question..."
        disabled={disabled}
        style={{
          flex: 1, background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 8, padding: '8px 12px',
          color: '#fff', fontSize: 13,
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          outline: 'none',
        }}
      />
      <button
        onClick={submit}
        disabled={disabled || !val.trim()}
        style={{
          background: GOLD, color: '#0A0A0F',
          border: 'none', borderRadius: 8,
          padding: '8px 14px', fontSize: 14,
          cursor: 'pointer', fontWeight: 700,
          opacity: !val.trim() ? 0.5 : 1,
          transition: 'opacity 0.2s',
        }}
      >→</button>
    </div>
  )
}

/* ════════════════════════════════════════════════
   MAIN VOICE AGENT COMPONENT
   ════════════════════════════════════════════════ */
export default function VoiceAgent() {
  const navigate    = useNavigate()
  const messagesRef = useRef(null)

  const {
    open, listening, speaking, transcript, status,
    messages, pendingAction, supported,
    openAgent, closeAgent, startListening, stopListening,
    submitText, confirmNavigate,
  } = useVoiceAgent({ onNavigate: (path) => navigate(path) })

  // Auto-scroll messages
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [messages])

  /* ── Floating trigger button (always visible) ── */
  const TriggerButton = (
    <button
      onClick={openAgent}
      aria-label="Open Voice Assistant"
      title="🎤 Voice Guide — Click to chat"
      style={{
        position: 'fixed',
        bottom: 174,
        right: 22,
        zIndex: 950,
        width: 52, height: 52,
        borderRadius: '50%',
        border: `2px solid ${GOLD}`,
        background: `linear-gradient(135deg, ${INK}, #1A1A2E)`,
        color: GOLD,
        fontSize: 22,
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 4px 24px rgba(201,168,76,0.35), 0 0 0 0 rgba(201,168,76,0.3)`,
        animation: 'triggerPulse 3s ease-in-out infinite',
        transition: 'transform 0.2s',
      }}
      onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.12)' }}
      onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)' }}
    >
      🎙️
      <style>{`
        @keyframes triggerPulse {
          0%,100% { box-shadow: 0 4px 24px rgba(201,168,76,0.35), 0 0 0 0 rgba(201,168,76,0.3); }
          50%      { box-shadow: 0 4px 24px rgba(201,168,76,0.5), 0 0 0 10px rgba(201,168,76,0); }
        }
      `}</style>
    </button>
  )

  if (!open) return TriggerButton

  /* ── Full agent panel ── */
  return (
    <>
      {TriggerButton}

      {/* Backdrop */}
      <div
        onClick={closeAgent}
        style={{
          position: 'fixed', inset: 0, zIndex: 1099,
          background: 'rgba(0,0,0,0.45)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Agent Panel */}
      <div
        style={{
          position: 'fixed',
          bottom: 0, right: 0,
          width: '100%', maxWidth: 420,
          height: '100%', maxHeight: 640,
          zIndex: 1100,
          background: GLASS,
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          borderRadius: '20px 20px 0 0',
          border: `1px solid rgba(201,168,76,0.18)`,
          borderBottom: 'none',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          animation: 'panelSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1)',
          boxShadow: '0 -16px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.08)',
        }}
      >
        {/* ── Header ── */}
        <div style={{
          padding: '16px 20px 12px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 12,
          background: 'linear-gradient(180deg, rgba(201,168,76,0.06) 0%, transparent 100%)',
        }}>
          {/* Agent avatar */}
          <div style={{
            width: 44, height: 44, borderRadius: '50%',
            background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, flexShrink: 0,
            boxShadow: `0 0 16px rgba(201,168,76,0.4)`,
          }}>🤖</div>

          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: 'Bricolage Grotesque, sans-serif',
              fontWeight: 800, fontSize: 15, color: '#fff',
              letterSpacing: '-0.01em',
            }}>
              CryptoEdge Voice Guide
            </div>
            <StatusDot status={status} />
          </div>

          {/* Waveform */}
          <Waveform active={listening || speaking} color={listening ? '#EF4444' : GOLD} />

          {/* Close */}
          <button
            onClick={closeAgent}
            aria-label="Close"
            style={{
              background: 'rgba(255,255,255,0.08)', border: 'none',
              color: '#9CA3AF', width: 30, height: 30,
              borderRadius: '50%', cursor: 'pointer',
              fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)' }}
            onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
          >✕</button>
        </div>

        {/* ── Browser support warning ── */}
        {!supported && (
          <div style={{
            padding: '10px 18px',
            background: 'rgba(239,68,68,0.1)',
            borderBottom: '1px solid rgba(239,68,68,0.2)',
          }}>
            <p style={{ fontSize: 12, color: '#FCA5A5', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              ⚠️ Voice recognition not supported in this browser. Use Chrome or Edge for full voice features. You can still type your questions below.
            </p>
          </div>
        )}

        {/* ── Messages ── */}
        <div
          ref={messagesRef}
          style={{
            flex: 1, overflowY: 'auto',
            padding: '16px 16px 8px',
            display: 'flex', flexDirection: 'column',
          }}
        >
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: '20px 16px', color: 'rgba(156,163,175,0.7)' }}>
              <div style={{ fontSize: 36, marginBottom: 10 }}>🎙️</div>
              <p style={{ fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1.6 }}>
                Press the microphone and ask me anything about crypto, business, e-books, or marketing!
              </p>
            </div>
          )}
          {messages.map(msg => (
            <MessageBubble
              key={msg.id}
              role={msg.role}
              text={msg.text}
              action={msg.action}
              onNavigate={(path) => navigate(path)}
            />
          ))}

          {/* Live transcript */}
          {transcript && (
            <div style={{
              textAlign: 'right', padding: '4px 8px',
              color: 'rgba(201,168,76,0.7)',
              fontSize: 12, fontStyle: 'italic',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}>
              🎤 "{transcript}"
            </div>
          )}
        </div>

        {/* ── Quick Suggestions ── */}
        {messages.length <= 2 && (
          <div style={{
            padding: '8px 14px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            overflowX: 'auto',
          }}>
            <p style={{ fontSize: 11, color: '#4B5563', marginBottom: 7, fontFamily: 'Plus Jakarta Sans, sans-serif', letterSpacing: 0.5 }}>
              QUICK QUESTIONS
            </p>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'nowrap', overflowX: 'auto', paddingBottom: 4 }}>
              {QUICK_SUGGESTIONS.map(s => (
                <button
                  key={s.query}
                  onClick={() => submitText(s.query)}
                  style={{
                    flexShrink: 0,
                    background: 'rgba(201,168,76,0.08)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    color: GOLD_L,
                    padding: '5px 12px', borderRadius: 100,
                    fontSize: 12, cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontWeight: 500, whiteSpace: 'nowrap',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.background = 'rgba(201,168,76,0.18)'
                    e.currentTarget.style.borderColor = GOLD
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.background = 'rgba(201,168,76,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Pending navigation confirm ── */}
        {pendingAction?.type === 'offer_navigate' && (
          <div style={{
            padding: '8px 16px',
            background: 'rgba(201,168,76,0.06)',
            borderTop: '1px solid rgba(201,168,76,0.12)',
            display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <button
              onClick={confirmNavigate}
              style={{
                flex: 1, background: GOLD, color: '#0A0A0F',
                border: 'none', borderRadius: 8,
                padding: '9px 16px', fontSize: 13,
                cursor: 'pointer', fontWeight: 800,
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              Yes, take me there →
            </button>
            <button
              onClick={() => submitText('no thanks')}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#9CA3AF', borderRadius: 8,
                padding: '9px 14px', fontSize: 12,
                cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              No thanks
            </button>
          </div>
        )}

        {/* ── Mic + Text input row ── */}
        <div style={{
          padding: '14px 20px 20px',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(0,0,0,0.2)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            {/* Mic button */}
            <MicButton
              listening={listening}
              speaking={speaking}
              disabled={!supported}
              onClick={listening ? stopListening : startListening}
            />

            {/* Status text */}
            <div style={{ flex: 1 }}>
              {listening ? (
                <p style={{ color: '#EF4444', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>
                  🔴 Listening — speak now
                </p>
              ) : speaking ? (
                <p style={{ color: '#10B981', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>
                  🔊 Agent is speaking...
                </p>
              ) : (
                <p style={{ color: '#6B7280', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  Tap the mic and ask a question
                </p>
              )}
            </div>
          </div>

          {/* Text input */}
          <div style={{ display: 'flex', gap: 8 }}>
            <TextInput onSubmit={submitText} disabled={listening || speaking} />
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{ padding: '6px 20px 10px', textAlign: 'center' }}>
          <p style={{ fontSize: 10, color: '#374151', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            🔒 Voice processed locally · No data sent to servers
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes panelSlideUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        /* Custom scrollbar inside agent */
        .voice-messages::-webkit-scrollbar { width: 4px; }
        .voice-messages::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.3); border-radius: 2px; }
      `}</style>
    </>
  )
}
