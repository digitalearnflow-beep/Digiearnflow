import { useParams, Link, Navigate } from 'react-router-dom'
import { Reveal, Card3D, GoldDivider } from '../components/animations'
import { useEffect } from 'react'
import { SEOMeta, CTAButton, CTABlock, InlineLeadForm } from '../components'
import { BannerAd, MobileAd, NativeAd } from '../components/AdUnit'
import { getPost, posts } from '../data/posts'
import { LINKS, generateAffiliateLink, getCategoryLink } from '../data/links'

const G = '#C9A84C'

function isMobile() {
  if (typeof window === 'undefined') return false
  return window.innerWidth <= 768
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <Navigate to="/blog" replace />

  const related = posts.filter(p => p.category === post.category && p.slug !== post.slug).slice(0, 3)
  const catLink = getCategoryLink(post.category)
  const trackedCta = post.ctaLink || catLink.link
  const ctaText = post.ctaText || catLink.label

  // Re-initialize ads when slug changes
  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  const postUrl = `https://cryptoedge.netlify.app/blog/${post.slug}`

  return (
    <>
      <SEOMeta
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt}
        slug={`blog/${post.slug}`}
        keywords={post.keywords || `${post.category.toLowerCase()}, ${post.title.toLowerCase()}`}
      />

      {/* Hero */}
      <section style={{ background: '#0A0A0F', padding: '52px 24px 36px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            <Link to="/blog" style={{ color: '#6B7280', fontSize: 12, textDecoration: 'none' }}>Blog</Link>
            <span style={{ color: '#4B5563' }}>/</span>
            {post.nicheCategory && (
              <>
                <Link to={`/category/${post.nicheCategory}`} style={{ color: G, fontSize: 12, textDecoration: 'none' }}>{post.category}</Link>
                <span style={{ color: '#4B5563' }}>/</span>
              </>
            )}
            <span style={{ fontSize: 12, color: '#6B7280' }}>{post.title.substring(0, 40)}…</span>
          </div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ background: 'rgba(201,168,76,0.2)', color: G, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: 1 }}>{post.category}</span>
            <span style={{ fontSize: 12, color: '#6B7280' }}>{post.date}</span>
            <span style={{ fontSize: 12, color: '#6B7280' }}>· {post.readTime} read</span>
          </div>
          <h1 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(22px,5vw,38px)', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: 12 }}>{post.title}</h1>
          <p style={{ fontSize: 16, color: '#9CA3AF', lineHeight: 1.7 }}>{post.excerpt}</p>
        </div>
      </section>

      <section style={{ padding: '32px 24px 64px', background: '#F8F7F3' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>

          {/* ── BANNER AD TOP (728x90, desktop) ── */}
          <BannerAd position="top" />

          {/* ── TABLE OF CONTENTS ── */}
          {post.tableOfContents && post.tableOfContents.length > 0 && (
            <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: '20px 24px', marginBottom: 24 }}>
              <p style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, color: '#374151', marginBottom: 10 }}>📋 Table of Contents</p>
              <ol style={{ listStyle: 'decimal', paddingLeft: 20, margin: 0 }}>
                {post.tableOfContents.map((item, i) => (
                  <li key={i} style={{ fontSize: 13, color: G, fontWeight: 600, marginBottom: 4, lineHeight: 1.5 }}>{item}</li>
                ))}
              </ol>
            </div>
          )}

          {/* ── CTA 1 — After intro / top ── */}
          <CTABlock
            title={`Recommended: ${ctaText.replace(' →','')}`}
            benefits={['Trusted by thousands', 'Proven results', 'Start today']}
            buttonText={ctaText}
            buttonHref={trackedCta}
            urgency="⚡ Click to see current offer — limited time"
            variant="dark"
          />

          {/* ── MOBILE AD (inline, mobile only) ── */}
          <div className="mobile-only">
            <MobileAd />
          </div>

          {/* ── ARTICLE BODY ── */}
          <article style={{ background: '#fff', borderRadius: 14, padding: '36px 32px', border: '1px solid #E5E7EB', marginBottom: 28 }}>
            <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>

          {/* ── NATIVE AD (mid content — natural flow) ── */}
          <NativeAd />

          {/* ── CTA 2 — Middle ── */}
          <CTABlock
            title="Ready to apply what you learned?"
            benefits={['Instant access', 'Beginner-friendly', 'Proven framework']}
            buttonText={ctaText}
            buttonHref={generateAffiliateLink(
              post.nicheCategory === 'business' ? 'business' : post.nicheCategory === 'ebooks' ? 'ebooks' : post.nicheCategory === 'marketing' ? 'marketing' : 'cryptoCourse',
              `blog_mid`, `mid_cta_${post.slug}`
            )}
            urgency="Free to start — click to check current offers"
            variant="gradient"
          />

          {/* ── EMAIL LEAD CAPTURE ── */}
          <InlineLeadForm source={`blog_post_${post.slug}`} />

          {/* ── BANNER AD BEFORE FINAL CTA (728x90, desktop) ── */}
          <BannerAd position="end" />

          {/* ── CTA 3 — Strong end CTA ── */}
          <div style={{ background: G, borderRadius: 14, padding: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
            <div>
              <p style={{ color: '#0A0A0F', fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 17, marginBottom: 4 }}>
                {post.nicheCategory === 'business' ? 'Ready to build your online business?' :
                 post.nicheCategory === 'ebooks'   ? 'Get the full e-books collection today.' :
                 post.nicheCategory === 'marketing'? 'Get the complete marketing toolkit.' :
                 'Want the complete crypto system?'}
              </p>
              <p style={{ color: '#3D2E00', fontSize: 13 }}>
                {post.nicheCategory === 'business' ? 'Proven blueprint from idea to income.' :
                 post.nicheCategory === 'ebooks'   ? 'Curated digital library — instant access.' :
                 post.nicheCategory === 'marketing'? 'Affiliate + SEO + Social — all included.' :
                 'Cryptocurrency Secrets course — 30-day guarantee.'}
              </p>
            </div>
            <a href={trackedCta} target="_blank" rel="noopener"
              style={{ background: '#0A0A0F', color: G, padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap' }}>
              {ctaText}
            </a>
          </div>

          {/* ── MOBILE STICKY AD ── */}
          <div className="mobile-only">
            <MobileAd sticky={true} />
          </div>

          {/* Share Links */}
          <div style={{ background: '#fff', borderRadius: 12, padding: '20px 24px', border: '1px solid #E5E7EB', marginBottom: 32 }}>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 12, fontWeight: 600 }}>Share this article:</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${postUrl}`, '#1877F2'],
                ['Twitter/X', `https://twitter.com/intent/tweet?url=${postUrl}&text=${encodeURIComponent(post.title)}`, '#000'],
                ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(post.title + ' ' + postUrl)}`, '#25D366'],
              ].map(([name, url, color]) => (
                <a key={name} href={url} target="_blank" rel="noopener"
                  style={{ background: color, color: '#fff', padding: '8px 16px', borderRadius: 8, textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>{name}</a>
              ))}
            </div>
          </div>

          {/* Category link */}
          {post.nicheCategory && (
            <div style={{ marginBottom: 24 }}>
              <Link to={`/category/${post.nicheCategory}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', border: `1px solid ${G}`, color: G, padding: '10px 18px', borderRadius: 8, textDecoration: 'none', fontSize: 13, fontWeight: 700 }}>
                → Browse all {post.category} guides
              </Link>
            </div>
          )}

          {/* Related Posts */}
          {related.length > 0 && (
            <div>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Related Articles</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 14 }}>
                {related.map(p => (
                  <Link key={p.slug} to={`/blog/${p.slug}`}
                    style={{ display: 'block', textDecoration: 'none', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 18 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: 1 }}>{p.category}</span>
                    <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 14, fontWeight: 700, color: '#0A0A0F', marginTop: 6, lineHeight: 1.4 }}>{p.title}</h3>
                    <span style={{ fontSize: 12, color: G, fontWeight: 700, marginTop: 8, display: 'block' }}>Read → {p.readTime}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
