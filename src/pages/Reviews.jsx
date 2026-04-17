import { Link } from 'react-router-dom'
import { Reveal, Card3D, GoldDivider } from '../components/animations'
import { SEOMeta, CTABlock } from '../components'
import { generateAffiliateLink } from '../data/links'

const G = '#C9A84C'

const reviews = [
  {
    id:'binance', name:'Binance', tag:'🏆 #1 Exchange', rating:4.9, badge:'Most Trusted',
    tagline:"World's largest crypto exchange — best for beginners and Pakistani users needing PKR P2P.",
    pros:['185M+ users globally','P2P in PKR (JazzCash, Easypaisa)','Simple Earn passive income','$1B+ SAFU protection fund'],
    cons:['Can feel overwhelming at first','Support can be slow during peak times'],
    bonus:'🎁 Bonus: Fee discount when signing up via affiliate link',
    href:generateAffiliateLink('binance','reviews','review_card'),
  },
  {
    id:'crypto-course', name:'Cryptocurrency Secrets Course', tag:'📚 Best Education', rating:4.9, badge:'Best Value',
    tagline:'The complete crypto system — from zero knowledge to passive income in one structured programme.',
    pros:['Step-by-step for beginners','Trading + passive income both covered','30-day money-back guarantee','Lifetime access included'],
    cons:['Requires time commitment to complete','Upfront cost (covered by guarantee)'],
    bonus:'🎁 Bonus: 30-day money-back guarantee — zero risk',
    href:generateAffiliateLink('cryptoCourse','reviews','review_card'),
  },
  {
    id:'bybit', name:'Bybit', tag:'🔥 Best Bonuses', rating:4.8, badge:'Best Welcome Offer',
    tagline:'Top-5 global exchange with massive welcome bonuses up to $30,000 for new users.',
    pros:['Up to $30,000 welcome bonus','Copy trading for beginners','350+ cryptocurrencies','Excellent mobile trading app'],
    cons:['Smaller P2P options vs Binance','Fewer passive income products'],
    bonus:'🎁 Bonus: Up to $30,000 in welcome rewards for new users',
    href:generateAffiliateLink('bybit','reviews','review_card'),
  },
  {
    id:'tradingview', name:'TradingView', tag:'📊 Best Charts', rating:4.8, badge:'Industry Standard',
    tagline:'Professional chart analysis trusted by 50M+ traders globally. Essential for anyone serious about trading.',
    pros:['50M+ active users worldwide','Real-time data for all pairs','Community ideas and analysis','Free plan genuinely powerful'],
    cons:['Free plan limited to 3 indicators','Pro plan needed for heavy users'],
    bonus:'🎁 Bonus: Free plan powerful enough to start — no credit card needed',
    href:generateAffiliateLink('tradingView','reviews','review_card'),
  },
  {
    id:'ledger', name:'Ledger Hardware Wallet', tag:'🔒 Safest Storage', rating:4.9, badge:'Best for Security',
    tagline:'The only truly secure way to store cryptocurrency. 5,500+ supported coins, never been hacked.',
    pros:['Military-grade offline security','5,500+ coins supported','Bluetooth connectivity','Industry-leading trust record'],
    cons:['Initial cost ($79–$149)','Slightly complex for absolute beginners'],
    bonus:'🎁 Bonus: Free crypto guide included with purchase',
    href:generateAffiliateLink('ledger','reviews','review_card'),
  },
  {
    id:'bitget', name:'Bitget', tag:'🚀 Best Copy Trading', rating:4.7, badge:'Best for Trading',
    tagline:'Top-10 exchange with industry-leading Copy Trading — mirror professional traders automatically.',
    pros:['Copy Trading — mirror the pros','700+ altcoin trading pairs','New user welcome bonus','$300M protection fund'],
    cons:['Lower PKR P2P options vs Binance','Smaller overall user base'],
    bonus:'🎁 Bonus: Generous new user deposit bonus',
    href:generateAffiliateLink('bitget','reviews','review_card'),
  },
]

function StarRating({ rating }) {
  const full = Math.floor(rating)
  return (
    <span>
      {[...Array(full)].map((_,i) => <span key={i} style={{color:G}}>★</span>)}
      {rating % 1 >= 0.5 && <span style={{color:G}}>½</span>}
    </span>
  )
}

export default function Reviews() {
  return (
    <>
      <SEOMeta
        title="Platform Reviews 2025 — Binance, Bybit, Bitget, TradingView & More"
        description="Honest, in-depth reviews of the best crypto platforms — Binance, Bybit, Bitget, TradingView, Ledger, and the Cryptocurrency Secrets course."
        slug="reviews"
        keywords="binance review, bybit review, bitget review, tradingview review, ledger wallet review, best crypto platforms 2025"
      />

      <section style={{background:'#0A0A0F',padding:'56px 24px',textAlign:'center'}}>
        <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(26px,5vw,44px)',fontWeight:800,color:'#fff',marginBottom:14}}>Honest Platform Reviews</h1>
        <p style={{color:'#9CA3AF',fontSize:15,maxWidth:520,margin:'0 auto'}}>We only review platforms we actually use and trust. No paid placements — just the information you need to choose the right tools.</p>
      </section>

      <section style={{background:'#F8F7F3',padding:'56px 24px'}}>
        <div style={{maxWidth:960,margin:'0 auto'}}>

          <CTABlock
            title="Best Overall Pick: Cryptocurrency Secrets Course"
            benefits={['Complete system','30-day guarantee','Instant access']}
            buttonText="Get Course — $47 →"
            buttonHref={generateAffiliateLink('cryptoCourse','reviews','top_cta')}
            urgency="⚡ $47 (normally $197) — limited time"
            variant="dark"
          />

          <div style={{display:'flex',flexDirection:'column',gap:20}}>
            {reviews.map((rev, idx) => (
              <div key={rev.id} style={{background:'#fff',border:`1px solid ${idx===0||idx===2?G:'#E5E7EB'}`,borderRadius:16,padding:28,position:'relative'}}>
                {(idx===0||idx===2) && <div style={{position:'absolute',top:-10,left:24,background:G,color:'#0A0A0F',fontSize:10,fontWeight:800,padding:'3px 12px',borderRadius:100,textTransform:'uppercase',letterSpacing:1}}>⭐ Top Pick</div>}

                <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:10,alignItems:'center'}}>
                  <span style={{fontSize:11,fontWeight:700,background:'#FEF9ED',color:'#8B6A1A',padding:'3px 10px',borderRadius:100}}>{rev.tag}</span>
                  <span style={{background:'#F3F4F6',color:'#374151',fontSize:11,fontWeight:700,padding:'3px 10px',borderRadius:100}}>{rev.badge}</span>
                  <StarRating rating={rev.rating} />
                  <span style={{fontSize:13,fontWeight:700,color:'#374151'}}>{rev.rating}/5</span>
                </div>

                <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:20,fontWeight:800,color:'#0A0A0F',marginBottom:6}}>{rev.name}</h2>
                <p style={{fontSize:14,color:'#6B7280',lineHeight:1.6,marginBottom:14}}>{rev.tagline}</p>

                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16,marginBottom:16}}>
                  <div>
                    <p style={{fontSize:12,fontWeight:700,color:'#10B981',textTransform:'uppercase',letterSpacing:1,marginBottom:8}}>✓ Pros</p>
                    {rev.pros.map(pro=>(
                      <div key={pro} style={{display:'flex',gap:8,alignItems:'flex-start',marginBottom:5}}>
                        <span style={{color:'#10B981',fontWeight:700,flexShrink:0}}>✓</span>
                        <span style={{fontSize:13,color:'#374151'}}>{pro}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p style={{fontSize:12,fontWeight:700,color:'#EF4444',textTransform:'uppercase',letterSpacing:1,marginBottom:8}}>✗ Cons</p>
                    {rev.cons.map(con=>(
                      <div key={con} style={{display:'flex',gap:8,alignItems:'flex-start',marginBottom:5}}>
                        <span style={{color:'#EF4444',fontWeight:700,flexShrink:0}}>✗</span>
                        <span style={{fontSize:13,color:'#374151'}}>{con}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bonus Section */}
                <div style={{background:'#ECFDF5',border:'1px solid #6EE7B7',borderRadius:8,padding:'10px 14px',marginBottom:16}}>
                  <p style={{fontSize:13,color:'#065F46',fontWeight:600}}>{rev.bonus}</p>
                </div>

                <div style={{display:'flex',gap:12,flexWrap:'wrap',alignItems:'center'}}>
                  <a href={rev.href} target="_blank" rel="noopener" style={{display:'inline-block',background:G,color:'#0A0A0F',padding:'11px 24px',borderRadius:8,textDecoration:'none',fontWeight:700,fontSize:14}}>
                    Visit {rev.name} →
                  </a>
                  <Link to={`/reviews/${rev.id}`} style={{fontSize:13,color:G,textDecoration:'none',fontWeight:600}}>
                    Read Full Review →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
