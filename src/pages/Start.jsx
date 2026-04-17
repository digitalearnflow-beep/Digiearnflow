import { Link } from 'react-router-dom'
import { Reveal, Card3D, GoldDivider } from '../components/animations'
import { SEOMeta, CTABlock, InlineLeadForm } from '../components'
import { generateAffiliateLink } from '../data/links'
import { posts } from '../data/posts'

const G = '#C9A84C'

export default function Start() {
  const beginnerPosts = posts.filter(p => p.category === 'Beginner').slice(0, 4)
  return (
    <>
      <SEOMeta
        title="Start Here — Crypto Beginner's Guide"
        description="New to crypto? Start here. The complete beginner's guide to cryptocurrency — what to read first, which platforms to use, and how to earn your first income."
        slug="start"
        keywords="crypto beginner guide, how to start with crypto, best crypto for beginners, learn cryptocurrency 2025"
      />

      <section style={{background:'#0A0A0F',padding:'72px 24px',textAlign:'center'}}>
        <div style={{maxWidth:700,margin:'0 auto'}}>
          <div style={{display:'inline-block',background:'rgba(201,168,76,0.15)',border:'1px solid rgba(201,168,76,0.35)',color:'#F0D080',fontSize:11,letterSpacing:2,textTransform:'uppercase',padding:'6px 18px',borderRadius:100,marginBottom:24}}>New here? Start with this</div>
          <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(28px,6vw,50px)',fontWeight:800,color:'#fff',lineHeight:1.1,marginBottom:18}}>Welcome to CryptoEdge</h1>
          <p style={{fontSize:16,color:'#9CA3AF',lineHeight:1.7,marginBottom:32}}>Everything you need to safely start with cryptocurrency. Read this page first — then follow the resources below in order.</p>
        </div>
      </section>

      <section style={{background:'#F8F7F3',padding:'64px 24px'}}>
        <div style={{maxWidth:860,margin:'0 auto'}}>

          {/* What is CryptoEdge */}
          <div style={{background:'#fff',border:'1px solid #E5E7EB',borderRadius:16,padding:32,marginBottom:24}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:22,fontWeight:800,marginBottom:14}}>What is CryptoEdge?</h2>
            <p style={{fontSize:14,color:'#374151',lineHeight:1.8,marginBottom:12}}>CryptoEdge is a free resource for crypto beginners. We publish honest guides, platform reviews, and step-by-step tutorials to help you start earning with cryptocurrency — without the confusion, scams, or financial jargon that overwhelms most beginners.</p>
            <p style={{fontSize:14,color:'#374151',lineHeight:1.8}}>We earn through affiliate commissions when you sign up for platforms we recommend. This never affects our reviews — we only recommend platforms we genuinely believe in and use ourselves.</p>
          </div>

          {/* Path to follow */}
          <div style={{background:'#0A0A0F',borderRadius:16,padding:32,marginBottom:24}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:22,fontWeight:800,color:'#fff',marginBottom:20}}>Follow This Path (In Order)</h2>
            {[
              {num:'1',title:'Read the Beginner Guide',desc:'Understand what crypto is, how it works, and how people earn with it.',link:'/blog/crypto-for-beginners-complete-guide',linkText:'Read: Crypto for Beginners →'},
              {num:'2',title:'Learn 7 Ways to Earn',desc:'Discover all the legitimate ways to generate income with cryptocurrency.',link:'/blog/how-to-make-money-with-crypto',linkText:'Read: 7 Ways to Earn →'},
              {num:'3',title:'Set Up Binance',desc:'Open your free account, complete KYC, deposit PKR, and buy your first crypto.',link:'/blog/binance-complete-guide-beginners',linkText:'Read: Binance Setup Guide →'},
              {num:'4',title:'Start Earning Passively',desc:'Set up Binance Simple Earn and let your crypto work while you sleep.',link:'/blog/passive-income-crypto-2025',linkText:'Read: Passive Income Guide →'},
              {num:'5',title:'Get the Complete System',desc:'The Crypto Secrets course gives you a proven framework to accelerate everything.',href:generateAffiliateLink('cryptoCourse','start','path_step5'),linkText:'Get the Course — $47 →',external:true},
            ].map((step, i) => (
              <div key={step.num} style={{display:'flex',gap:16,marginBottom:16,alignItems:'flex-start'}}>
                <div style={{width:32,height:32,background:G,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:800,fontSize:13,color:'#0A0A0F',flexShrink:0}}>{step.num}</div>
                <div style={{flex:1}}>
                  <p style={{fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:700,color:'#fff',marginBottom:4}}>{step.title}</p>
                  <p style={{fontSize:13,color:'#9CA3AF',lineHeight:1.6,marginBottom:6}}>{step.desc}</p>
                  {step.external
                    ? <a href={step.href} target="_blank" rel="noopener" style={{fontSize:13,color:G,fontWeight:700,textDecoration:'none'}}>{step.linkText}</a>
                    : <Link to={step.link} style={{fontSize:13,color:G,fontWeight:700,textDecoration:'none'}}>{step.linkText}</Link>
                  }
                </div>
              </div>
            ))}
          </div>

          {/* Beginner Posts */}
          <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:22,fontWeight:800,marginBottom:18}}>Beginner Guides</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:16,marginBottom:32}}>
            {beginnerPosts.map(post=>(
              <Link key={post.slug} to={`/blog/${post.slug}`} style={{display:'block',textDecoration:'none',background:'#fff',border:'1px solid #E5E7EB',borderRadius:12,padding:20}}>
                <h3 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:15,fontWeight:700,color:'#0A0A0F',marginBottom:8,lineHeight:1.4}}>{post.title}</h3>
                <p style={{fontSize:12,color:'#6B7280',lineHeight:1.6,marginBottom:10}}>{post.excerpt}</p>
                <span style={{fontSize:13,color:G,fontWeight:700}}>Read → {post.readTime}</span>
              </Link>
            ))}
          </div>

          {/* Email capture */}
          <InlineLeadForm source="start_page" />

          {/* Final CTA */}
          <CTABlock
            title="Ready for the complete crypto system?"
            benefits={['A-Z beginner framework','Trading + passive income','30-day guarantee']}
            buttonText="Get The Crypto Course — $47 →"
            buttonHref={generateAffiliateLink('cryptoCourse','start','bottom_cta')}
            urgency="30-day money-back guarantee — zero risk to try"
            variant="gradient"
          />
        </div>
      </section>
    </>
  )
}
