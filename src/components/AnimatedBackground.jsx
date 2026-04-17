import { useEffect, useRef, useState } from 'react'

/*
 ┌─────────────────────────────────────────────────────────────────┐
 │  AnimatedBackground — CryptoEdge Premium                        │
 │                                                                  │
 │  Pure Canvas WebGL-feel 3D animated background.                  │
 │  Zero external dependencies. ~4KB. 60fps on mobile.             │
 │                                                                  │
 │  Features:                                                       │
 │   • Neural network node graph (3D depth simulation)             │
 │   • Floating gradient orbs (multi-layer parallax)               │
 │   • Star field with z-depth                                      │
 │   • Scroll parallax effect                                       │
 │   • Mouse parallax (subtle tilt)                                 │
 │   • Crypto-dark color palette: #000, deep blue, purple glow     │
 │                                                                  │
 │  Usage:                                                          │
 │   <AnimatedBackground />          — default full hero            │
 │   <AnimatedBackground global />   — fixed, covers whole site     │
 │   <AnimatedBackground variant="stars" />  — lighter version      │
 └─────────────────────────────────────────────────────────────────┘
*/

/* ─── Color palette ─── */
const PALETTE = {
  bg:         '#060611',
  node:       'rgba(201,168,76,',      // gold nodes
  nodeDim:    'rgba(100,80,20,',
  edge:       'rgba(201,168,76,',      // gold connections
  orb1:       'rgba(88,28,235,',       // deep purple
  orb2:       'rgba(30,27,75,',        // navy
  orb3:       'rgba(201,168,76,',      // gold
  orb4:       'rgba(16,5,48,',         // near-black purple
  star:       'rgba(255,255,255,',
}

/* ─── Helpers ─── */
const rnd  = (min, max) => Math.random() * (max - min) + min
const lerp = (a, b, t)  => a + (b - a) * t

/* ─── Node class for network graph ─── */
class Node {
  constructor(W, H) { this.reset(W, H) }
  reset(W, H) {
    this.x  = rnd(0, W)
    this.y  = rnd(0, H)
    this.z  = rnd(0.1, 1)           // depth (1 = near, 0.1 = far)
    this.vx = rnd(-0.3, 0.3) * this.z
    this.vy = rnd(-0.2, 0.2) * this.z
    this.r  = rnd(1.5, 3.5) * this.z
    this.pulse = rnd(0, Math.PI * 2)
    this.pulseSpeed = rnd(0.02, 0.05)
  }
  update(W, H) {
    this.x += this.vx
    this.y += this.vy
    this.pulse += this.pulseSpeed
    if (this.x < -10) this.x = W + 10
    if (this.x > W + 10) this.x = -10
    if (this.y < -10) this.y = H + 10
    if (this.y > H + 10) this.y = -10
  }
  draw(ctx) {
    const pulseFactor = 0.8 + 0.2 * Math.sin(this.pulse)
    const alpha = 0.3 + 0.5 * this.z
    const radius = this.r * pulseFactor

    // Outer glow
    const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, radius * 4)
    grd.addColorStop(0, PALETTE.node + (alpha * 0.6) + ')')
    grd.addColorStop(0.4, PALETTE.node + (alpha * 0.15) + ')')
    grd.addColorStop(1, PALETTE.node + '0)')
    ctx.beginPath()
    ctx.arc(this.x, this.y, radius * 4, 0, Math.PI * 2)
    ctx.fillStyle = grd
    ctx.fill()

    // Core dot
    ctx.beginPath()
    ctx.arc(this.x, this.y, radius, 0, Math.PI * 2)
    ctx.fillStyle = PALETTE.node + alpha + ')'
    ctx.fill()
  }
}

/* ─── Star class ─── */
class Star {
  constructor(W, H) { this.reset(W, H) }
  reset(W, H) {
    this.x     = rnd(0, W)
    this.y     = rnd(0, H)
    this.z     = rnd(0.1, 1)
    this.r     = rnd(0.3, 1.2) * this.z
    this.alpha = rnd(0.1, 0.6) * this.z
    this.twinkleSpeed = rnd(0.01, 0.04)
    this.twinklePhase = rnd(0, Math.PI * 2)
  }
  update() { this.twinklePhase += this.twinkleSpeed }
  draw(ctx) {
    const a = this.alpha * (0.5 + 0.5 * Math.sin(this.twinklePhase))
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
    ctx.fillStyle = PALETTE.star + a + ')'
    ctx.fill()
  }
}

/* ─── Orb class (large gradient blobs) ─── */
class Orb {
  constructor(W, H, idx) {
    this.W = W; this.H = H; this.idx = idx
    const colors = [PALETTE.orb1, PALETTE.orb2, PALETTE.orb3, PALETTE.orb4]
    this.color = colors[idx % colors.length]
    this.reset()
  }
  reset() {
    this.x   = rnd(0.1, 0.9) * this.W
    this.y   = rnd(0.1, 0.9) * this.H
    this.r   = rnd(0.2, 0.45) * Math.min(this.W, this.H)
    this.vx  = rnd(-0.08, 0.08)
    this.vy  = rnd(-0.06, 0.06)
    this.phase = rnd(0, Math.PI * 2)
    this.phaseSpeed = rnd(0.003, 0.008)
    this.maxAlpha = rnd(0.08, 0.18)
  }
  update() {
    this.x += this.vx + Math.sin(this.phase * 0.7) * 0.15
    this.y += this.vy + Math.cos(this.phase * 0.5) * 0.12
    this.phase += this.phaseSpeed
    if (this.x < -this.r)       this.x = this.W + this.r
    if (this.x > this.W + this.r) this.x = -this.r
    if (this.y < -this.r)       this.y = this.H + this.r
    if (this.y > this.H + this.r) this.y = -this.r
  }
  draw(ctx) {
    const alpha = this.maxAlpha * (0.7 + 0.3 * Math.sin(this.phase))
    const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r)
    grd.addColorStop(0,   this.color + alpha + ')')
    grd.addColorStop(0.5, this.color + (alpha * 0.4) + ')')
    grd.addColorStop(1,   this.color + '0)')
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
    ctx.fillStyle = grd
    ctx.fill()
  }
}

/* ─── Main component ─── */
export default function AnimatedBackground({
  global    = false,   // if true, fixed position covering entire viewport
  variant   = 'full',  // 'full' | 'stars' | 'minimal'
  overlay   = true,    // dark overlay so content stays readable
  zIndex    = 0,
}) {
  const canvasRef   = useRef(null)
  const frameRef    = useRef(null)
  const mouseRef    = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const scrollRef   = useRef(0)
  const stateRef    = useRef({ nodes: [], stars: [], orbs: [], frame: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })

    /* ── Setup ── */
    const setup = () => {
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      canvas.width  = W
      canvas.height = H
      const s = stateRef.current
      const nodeCount  = variant === 'minimal' ? 20 : variant === 'stars' ? 30 : 55
      const starCount  = variant === 'minimal' ? 40 : 120
      const orbCount   = variant === 'minimal' ?  2 : variant === 'stars' ?  3 :  5
      s.nodes = Array.from({ length: nodeCount }, () => new Node(W, H))
      s.stars = Array.from({ length: starCount  }, () => new Star(W, H))
      s.orbs  = Array.from({ length: orbCount   }, (_, i) => new Orb(W, H, i))
    }

    /* ── Draw edges between nearby nodes ── */
    const drawEdges = (ctx, nodes) => {
      const maxDist = 160
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx   = nodes[i].x - nodes[j].x
          const dy   = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.25 * Math.min(nodes[i].z, nodes[j].z)
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = PALETTE.edge + alpha + ')'
            ctx.lineWidth   = 0.8 * Math.min(nodes[i].z, nodes[j].z)
            ctx.stroke()
          }
        }
      }
    }

    /* ── Main animation loop ── */
    const animate = () => {
      const W = canvas.width
      const H = canvas.height
      const s = stateRef.current
      s.frame++

      /* Smooth mouse */
      mouseRef.current.x = lerp(mouseRef.current.x, mouseRef.current.tx, 0.04)
      mouseRef.current.y = lerp(mouseRef.current.y, mouseRef.current.ty, 0.04)
      const mx = (mouseRef.current.x / W - 0.5) * 12   // max 12px tilt
      const my = (mouseRef.current.y / H - 0.5) * 8

      /* Scroll parallax offset */
      const scrollOff = scrollRef.current * 0.15

      /* Clear */
      ctx.clearRect(0, 0, W, H)

      /* Background fill */
      ctx.fillStyle = PALETTE.bg
      ctx.fillRect(0, 0, W, H)

      /* Save + apply parallax transform */
      ctx.save()
      ctx.translate(mx, my - scrollOff * 0.3)

      /* Draw orbs (back layer) */
      s.orbs.forEach(o => { o.update(); o.draw(ctx) })

      ctx.restore()

      /* Stars layer (slight parallax) */
      ctx.save()
      ctx.translate(mx * 0.3, my * 0.3 - scrollOff * 0.1)
      s.stars.forEach(st => { st.update(); st.draw(ctx) })
      ctx.restore()

      /* Nodes + edges layer (front parallax) */
      if (variant !== 'stars') {
        ctx.save()
        ctx.translate(mx * 0.6, my * 0.6 - scrollOff * 0.5)
        drawEdges(ctx, s.nodes)
        s.nodes.forEach(n => { n.update(W, H); n.draw(ctx) })
        ctx.restore()
      }

      /* Scan-line effect (subtle) */
      if (variant === 'full') {
        ctx.fillStyle = 'rgba(0,0,0,0.025)'
        for (let y = 0; y < H; y += 4) {
          ctx.fillRect(0, y, W, 1)
        }
      }

      frameRef.current = requestAnimationFrame(animate)
    }

    /* ── Event listeners ── */
    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.tx = e.clientX - rect.left
      mouseRef.current.ty = e.clientY - rect.top
    }
    const onScroll = () => {
      scrollRef.current = window.scrollY
    }
    const onResize = () => {
      setup()
    }

    setup()
    animate()

    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('scroll',    onScroll, { passive: true })
    window.addEventListener('resize',    onResize)

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll',    onScroll)
      window.removeEventListener('resize',    onResize)
    }
  }, [variant])

  const posStyle = global
    ? { position: 'fixed',    top: 0, left: 0, width: '100vw', height: '100vh' }
    : { position: 'absolute', top: 0, left: 0, width: '100%',  height: '100%' }

  return (
    <>
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          ...posStyle,
          zIndex,
          display: 'block',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      {/* Content overlay — keeps text readable */}
      {overlay && (
        <div
          aria-hidden="true"
          style={{
            ...posStyle,
            zIndex: zIndex + 1,
            pointerEvents: 'none',
            background: [
              'linear-gradient(180deg,',
              '  rgba(6,6,17,0.55) 0%,',
              '  rgba(6,6,17,0.30) 40%,',
              '  rgba(6,6,17,0.55) 100%',
              ')',
            ].join(''),
          }}
        />
      )}
    </>
  )
}

/* ─── Lightweight static version (for non-hero sections) ─── */
export function StaticGlow({ color = 'gold', size = 600, opacity = 0.07, style = {} }) {
  const colorMap = {
    gold:   'rgba(201,168,76,',
    purple: 'rgba(88,28,235,',
    blue:   'rgba(59,130,246,',
    green:  'rgba(16,185,129,',
  }
  const c = colorMap[color] || colorMap.gold
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        borderRadius: '50%',
        width: size,
        height: size,
        background: `radial-gradient(circle, ${c + opacity}), ${c}0) 70%)`,
        pointerEvents: 'none',
        ...style,
      }}
    />
  )
}
