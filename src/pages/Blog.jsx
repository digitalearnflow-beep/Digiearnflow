import { useState } from 'react'
import { Reveal, Card3D, GoldDivider } from '../components/animations'
import { Link } from 'react-router-dom'
import { SEOMeta, CTABlock, InlineLeadForm } from '../components'
import { posts } from '../data/posts'
import { generateAffiliateLink } from '../data/links'
import { AdsterraUnit } from '../components/AdUnit'

const G = '#C9A84C'
const CATS = ['All', 'Beginner', 'Passive Income', 'Trading']

export default function Blog() {
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = posts.filter(p => {
    const matchCat = cat === 'All' || p.category === cat
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <>
      <SEOMeta
        title="Free Crypto Guides & Tutorials — Blog"
        description="Free cryptocurrency guides, tutorials, and strategies for beginners. Learn how to earn with crypto, trade profitably, and build passive income."
        slug="blog"
        keywords="crypto blog, cryptocurrency tutorials, how to earn crypto, bitcoin guide, trading strategies"
      />

      <section style={{background:'#0A0A0F',padding:'56px 24px 36px',textAlign:'center'}}>
        <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(26px,5vw,44px)',fontWeight:800,color:'#fff',marginBottom:14}}>Free Crypto Guides</h1>
        <p style={{color:'#9CA3AF',fontSize:15,maxWidth:520,margin:'0 auto 28px'}}>Beginner-friendly tutorials, earning strategies, and platform guides — all free.</p>
        <input
          type="text"
          placeholder="Search guides..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{width:'100%',maxWidth:400,padding:'12px 18px',borderRadius:8,border:'1px solid rgba(255,255,255,0.15)',background:'rgba(255,255,255,0.07)',color:'#fff',fontSize:14,fontFamily:'Plus Jakarta Sans, sans-serif',outline:'none'}}
        />
      </section>

      <section style={{background:'#F8F7F3',padding:'48px 24px'}}>
        <div style={{maxWidth:1100,margin:'0 auto'}}>

          {/* Category Filter */}
          <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:32}}>
            {CATS.map(c=>(
              <button key={c} onClick={()=>setCat(c)}
                style={{padding:'8px 18px',borderRadius:100,border:'none',cursor:'pointer',fontWeight:600,fontSize:13,fontFamily:'Plus Jakarta Sans, sans-serif',
                  background:cat===c?G:'#E5E7EB',color:cat===c?'#0A0A0F':'#6B7280',transition:'all 0.15s'}}>
                {c} {c==='All'?`(${posts.length})`:``}
              </button>
            ))}
          </div>

          {/* Top Ad */}
          <AdsterraUnit size="728x90" />

          {/* Top CTA */}
          <CTABlock
            title="New to crypto? Start with the complete system."
            benefits={['30-day guarantee','Beginner friendly','Passive income setup']}
            buttonText="Get Crypto Course — $47 →"
            buttonHref={generateAffiliateLink('cryptoCourse','blog','blog_top_cta')}
            urgency="⚡ 12,000+ students — limited time price"
            variant="dark"
          />

          {/* Posts Grid */}
          {filtered.length === 0 ? (
            <div style={{textAlign:'center',padding:'40px 0',color:'#6B7280'}}>No guides found for "{search}"</div>
          ) : (
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:20,marginBottom:36}}>
              {filtered.map((post, i) => (
                <>
                  <Link key={post.slug} to={`/blog/${post.slug}`} style={{display:'block',textDecoration:'none',background:'#fff',border:'1px solid #E5E7EB',borderRadius:14,padding:24,transition:'transform 0.15s'}}
                    onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'}
                    onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
                      <span style={{background:'#F3F4F6',color:'#374151',fontSize:10,fontWeight:700,padding:'3px 9px',borderRadius:100,textTransform:'uppercase',letterSpacing:1}}>{post.category}</span>
                      <span style={{fontSize:12,color:'#9CA3AF'}}>{post.readTime}</span>
                    </div>
                    <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:16,fontWeight:700,color:'#0A0A0F',marginBottom:8,lineHeight:1.4}}>{post.title}</h2>
                    <p style={{fontSize:13,color:'#6B7280',lineHeight:1.6,marginBottom:14}}>{post.excerpt}</p>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                      <span style={{fontSize:12,color:'#9CA3AF'}}>{post.date}</span>
                      <span style={{fontSize:13,color:G,fontWeight:700}}>Read →</span>
                    </div>
                  </Link>
                  {/* Mid-list ad every 6 posts */}
                  {(i+1) % 6 === 0 && i !== filtered.length-1 && (
                    <div key={`ad-${i}`} style={{gridColumn:'1/-1'}}>
                      <AdsterraUnit size="728x90" />
                    </div>
                  )}
                </>
              ))}
            </div>
          )}

          {/* Email Lead Capture */}
          <InlineLeadForm source="blog_list" />

          {/* Bottom CTA */}
          <CTABlock
            title="Want the full crypto income system?"
            benefits={['Complete A-Z framework','Trading + passive income','Instant access']}
            buttonText="Get Crypto Course — $47 →"
            buttonHref={generateAffiliateLink('cryptoCourse','blog','blog_bottom_cta')}
            urgency="30-day money-back guarantee — zero risk"
            variant="gradient"
          />
        </div>
      </section>
    </>
  )
}
