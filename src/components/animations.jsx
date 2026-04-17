import { useEffect, useRef, useState } from 'react'

/* ── Scroll Reveal Hook ── */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

/* ── Reveal Wrapper Component ── */
export function Reveal({ children, className = 'reveal', delay = 0, style = {} }) {
  const [ref, visible] = useReveal()
  return (
    <div
      ref={ref}
      className={`${className} ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  )
}

/* ── 3D Floating Particles ── */
export function Particles({ count = 10 }) {
  return (
    <div className="particles-container">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="particle" />
      ))}
    </div>
  )
}

/* ── Orbit Rings ── */
export function OrbitRings({ centered = true }) {
  return (
    <div style={{
      position: 'absolute',
      top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      zIndex: 0,
    }}>
      {[1, 2, 3].map(i => (
        <div key={i} className="orbit-ring" style={{
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          position: 'absolute',
        }} />
      ))}
    </div>
  )
}

/* ── Animated Counter ── */
export function AnimatedNumber({ target, suffix = '', duration = 1500 }) {
  const [ref, visible] = useReveal()
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!visible || started) return
    setStarted(true)
    const startTime = performance.now()
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, started, target, duration])

  return <span ref={ref} className="count-up">{count.toLocaleString()}{suffix}</span>
}

/* ── Scroll Progress Bar ── */
export function ScrollProgress() {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const handler = () => {
      const el = document.documentElement
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setWidth(Math.min(pct, 100))
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return <div className="scroll-progress" style={{ width: `${width}%` }} />
}

/* ── Typewriter Effect ── */
export function Typewriter({ words, speed = 80, pause = 2000 }) {
  const [display, setDisplay] = useState('')
  const [wIdx, setWIdx] = useState(0)
  const [cIdx, setCIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wIdx]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(word.slice(0, cIdx + 1))
        if (cIdx + 1 === word.length) {
          setTimeout(() => setDeleting(true), pause)
        } else {
          setCIdx(c => c + 1)
        }
      } else {
        setDisplay(word.slice(0, cIdx - 1))
        if (cIdx - 1 === 0) {
          setDeleting(false)
          setWIdx(i => (i + 1) % words.length)
          setCIdx(0)
        } else {
          setCIdx(c => c - 1)
        }
      }
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [cIdx, deleting, wIdx, words, speed, pause])

  return <span className="typing-cursor">{display}</span>
}

/* ── 3D Card Wrapper ── */
export function Card3D({ children, dark = false, className = '', style = {} }) {
  const ref = useRef(null)
  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(8px) scale(1.02)`
  }
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(600px) rotateY(0) rotateX(0) translateZ(0) scale(1)'
  }
  return (
    <div
      ref={ref}
      className={`${dark ? 'card-3d-dark' : 'card-3d'} ${className}`}
      style={{ transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s', ...style }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  )
}

/* ── Gold Divider ── */
export function GoldDivider({ dark = false }) {
  return <div className={`gold-divider ${dark ? 'gold-divider-dark' : ''}`} />
}
