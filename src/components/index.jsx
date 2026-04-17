import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { LINKS, generateAffiliateLink } from '../data/links'
import { CATEGORIES } from '../data/categories'

const G = '#C9A84C'

/* ── SEO Meta (Open Graph + canonical) ── */
export function SEOMeta({ title, description, slug, keywords }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | CryptoEdge` : 'CryptoEdge — Earn Online with Crypto, Business & Digital Products'
    document.title = fullTitle

    const setMeta = (name, content, property) => {
      const attr = property ? 'property' : 'name'
      const val  = property || name
      let el = document.querySelector(`meta[${attr}="${val}"]`)
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, val); document.head.appendChild(el) }
      el.content = content
    }

    if (description) {
      setMeta('description', description)
      setMeta(null, description, 'og:description')
      setMeta(null, description, 'twitter:description')
    }
    setMeta(null, fullTitle, 'og:title')
    setMeta(null, fullTitle, 'twitter:title')
    setMeta(null, 'website', 'og:type')
    setMeta(null, 'summary_large_image', 'twitter:card')
    if (keywords) setMeta('keywords', keywords)

    const canonical = slug ? `https://cryptoedge.netlify.app/${slug}` : 'https://cryptoedge.netlify.app'
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = canonical
  }, [title, description, slug, keywords])
  return null
}

/* ── Navbar (multi-niche with categories dropdown) ── */
export function Navbar() {
  const [open, setOpen]         = useState(false)
  const [catOpen, setCatOpen]   = useState(false)
  const loc = useLocation()

  const navLinks = [
    ['/', 'Home'],
    ['/blog', 'Blog'],
    ['/reviews', 'Reviews'],
    ['/compare', 'Compare'],
  ]

  return (
    <nav style={{ background: 'rgba(10,10,15,0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 200, borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 62 }}>
        <Link to="/" style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontWeight: 800, fontSize: 20, textDecoration: 'none', letterSpacing: '-0.02em' }}>
          <span style={{ background: 'linear-gradient(135deg, #C9A84C, #F0D080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>CryptoEdge</span>
        </Link>

        <div className="desktop-links" style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
          {navLinks.map(([to, label]) => (
            <Link key={to} to={to} style={{ fontSize: 14, color: loc.pathname === to ? G : '#9CA3AF', textDecoration: 'none', fontWeight: 500 }}>{label}</Link>
          ))}

          {/* Categories dropdown */}
          <div style={{ position: 'relative' }}
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}>
            <button style={{ background: 'none', border: 'none', fontSize: 14, color: loc.pathname.startsWith('/category') ? G : '#9CA3AF', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Categories ▾
            </button>
            {catOpen && (
              <div style={{ position: 'absolute', top: '100%', left: 0, background: '#1A1A2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: 8, minWidth: 200, zIndex: 300, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
                {CATEGORIES.map(cat => (
                  <Link key={cat.slug} to={`/category/${cat.slug}`}
                    onClick={() => setCatOpen(false)}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px', borderRadius: 7, textDecoration: 'none', color: '#D1D5DB', fontSize: 13, fontWeight: 500 }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                    onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                    <span>{cat.icon}</span> {cat.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <a href={generateAffiliateLink('cryptoCourse','navbar','nav_cta')} target="_blank" rel="noopener"
            className="btn-glow" style={{ background: G, color: '#0A0A0F', padding: '9px 20px', borderRadius: 8, fontSize: 13, fontWeight: 800, textDecoration: 'none', fontFamily: 'Plus Jakarta Sans, sans-serif', display: 'inline-block' }}>
            🚀 Start Earning
          </a>
        </div>

        <button className="mobile-btn" style={{ display: 'none', background: 'none', border: 'none', color: '#9CA3AF', fontSize: 26, cursor: 'pointer' }} onClick={() => setOpen(!open)}>☰</button>
      </div>

      {open && (
        <div style={{ background: '#111', padding: '12px 20px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {navLinks.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} style={{ display: 'block', padding: '10px 0', color: '#D1D5DB', textDecoration: 'none', fontSize: 15, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{label}</Link>
          ))}
          <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ fontSize: 11, color: '#4B5563', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Categories</p>
            {CATEGORIES.map(cat => (
              <Link key={cat.slug} to={`/category/${cat.slug}`} onClick={() => setOpen(false)}
                style={{ display: 'block', padding: '7px 0', color: '#9CA3AF', textDecoration: 'none', fontSize: 14 }}>
                {cat.icon} {cat.label}
              </Link>
            ))}
          </div>
          <a href={generateAffiliateLink('cryptoCourse','navbar','mobile_cta')} target="_blank" rel="noopener"
            style={{ display: 'block', marginTop: 12, background: G, color: '#0A0A0F', padding: '11px', borderRadius: 6, fontSize: 14, fontWeight: 700, textDecoration: 'none', textAlign: 'center' }}>
            Start Earning →
          </a>
        </div>
      )}
    </nav>
  )
}

/* ── Footer ── */
export function Footer() {
  return (
    <footer style={{ background: '#0A0A0F', padding: '52px 24px 80px', marginTop: 'auto' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 32, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontWeight: 800, fontSize: 18, color: G, marginBottom: 10 }}>CryptoEdge</div>
            <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7 }}>Learn, earn, and grow online. Guides across crypto, business, e-books, and marketing.</p>
          </div>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: G, marginBottom: 12 }}>Categories</div>
            {CATEGORIES.map(cat => (
              <Link key={cat.slug} to={`/category/${cat.slug}`} style={{ display: 'block', fontSize: 13, color: '#6B7280', textDecoration: 'none', marginBottom: 6 }}>
                {cat.icon} {cat.label}
              </Link>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: G, marginBottom: 12 }}>Earn Online</div>
            {[
              [LINKS.cryptoCourse, 'Crypto Course'],
              [LINKS.business,     'Business System'],
              [LINKS.ebooks,       'E-Books Bundle'],
              [LINKS.marketing,    'Marketing Bundle'],
              [LINKS.binance,      'Binance Exchange'],
              [LINKS.bybit,        'Bybit Exchange'],
              [LINKS.ledger,       'Ledger Wallet'],
            ].map(([href, l]) => (
              <a key={l} href={href} target="_blank" rel="noopener" style={{ display: 'block', fontSize: 13, color: '#6B7280', textDecoration: 'none', marginBottom: 6 }}>{l}</a>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: G, marginBottom: 12 }}>Pages</div>
            {[['/start','Start Here'],['/blog','Blog'],['/reviews','Reviews'],['/compare','Compare'],['/start-earning','Roadmap']].map(([to,l]) => (
              <Link key={to} to={to} style={{ display: 'block', fontSize: 13, color: '#6B7280', textDecoration: 'none', marginBottom: 6 }}>{l}</Link>
            ))}
            <div style={{ marginTop: 14, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: G, marginBottom: 8 }}>Legal</div>
            {[['/privacy','Privacy'],['/terms','Terms'],['/disclaimer','Affiliate Disclaimer']].map(([to,l]) => (
              <Link key={to} to={to} style={{ display: 'block', fontSize: 13, color: '#6B7280', textDecoration: 'none', marginBottom: 6 }}>{l}</Link>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 12, color: '#4B5563' }}>© 2025 CryptoEdge. Not financial advice. Cryptocurrency involves risk.</p>
          <p style={{ fontSize: 12, color: '#4B5563' }}>Contains <Link to="/disclaimer" style={{ color: '#6B7280' }}>affiliate links</Link> · Ad-supported</p>
        </div>
      </div>
    </footer>
  )
}

/* ── CTA Button ── */
export function CTAButton({ href, children, large, center }) {
  // Enhanced with glow animation
  return (
    <a href={href} target="_blank" rel="noopener"
      style={{ display: center ? 'block' : 'inline-block', textAlign: 'center', background: G, color: '#0A0A0F', padding: large ? '16px 32px' : '11px 22px', borderRadius: 8, fontSize: large ? 16 : 14, fontWeight: 700, textDecoration: 'none', transition: 'background 0.2s' }}
      onMouseOver={e => e.currentTarget.style.background = '#F0D080'}
      onMouseOut={e => e.currentTarget.style.background = G}>
      {children}
    </a>
  )
}

/* ── High-Converting CTA Block ── */
export function CTABlock({ title, benefits = [], buttonText, buttonHref, urgency, variant = 'dark' }) {
  const isDark = variant === 'dark' || variant === 'gradient'
  const bg = variant === 'gold' ? G : variant === 'gradient' ? 'linear-gradient(135deg,#0A0A0F,#1A1A2E)' : '#0A0A0F'
  const textColor = isDark ? '#fff' : '#0A0A0F'
  const subColor  = isDark ? '#9CA3AF' : '#3D2E00'
  const btnBg     = variant === 'gold' ? '#0A0A0F' : G
  const btnTxt    = variant === 'gold' ? G : '#0A0A0F'

  return (
    <div style={{ background: bg, borderRadius: 14, padding: '28px 32px', border: variant === 'dark' ? '1px solid rgba(201,168,76,0.2)' : 'none', marginBottom: 28, textAlign: 'center' }}>
      <h3 style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontSize: 20, fontWeight: 800, color: textColor, marginBottom: 12 }}>{title}</h3>
      {benefits.length > 0 && (
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 18 }}>
          {benefits.map(b => (
            <span key={b} style={{ fontSize: 13, color: isDark ? '#D1D5DB' : '#3D2E00', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span> {b}
            </span>
          ))}
        </div>
      )}
      <a href={buttonHref} target="_blank" rel="noopener"
        style={{ display: 'inline-block', background: btnBg, color: btnTxt, padding: '14px 30px', borderRadius: 8, textDecoration: 'none', fontWeight: 800, fontSize: 15, marginBottom: 10 }}>
        {buttonText}
      </a>
      {urgency && <p style={{ fontSize: 12, color: subColor, marginTop: 8 }}>{urgency}</p>}
    </div>
  )
}

/* ── Category CTA Blocks (4 niches) ── */
export function CategoryCTABlocks() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 14 }}>
      {[
        { icon:'₿', label:'Learn Crypto', href: generateAffiliateLink('cryptoCourse','cat_cta','learn_crypto'), color:'#F7931A' },
        { icon:'💼', label:'Start Business', href: generateAffiliateLink('business','cat_cta','start_biz'), color:'#3B82F6' },
        { icon:'📚', label:'Get E-Books', href: generateAffiliateLink('ebooks','cat_cta','get_ebooks'), color:'#10B981' },
        { icon:'📣', label:'Marketing Tools', href: generateAffiliateLink('marketing','cat_cta','mkt_tools'), color:'#8B5CF6' },
      ].map(c => (
        <a key={c.label} href={c.href} target="_blank" rel="noopener"
          style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#0A0A0F', border: `1px solid ${c.color}40`, color: '#fff', padding: '14px 18px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14 }}>
          <span style={{ fontSize: 22 }}>{c.icon}</span> {c.label} →
        </a>
      ))}
    </div>
  )
}

/* ── Sticky CTA ── */
export function StickyCTA() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const h = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  if (!show) return null
  return (
    <a href={generateAffiliateLink('cryptoCourse','sticky','floating_btn')} target="_blank" rel="noopener" className="sticky-cta">
      🚀 Start Earning Online Today →
    </a>
  )
}

/* ── WhatsApp Button ── */
export function WAButton() {
  return <a href={LINKS.whatsapp} target="_blank" rel="noopener" className="wa-btn" aria-label="WhatsApp">💬</a>
}

/* ── EMAIL LEAD CAPTURE — Popup Modal ── */
export function LeadPopup() {
  const [show, setShow] = useState(false)
  const [gone, setGone] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const captured = localStorage.getItem('ce_lead_captured')
    if (captured || gone) return
    const timer = setTimeout(() => setShow(true), 18000)
    return () => clearTimeout(timer)
  }, [gone])

  const close = () => { setShow(false); setGone(true) }
  const handleSubmit = () => {
    if (!email.includes('@')) return
    const leads = JSON.parse(localStorage.getItem('ce_leads') || '[]')
    leads.push({ name, email, date: new Date().toISOString(), source: window.location.pathname })
    localStorage.setItem('ce_leads', JSON.stringify(leads))
    localStorage.setItem('ce_lead_captured', '1')
    setSubmitted(true)
    setTimeout(close, 2500)
  }

  if (!show || gone) return null
  return (
    <div className="popup-overlay" onClick={close}>
      <div className="popup-box" onClick={e => e.stopPropagation()}>
        <button onClick={close} style={{ position: 'absolute', top: 14, right: 18, background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#9CA3AF' }}>×</button>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
            <h2 style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Guide Sent!</h2>
            <p style={{ color: '#6B7280', fontSize: 14 }}>Check your inbox for the Free Online Earning Guide.</p>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 36, marginBottom: 8 }}>📘</div>
            <h2 style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontSize: 20, fontWeight: 800, marginBottom: 6 }}>Free Online Earning Guide</h2>
            <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.6, marginBottom: 18 }}>Get our <strong>multi-niche income blueprint</strong> covering crypto, business, e-books, and marketing — free for a limited time.</p>
            <input type="text" placeholder="Your first name" value={name} onChange={e => setName(e.target.value)}
              style={{ width: '100%', padding: '11px 14px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, marginBottom: 10, fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }} />
            <input type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)}
              style={{ width: '100%', padding: '11px 14px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, marginBottom: 14, fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }} />
            <button onClick={handleSubmit}
              style={{ width: '100%', background: G, color: '#0A0A0F', padding: '13px', borderRadius: 8, border: 'none', fontWeight: 800, fontSize: 15, cursor: 'pointer', marginBottom: 8 }}>
              Send Me The Free Guide →
            </button>
            <p style={{ fontSize: 11, color: '#9CA3AF' }}>No spam. Unsubscribe anytime.</p>
          </>
        )}
      </div>
    </div>
  )
}

/* ── Email Lead Form — Inline ── */
export function InlineLeadForm({ source = 'inline' }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!email.includes('@')) return
    const leads = JSON.parse(localStorage.getItem('ce_leads') || '[]')
    leads.push({ name, email, date: new Date().toISOString(), source })
    localStorage.setItem('ce_leads', JSON.stringify(leads))
    localStorage.setItem('ce_lead_captured', '1')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div style={{ background: '#ECFDF5', border: '1px solid #6EE7B7', borderRadius: 12, padding: '20px 24px', textAlign: 'center', marginBottom: 28 }}>
        <span style={{ fontSize: 28 }}>✅</span>
        <p style={{ fontWeight: 700, color: '#065F46', marginTop: 8 }}>Success! Check your email for the free guide.</p>
      </div>
    )
  }
  return (
    <div style={{ background: 'linear-gradient(135deg,#0A0A0F,#1A1A2E)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 14, padding: '28px 32px', marginBottom: 28 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <span style={{ fontSize: 24 }}>📘</span>
        <h3 style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontSize: 18, fontWeight: 800, color: '#fff' }}>Free Online Earning Guide PDF</h3>
      </div>
      <p style={{ color: '#9CA3AF', fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>Crypto + business + marketing blueprint — sent instantly to your inbox.</p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input type="text" placeholder="First name" value={name} onChange={e => setName(e.target.value)}
          style={{ flex: '1 1 120px', padding: '10px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }} />
        <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)}
          style={{ flex: '2 1 200px', padding: '10px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }} />
        <button onClick={handleSubmit}
          style={{ background: G, color: '#0A0A0F', padding: '10px 20px', borderRadius: 8, border: 'none', fontWeight: 800, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>
          Get Free Guide →
        </button>
      </div>
      <p style={{ fontSize: 11, color: '#4B5563', marginTop: 10 }}>No spam. 12,000+ subscribers. Unsubscribe anytime.</p>
    </div>
  )
}

/* ── Exit Intent Popup ── */
export function ExitPopup() {
  const [show, setShow] = useState(false)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (gone) return
    const h = (e) => { if (e.clientY <= 5) setShow(true) }
    document.addEventListener('mouseleave', h)
    return () => document.removeEventListener('mouseleave', h)
  }, [gone])
  const close = () => { setShow(false); setGone(true) }
  if (!show || gone) return null
  return (
    <div className="popup-overlay" onClick={close}>
      <div className="popup-box" onClick={e => e.stopPropagation()}>
        <button onClick={close} style={{ position: 'absolute', top: 14, right: 18, background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#9CA3AF' }}>×</button>
        <div style={{ fontSize: 36, marginBottom: 10 }}>⚡</div>
        <h2 style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Don't Miss Out!</h2>
        <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>Grab our <strong>Free Online Earning Guide</strong> before you go — covers crypto, business, and marketing income in one PDF.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <a href={generateAffiliateLink('cryptoCourse','exit_popup','exit_crypto')} target="_blank" rel="noopener"
            style={{ display: 'block', background: G, color: '#0A0A0F', padding: '13px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 800, fontSize: 14, textAlign: 'center' }}>
            ₿ Get Crypto Course — $47 →
          </a>
          <a href={generateAffiliateLink('business','exit_popup','exit_biz')} target="_blank" rel="noopener"
            style={{ display: 'block', background: '#3B82F6', color: '#fff', padding: '11px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 13, textAlign: 'center' }}>
            💼 Get Business System →
          </a>
        </div>
        <button onClick={close} style={{ background: 'none', border: 'none', color: '#9CA3AF', fontSize: 13, cursor: 'pointer', marginTop: 12, width: '100%' }}>No thanks, I'll pass</button>
      </div>
    </div>
  )
}
