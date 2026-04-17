import { Link } from 'react-router-dom'
import { SEOMeta, CTAButton, CTABlock, InlineLeadForm } from '../components'
import { LINKS, generateAffiliateLink } from '../data/links'
import { CATEGORIES } from '../data/categories'
import { posts } from '../data/posts'
import { BannerAd } from '../components/AdUnit'
import { Reveal, Card3D, AnimatedNumber, Typewriter, GoldDivider } from '../components/animations'
import AnimatedBackground, { StaticGlow } from '../components/AnimatedBackground'

const G = '#C9A84C'

const NICHE_COLORS = {
  crypto:    { border:'#F7931A', bg:'#FFF8F0', text:'#92400E', glow:'rgba(247,147,26,0.12)' },
  business:  { border:'#3B82F6', bg:'#EFF6FF', text:'#1E40AF', glow:'rgba(59,130,246,0.12)' },
  ebooks:    { border:'#10B981', bg:'#ECFDF5', text:'#065F46', glow:'rgba(16,185,129,0.12)' },
  marketing: { border:'#8B5CF6', bg:'#F5F3FF', text:'#5B21B6', glow:'rgba(139,92,246,0.12)' },
}

const earningMethods = [
  { label:'Crypto Investing', return:'High',   risk:'Med', time:'Days to start',    link:generateAffiliateLink('cryptoCourse','home','compare_crypto'), cta:'Start →' },
  { label:'Online Business',  return:'High',   risk:'Low', time:'Weeks to revenue', link:generateAffiliateLink('business','home','compare_biz'),    cta:'Start →' },
  { label:'Digital Products', return:'Med',    risk:'Low', time:'Hours to set up',  link:generateAffiliateLink('ebooks','home','compare_ebooks'),   cta:'Start →' },
  { label:'Marketing & Aff.', return:'V.High', risk:'Low', time:'Months to scale',  link:generateAffiliateLink('marketing','home','compare_mkt'),   cta:'Start →' },
]

export default function Home() {
  const featured = posts.slice(0, 6)

  return (
    <>
      <SEOMeta
        title="Start Making Money Online — Crypto, Business & Digital Products"
        description="Your complete guide to earning online in 2025. Crypto learning, online business, e-books, and digital marketing — beginner-friendly guides and honest platform reviews."
        slug=""
        keywords="make money online 2025, crypto for beginners, online business ideas, affiliate marketing guide, digital products income"
      />

      {/* ══════════════════════════════════════════
          HERO — WebGL Canvas Animated Background
      ══════════════════════════════════════════ */}
      <section
        className="hero-section"
        style={{
          padding: '110px 24px 120px',
          textAlign: 'center',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* 🎨 THE ANIMATED BACKGROUND — Canvas WebGL-feel */}
        <AnimatedBackground variant="full" overlay={true} zIndex={0} />

        {/* Content sits above canvas (z-index 2 = above overlay at 1) */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 880, margin: '0 auto', width: '100%' }}>

          {/* Floating badge */}
          <div
            className="float-badge"
            style={{
              display: 'inline-block',
              background: 'rgba(201,168,76,0.10)',
              border: '1px solid rgba(201,168,76,0.32)',
              color: '#F0D080',
              fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
              padding: '7px 22px', borderRadius: 100, marginBottom: 32,
              backdropFilter: 'blur(12px)',
            }}
          >
            ✦ Free guides · Honest reviews · Multiple income streams
          </div>

          {/* Main headline */}
          <h1
            style={{
              fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif',
              fontSize: 'clamp(34px, 7vw, 72px)',
              fontWeight: 800,
              color: '#fff',
              lineHeight: 1.04,
              marginBottom: 26,
              letterSpacing: '-0.035em',
              textShadow: '0 2px 40px rgba(0,0,0,0.4)',
            }}
          >
            Start Making Money<br />
            <span className="gradient-text">With Crypto & Digital</span><br />
            <span style={{ color: '#fff' }}>Products Today</span>
          </h1>

          {/* Typewriter subtitle */}
          <p
            style={{
              fontSize: 'clamp(15px, 2.2vw, 20px)',
              color: 'rgba(200,200,220,0.9)',
              lineHeight: 1.72,
              marginBottom: 44,
              maxWidth: 640,
              margin: '0 auto 44px',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              textShadow: '0 1px 12px rgba(0,0,0,0.3)',
            }}
          >
            Learn how to earn with{' '}
            <strong style={{ color: G }}>
              <Typewriter
                words={['Cryptocurrency', 'Online Business', 'Digital Products', 'Affiliate Marketing']}
                speed={70}
                pause={2400}
              />
            </strong>
            {' '}— beginner-friendly guides and proven systems.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            <a
              href={generateAffiliateLink('cryptoCourse', 'home', 'hero_primary')}
              target="_blank" rel="noopener"
              className="btn-glow"
              style={{
                background: G, color: '#0A0A0F',
                padding: '16px 34px', borderRadius: 10,
                fontWeight: 800, textDecoration: 'none', fontSize: 16,
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              🚀 Get Crypto Course — $47
            </a>
            <Link
              to="/blog"
              style={{
                background: 'rgba(255,255,255,0.07)',
                backdropFilter: 'blur(12px)',
                color: '#D1D5DB',
                padding: '16px 34px', borderRadius: 10,
                fontWeight: 500, textDecoration: 'none', fontSize: 16,
                border: '1px solid rgba(255,255,255,0.14)',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              📖 Read Free Guides
            </Link>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(150,150,170,0.8)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            30-day money-back guarantee · Instant access · 12,000+ students
          </p>

          {/* Animated stats */}
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 68, flexWrap: 'wrap' }}>
            {[
              ['4',     'Income Categories'],
              ['25',    'Free Blog Posts'],
              ['12000', 'Students Guided'],
            ].map(([n, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'Bricolage Grotesque, sans-serif',
                  fontSize: 32, fontWeight: 800, color: G,
                  textShadow: '0 0 24px rgba(201,168,76,0.4)',
                }}>
                  <AnimatedNumber target={parseInt(n)} suffix={n.length > 3 ? '+' : '+'} duration={1800} />
                </div>
                <div style={{ fontSize: 12, color: 'rgba(155,155,175,0.85)', marginTop: 4, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient fade to next section */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
          background: 'linear-gradient(to bottom, transparent, rgba(248,247,243,1))',
          pointerEvents: 'none', zIndex: 3,
        }} />
      </section>

      {/* ── Header Ad ── */}
      <div style={{ background: '#F8F7F3', padding: '10px 24px' }}>
        <BannerAd position="top" />
      </div>

      <GoldDivider />

      {/* ══════════════════════════════════════════
          4 CATEGORY CARDS — 3D Hover + Static Glow
      ══════════════════════════════════════════ */}
      <section style={{ background: '#F8F7F3', padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
        <StaticGlow color="gold" size={500} opacity={0.05} style={{ top: -100, right: -100 }} />

        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>
                ✦ Income Categories
              </p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(26px,4vw,44px)', fontWeight: 800, letterSpacing: '-0.025em' }}>
                Choose your earning path
              </h2>
              <p style={{ fontSize: 15, color: '#6B7280', marginTop: 10, maxWidth: 500, margin: '10px auto 0', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Four proven income streams. Pick what fits your lifestyle and goals.
              </p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(245px,1fr))', gap: 22 }}>
            {CATEGORIES.map((cat, idx) => {
              const nc = NICHE_COLORS[cat.slug] || NICHE_COLORS.crypto
              return (
                <Reveal key={cat.slug} className={`reveal stagger-${idx + 1}`}>
                  <Card3D>
                    <div style={{
                      background: '#fff',
                      border: `1.5px solid ${nc.border}28`,
                      borderRadius: 20, padding: 30,
                      position: 'relative', overflow: 'hidden', height: '100%',
                    }}>
                      {/* Color accent top bar */}
                      <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                        background: `linear-gradient(90deg, ${nc.border}, ${nc.border}55)`,
                        borderRadius: '20px 20px 0 0',
                      }} />
                      {/* Corner decoration */}
                      <div style={{
                        position: 'absolute', top: 0, right: 0,
                        width: 88, height: 88,
                        background: nc.glow,
                        borderRadius: '0 0 0 88px',
                      }} />

                      <div style={{ fontSize: 44, marginBottom: 14 }}>{cat.icon}</div>
                      <h3 style={{
                        fontFamily: 'Bricolage Grotesque, sans-serif',
                        fontSize: 20, fontWeight: 800, marginBottom: 8, color: '#0A0A0F',
                        letterSpacing: '-0.015em',
                      }}>
                        {cat.label}
                      </h3>
                      <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65, marginBottom: 18, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        {cat.description?.substring(0, 100)}…
                      </p>

                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/category/${cat.slug}`}
                          style={{
                            flex: 1, textAlign: 'center',
                            background: nc.bg, color: nc.text,
                            padding: '10px 12px', borderRadius: 9,
                            textDecoration: 'none', fontWeight: 700, fontSize: 13,
                            border: `1px solid ${nc.border}38`,
                            fontFamily: 'Plus Jakarta Sans, sans-serif',
                          }}
                        >
                          Free Guides
                        </Link>
                        <a
                          href={cat.affiliateLink}
                          target="_blank" rel="noopener"
                          style={{
                            flex: 1, textAlign: 'center',
                            background: '#0A0A0F', color: G,
                            padding: '10px 12px', borderRadius: 9,
                            textDecoration: 'none', fontWeight: 700, fontSize: 13,
                            fontFamily: 'Plus Jakarta Sans, sans-serif',
                          }}
                        >
                          Get Product →
                        </a>
                      </div>
                    </div>
                  </Card3D>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ══════════════════════════════════════════
          COMPARISON TABLE — Dark with ambient glow
      ══════════════════════════════════════════ */}
      <section className="dark-premium-bg" style={{ padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
        <StaticGlow color="purple" size={600} opacity={0.06} style={{ top: '10%', left: '-10%' }} />
        <StaticGlow color="gold"   size={400} opacity={0.05} style={{ bottom: '5%', right: '-5%' }} />

        <div style={{ maxWidth: 920, margin: '0 auto', position: 'relative' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 44 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Compare Methods</p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(24px,4vw,40px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.025em' }}>
                Which earning method fits you?
              </h2>
            </div>
          </Reveal>

          <Reveal className="reveal-scale">
            <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
                  <thead>
                    <tr style={{ background: 'rgba(201,168,76,0.08)' }}>
                      {['Method', 'Return', 'Risk', 'Time to Start', 'Action'].map(h => (
                        <th key={h} style={{
                          padding: '14px 18px',
                          color: h === 'Method' ? G : '#9CA3AF',
                          fontSize: 12, fontFamily: 'Space Grotesk, sans-serif',
                          letterSpacing: 1, textTransform: 'uppercase',
                          fontWeight: 600, textAlign: h === 'Method' ? 'left' : 'center',
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {earningMethods.map((m, i) => (
                      <tr key={m.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.055)', background: i % 2 === 0 ? 'rgba(255,255,255,0.018)' : 'transparent' }}>
                        <td style={{ padding: '13px 18px', fontSize: 14, color: '#fff', fontWeight: 600, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{m.label}</td>
                        <td style={{ padding: '13px 18px', fontSize: 13, color: m.return === 'V.High' ? '#10B981' : '#F0D080', textAlign: 'center', fontWeight: 700 }}>{m.return}</td>
                        <td style={{ padding: '13px 18px', fontSize: 13, color: m.risk === 'Low' ? '#10B981' : '#F59E0B', textAlign: 'center' }}>{m.risk}</td>
                        <td style={{ padding: '13px 18px', fontSize: 13, color: '#9CA3AF', textAlign: 'center', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{m.time}</td>
                        <td style={{ padding: '13px 18px', textAlign: 'center' }}>
                          <a href={m.link} target="_blank" rel="noopener" className="btn-glow"
                            style={{ background: G, color: '#0A0A0F', padding: '7px 18px', borderRadius: 7, textDecoration: 'none', fontWeight: 800, fontSize: 13, display: 'inline-block' }}>
                            {m.cta}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FEATURED BLOG POSTS
      ══════════════════════════════════════════ */}
      <section style={{ padding: '80px 24px', background: '#fff', position: 'relative', overflow: 'hidden' }}>
        <StaticGlow color="blue" size={400} opacity={0.04} style={{ top: 0, right: 0 }} />

        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 44 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Free Guides</p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(24px,4vw,40px)', fontWeight: 800, letterSpacing: '-0.025em' }}>
                Start learning today — for free
              </h2>
              <p style={{ fontSize: 15, color: '#6B7280', marginTop: 10, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Beginner-friendly. Plain English. No jargon. No fluff.</p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 22 }}>
            {featured.map((post, idx) => (
              <Reveal key={post.slug} className={`reveal stagger-${(idx % 3) + 1}`}>
                <Card3D>
                  <Link to={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none', background: '#F8F7F3', border: '1px solid #E5E7EB', borderRadius: 18, padding: 26, height: '100%' }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
                      <span style={{
                        background: '#0A0A0F', color: G,
                        fontSize: 10, fontWeight: 700,
                        padding: '4px 10px', borderRadius: 100,
                        textTransform: 'uppercase', letterSpacing: 1,
                        fontFamily: 'Space Grotesk, sans-serif',
                      }}>
                        {post.category || 'Guide'}
                      </span>
                      {post.readTime && <span style={{ fontSize: 11, color: '#9CA3AF', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{post.readTime} read</span>}
                    </div>
                    <h3 style={{
                      fontFamily: 'Bricolage Grotesque, sans-serif',
                      fontSize: 17, fontWeight: 700, color: '#0A0A0F',
                      marginBottom: 8, lineHeight: 1.35, letterSpacing: '-0.01em',
                    }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65, marginBottom: 14, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {post.excerpt}
                    </p>
                    <span style={{ fontSize: 13, color: G, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      Read free guide →
                    </span>
                  </Link>
                </Card3D>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/blog" className="btn-glow" style={{
              display: 'inline-block', background: '#0A0A0F', color: G,
              padding: '13px 32px', borderRadius: 10,
              textDecoration: 'none', fontSize: 15, fontWeight: 700,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              border: `1px solid rgba(201,168,76,0.2)`,
            }}>
              View All Free Guides →
            </Link>
          </Reveal>
        </div>
      </section>

      <GoldDivider />

      {/* ══════════════════════════════════════════
          TRUST / TESTIMONIALS — Dark glass cards
      ══════════════════════════════════════════ */}
      <section className="dark-premium-bg" style={{ padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
        <StaticGlow color="gold"   size={500} opacity={0.06} style={{ top: '-10%', left: '40%', transform: 'translateX(-50%)' }} />

        <div style={{ maxWidth: 1050, margin: '0 auto', position: 'relative' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Why Trust Us</p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(24px,4vw,40px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.025em' }}>
                Real students. Real results.
              </h2>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 20, marginBottom: 52 }}>
            {[
              { text: '"I went from zero crypto knowledge to making my first $200 in staking rewards within 3 weeks. The guides here made it so simple."', name: 'Ahmed K.', loc: 'Lahore', stars: 5 },
              { text: '"I tried 5 YouTube channels and was still confused. One blog post here explained Binance P2P better than anything I had ever seen."', name: 'Fatima R.', loc: 'Dubai', stars: 5 },
              { text: '"The affiliate marketing guide helped me set up my first passive income stream in a weekend. Already made $340 in commissions this month."', name: 'James O.', loc: 'London', stars: 5 },
            ].map((r, i) => (
              <Reveal key={i} className={`reveal stagger-${i + 1}`}>
                <Card3D dark>
                  <div className="glass" style={{ borderRadius: 18, padding: 26, height: '100%' }}>
                    <div style={{ color: G, fontSize: 15, marginBottom: 10, letterSpacing: 2 }}>{'★'.repeat(r.stars)}</div>
                    <p style={{ fontSize: 14, color: '#D1D5DB', lineHeight: 1.75, marginBottom: 14, fontStyle: 'italic', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      "{r.text}"
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 38, height: 38, borderRadius: '50%',
                        background: G, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 800, fontSize: 15, color: '#0A0A0F',
                        fontFamily: 'Bricolage Grotesque, sans-serif',
                      }}>
                        {r.name[0]}
                      </div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{r.name}</p>
                        <p style={{ fontSize: 11, color: '#6B7280', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{r.loc}</p>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </Reveal>
            ))}
          </div>

          {/* Trust badges */}
          <Reveal>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              {['✅ Independent Reviews', '🔒 No Paid Placements', '📖 Beginner-First', '🌍 12,000+ Students', '⭐ 4.9/5 Rated'].map(b => (
                <span key={b} className="glass-gold" style={{ fontSize: 13, color: '#F0D080', padding: '8px 18px', borderRadius: 100, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>
                  {b}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Lead Form ── */}
      <section style={{ padding: '64px 24px', background: '#F8F7F3' }}>
        <div style={{ maxWidth: 580, margin: '0 auto' }}>
          <Reveal>
            <InlineLeadForm />
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          BOTTOM CTA — Glowing dark section
      ══════════════════════════════════════════ */}
      <section
        className="dark-premium-bg"
        style={{ padding: '90px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
      >
        {/* Ambient glow behind CTA */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 700, height: 360,
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.10) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 660, margin: '0 auto' }}>
          <Reveal>
            <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 14, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Start Today</p>
            <h2 style={{
              fontFamily: 'Bricolage Grotesque, sans-serif',
              fontSize: 'clamp(28px,5.5vw,50px)',
              fontWeight: 800, color: '#fff',
              marginBottom: 16, letterSpacing: '-0.03em', lineHeight: 1.08,
            }}>
              Ready to start your<br />
              <span className="gradient-text">earning journey?</span>
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(156,163,175,0.9)', marginBottom: 36, fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1.7 }}>
              Join 12,000+ students who are already learning and earning with our recommended systems.
            </p>
            <a
              href={generateAffiliateLink('cryptoCourse', 'home', 'bottom_cta')}
              target="_blank" rel="noopener"
              className="btn-glow"
              style={{
                display: 'inline-block',
                background: G, color: '#0A0A0F',
                padding: '18px 44px', borderRadius: 12,
                textDecoration: 'none', fontWeight: 800, fontSize: 17,
                fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 14,
              }}
            >
              🚀 Get The Crypto Course — $47
            </a>
            <p style={{ fontSize: 12, color: 'rgba(75,85,99,0.9)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              30-day money-back guarantee · Instant access · No subscription ever
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
