import { useParams, Link, Navigate } from 'react-router-dom'
import { SEOMeta, CTABlock, InlineLeadForm } from '../components'
import { BannerAd, NativeAd } from '../components/AdUnit'
import { getCategoryBySlug } from '../data/categories'
import { posts } from '../data/posts'
import { generateAffiliateLink } from '../data/links'

const G = '#C9A84C'

const NICHE_COLORS = {
  crypto:   { primary:'#F7931A', bg:'#FFF8F0', badge:'#FEF3C7', badgeText:'#92400E' },
  business: { primary:'#3B82F6', bg:'#EFF6FF', badge:'#DBEAFE', badgeText:'#1E40AF' },
  ebooks:   { primary:'#10B981', bg:'#ECFDF5', badge:'#D1FAE5', badgeText:'#065F46' },
  marketing:{ primary:'#8B5CF6', bg:'#F5F3FF', badge:'#EDE9FE', badgeText:'#5B21B6' },
}

export default function CategoryPage() {
  const { slug } = useParams()
  const cat = getCategoryBySlug(slug)
  if (!cat) return <Navigate to="/" replace />

  const colors  = NICHE_COLORS[slug] || NICHE_COLORS.crypto
  const catPosts = posts.filter(p => cat.postCategory.includes(p.category) || p.nicheCategory === slug)

  return (
    <>
      <SEOMeta
        title={cat.metaTitle}
        description={cat.metaDesc}
        slug={`category/${slug}`}
        keywords={cat.keywords}
      />

      {/* Hero */}
      <section style={{ background: '#0A0A0F', padding: '72px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>{cat.icon}</div>
          <div style={{ display: 'inline-block', background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.35)', color: '#F0D080', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', padding: '6px 18px', borderRadius: 100, marginBottom: 20 }}>
            {cat.label}
          </div>
          <h1 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(26px,5vw,48px)', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: 16 }}>
            {cat.headline}
          </h1>
          <p style={{ fontSize: 16, color: '#9CA3AF', lineHeight: 1.7, marginBottom: 32, maxWidth: 560, margin: '0 auto 32px' }}>
            {cat.description}
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={cat.affiliateLink} target="_blank" rel="noopener"
              style={{ background: G, color: '#0A0A0F', padding: '14px 30px', borderRadius: 8, fontWeight: 800, textDecoration: 'none', fontSize: 15 }}>
              {cat.affiliateLabel}
            </a>
            <Link to="/blog" style={{ background: 'transparent', color: '#D1D5DB', padding: '14px 30px', borderRadius: 8, fontWeight: 500, textDecoration: 'none', fontSize: 15, border: '1px solid rgba(255,255,255,0.15)' }}>
              Browse All Guides
            </Link>
          </div>
          <p style={{ fontSize: 12, color: '#4B5563', marginTop: 12 }}>{cat.affiliateSub}</p>
        </div>
      </section>

      {/* Top Banner Ad */}
      <div style={{ background: '#F8F7F3', padding: '12px 24px' }}>
        <BannerAd position="top" />
      </div>

      <section style={{ background: '#F8F7F3', padding: '56px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>

          {/* Benefits row */}
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
            {cat.benefits.map(b => (
              <div key={b} style={{ background: colors.badge, borderRadius: 10, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: colors.badgeText }}>{b}</span>
              </div>
            ))}
          </div>

          {/* CTA block */}
          <CTABlock
            title={`Ready to ${cat.label === 'Crypto Learning' ? 'learn crypto' : cat.label === 'Business & Investment' ? 'start your business' : cat.label === 'E-Books & Learning' ? 'access the e-books' : 'master marketing'}?`}
            benefits={cat.benefits}
            buttonText={cat.affiliateLabel}
            buttonHref={generateAffiliateLink(
              slug === 'crypto' ? 'cryptoCourse' : slug === 'business' ? 'business' : slug === 'ebooks' ? 'ebooks' : 'marketing',
              `category_${slug}`, 'mid_cta'
            )}
            urgency="⚡ Click to see current offer and details"
            variant="dark"
          />

          {/* Posts Grid */}
          {catPosts.length > 0 ? (
            <>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 8 }}>
                Free {cat.label} Guides
              </h2>
              <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 24 }}>
                {catPosts.length} beginner-friendly articles — free to read, written by practitioners.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 20, marginBottom: 36 }}>
                {catPosts.map((post, i) => (
                  <div key={post.slug}>
                    <Link to={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, padding: 24, transition: 'transform 0.15s, box-shadow 0.15s' }}
                      onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)' }}
                      onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <span style={{ background: colors.badge, color: colors.badgeText, fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: 1 }}>
                          {post.category}
                        </span>
                        <span style={{ fontSize: 12, color: '#9CA3AF' }}>{post.readTime}</span>
                      </div>
                      <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 16, fontWeight: 700, color: '#0A0A0F', marginBottom: 8, lineHeight: 1.4 }}>{post.title}</h3>
                      <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, marginBottom: 14 }}>{post.excerpt}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 12, color: '#9CA3AF' }}>{post.date}</span>
                        <span style={{ fontSize: 13, color: G, fontWeight: 700 }}>Read →</span>
                      </div>
                    </Link>
                    {/* Native ad every 3 posts */}
                    {(i + 1) % 3 === 0 && i !== catPosts.length - 1 && (
                      <div style={{ gridColumn: '1/-1', marginTop: 8 }}>
                        <NativeAd />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📝</div>
              <p style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 18, fontWeight: 700, color: '#374151', marginBottom: 8 }}>New guides coming soon</p>
              <p style={{ color: '#6B7280', fontSize: 14 }}>Subscribe below to be notified when new content drops.</p>
            </div>
          )}

          {/* Email capture */}
          <InlineLeadForm source={`category_${slug}`} />

          {/* Bottom CTA */}
          <CTABlock
            title={cat.affiliateLabel.replace(' →','')}
            benefits={cat.benefits}
            buttonText={cat.affiliateLabel}
            buttonHref={generateAffiliateLink(
              slug === 'crypto' ? 'cryptoCourse' : slug === 'business' ? 'business' : slug === 'ebooks' ? 'ebooks' : 'marketing',
              `category_${slug}`, 'bottom_cta'
            )}
            urgency={cat.affiliateSub}
            variant="gradient"
          />

          {/* Cross-category links */}
          <div style={{ background: '#0A0A0F', borderRadius: 14, padding: '28px 32px' }}>
            <p style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: G, marginBottom: 16 }}>Explore Other Categories</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                { s:'crypto', l:'₿ Crypto Learning' },
                { s:'business', l:'💼 Business' },
                { s:'ebooks', l:'📚 E-Books' },
                { s:'marketing', l:'📣 Marketing' },
              ].filter(c => c.s !== slug).map(c => (
                <Link key={c.s} to={`/category/${c.s}`}
                  style={{ background: 'rgba(255,255,255,0.07)', color: '#D1D5DB', padding: '8px 16px', borderRadius: 8, textDecoration: 'none', fontSize: 13, fontWeight: 600, border: '1px solid rgba(255,255,255,0.1)' }}>
                  {c.l}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Bottom Banner Ad */}
      <div style={{ background: '#fff', padding: '12px 24px' }}>
        <BannerAd position="bottom" />
      </div>
    </>
  )
}
