import { useState } from 'react'
import { Reveal, Card3D, GoldDivider } from '../components/animations'
import { Link } from 'react-router-dom'
import { SEOMeta, CTAButton } from '../components'
import { generateAffiliateLink } from '../data/links'

const G = '#C9A84C'

const allPlatforms = [
  {
    id:'binance', name:'Binance', rating:4.9, price:'Free', category:'Exchange',
    features:['P2P PKR','Simple Earn','350+ coins','$1B SAFU'],
    href:generateAffiliateLink('binance','compare','table_cta'),
    badge:'Most Popular',
  },
  {
    id:'crypto-course', name:'Crypto Course', rating:4.9, price:'$47', category:'Education',
    features:['A-Z system','Trading & passive income','30-day guarantee','Lifetime access'],
    href:generateAffiliateLink('cryptoCourse','compare','table_cta'),
    badge:'Best Value',
  },
  {
    id:'bybit', name:'Bybit', rating:4.8, price:'Free', category:'Exchange',
    features:['$30K bonus','Copy trading','350+ coins','Mobile app'],
    href:generateAffiliateLink('bybit','compare','table_cta'),
    badge:'Best Bonus',
  },
  {
    id:'tradingview', name:'TradingView', rating:4.8, price:'Free / $15+', category:'Charts',
    features:['50M+ users','1000s indicators','Alerts','Exchange integration'],
    href:generateAffiliateLink('tradingView','compare','table_cta'),
    badge:'',
  },
  {
    id:'ledger', name:'Ledger Wallet', rating:4.9, price:'From $79', category:'Security',
    features:['Hardware security','5,500+ coins','Bluetooth','Never hacked'],
    href:generateAffiliateLink('ledger','compare','table_cta'),
    badge:'Most Secure',
  },
  {
    id:'bitget', name:'Bitget', rating:4.7, price:'Free', category:'Exchange',
    features:['Copy trading','700+ coins','$300M fund','Welcome bonus'],
    href:generateAffiliateLink('bitget','compare','table_cta'),
    badge:'',
  },
  {
    id:'coinledger', name:'CoinLedger', rating:4.7, price:'From $49/yr', category:'Tax',
    features:['Auto tax reports','DeFi support','20+ countries','IRS ready'],
    href:generateAffiliateLink('coinLedger','compare','table_cta'),
    badge:'',
  },
]

const comparisons = [
  { id:'binance-vs-bitget', title:'Binance vs Bitget (2025)', desc:'Two biggest exchanges compared across fees, features, safety, and user experience.', tags:['Exchanges','Beginners','Trading'] },
  { id:'best-crypto-platforms-beginners', title:'Best Crypto Platforms for Beginners 2025', desc:'Complete ranking of all top crypto platforms for anyone just starting out.', tags:['Beginners','Rankings','All Platforms'] },
  { id:'tradingview-vs-alternatives', title:'TradingView vs Other Charting Tools', desc:'Is TradingView worth it in 2025? Compared against alternatives.', tags:['Charts','Trading','Tools'] },
]

function Stars({ rating }) {
  return <span style={{color:G}}>{'★'.repeat(Math.floor(rating))}</span>
}

const CATEGORIES = ['All', 'Exchange', 'Education', 'Charts', 'Security', 'Tax']

export default function Compare() {
  const [filterCat, setFilterCat] = useState('All')
  const [sortBy, setSortBy] = useState('rating') // 'rating' | 'price' | 'name'

  const filtered = allPlatforms
    .filter(p => filterCat === 'All' || p.category === filterCat)
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'price') {
        const toNum = s => s === 'Free' ? 0 : parseFloat(s.replace(/[^0-9.]/g,'')) || 999
        return toNum(a.price) - toNum(b.price)
      }
      return 0
    })

  return (
    <>
      <SEOMeta
        title="Crypto Platform Comparisons 2025 — Side-by-Side"
        description="Side-by-side comparisons of the best crypto platforms — Binance vs Bybit vs Bitget, TradingView vs alternatives, and the best platforms for beginners."
        slug="compare"
        keywords="binance vs bybit, best crypto platform 2025, crypto platform comparison, tradingview alternatives"
      />

      <section style={{background:'#0A0A0F',padding:'56px 24px',textAlign:'center'}}>
        <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(26px,5vw,44px)',fontWeight:800,color:'#fff',marginBottom:14}}>Platform Comparisons</h1>
        <p style={{color:'#9CA3AF',fontSize:15,maxWidth:480,margin:'0 auto'}}>Side-by-side breakdowns to help you choose the right platform — no bias, just data.</p>
      </section>

      <section style={{padding:'56px 24px',background:'#F8F7F3'}}>
        <div style={{maxWidth:1100,margin:'0 auto'}}>

          {/* Filter + Sort Bar */}
          <div style={{display:'flex',gap:12,flexWrap:'wrap',alignItems:'center',marginBottom:28,justifyContent:'space-between'}}>
            <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
              {CATEGORIES.map(c=>(
                <button key={c} onClick={()=>setFilterCat(c)}
                  style={{padding:'7px 14px',borderRadius:100,border:'none',cursor:'pointer',fontWeight:600,fontSize:12,fontFamily:'Plus Jakarta Sans, sans-serif',
                    background:filterCat===c?G:'#E5E7EB',color:filterCat===c?'#0A0A0F':'#6B7280'}}>
                  {c}
                </button>
              ))}
            </div>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)}
              style={{padding:'8px 14px',borderRadius:8,border:'1px solid #E5E7EB',background:'#fff',fontSize:13,fontFamily:'Plus Jakarta Sans, sans-serif',cursor:'pointer',color:'#374151'}}>
              <option value="rating">Sort: Best Rating</option>
              <option value="price">Sort: Lowest Price</option>
              <option value="name">Sort: A–Z Name</option>
            </select>
          </div>

          {/* Comparison Table */}
          <div style={{background:'#fff',border:'1px solid #E5E7EB',borderRadius:14,overflow:'hidden',marginBottom:40}}>
            <div style={{overflowX:'auto'}}>
              <table style={{width:'100%',borderCollapse:'collapse',minWidth:640}}>
                <thead>
                  <tr style={{background:'#0A0A0F'}}>
                    {['Platform','Category','Rating','Price','Features',''].map(h=>(
                      <th key={h} style={{padding:'13px 16px',color:h?G:'#6B7280',fontSize:12,fontWeight:700,textAlign:'left',letterSpacing:0.5}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p,i)=>(
                    <tr key={p.id} style={{background:i%2===0?'#F8F7F3':'#fff',borderBottom:'1px solid #F3F4F6'}}>
                      <td style={{padding:'13px 16px'}}>
                        <div style={{display:'flex',alignItems:'center',gap:8}}>
                          <span style={{fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:700,fontSize:14,color:'#0A0A0F'}}>{p.name}</span>
                          {p.badge && <span style={{background:'#FEF9ED',color:'#8B6A1A',fontSize:10,fontWeight:700,padding:'2px 8px',borderRadius:100,whiteSpace:'nowrap'}}>{p.badge}</span>}
                        </div>
                      </td>
                      <td style={{padding:'13px 16px'}}><span style={{fontSize:12,background:'#F3F4F6',color:'#374151',padding:'3px 8px',borderRadius:100,fontWeight:600}}>{p.category}</span></td>
                      <td style={{padding:'13px 16px'}}>
                        <div style={{display:'flex',alignItems:'center',gap:6}}>
                          <Stars rating={p.rating} />
                          <span style={{fontSize:13,fontWeight:700,color:'#374151'}}>{p.rating}</span>
                        </div>
                      </td>
                      <td style={{padding:'13px 16px',fontSize:13,fontWeight:600,color:'#0A0A0F'}}>{p.price}</td>
                      <td style={{padding:'13px 16px'}}>
                        <div style={{display:'flex',flexWrap:'wrap',gap:4}}>
                          {p.features.map(f=>(
                            <span key={f} style={{fontSize:11,background:'#E5E7EB',color:'#374151',padding:'2px 7px',borderRadius:4}}>{f}</span>
                          ))}
                        </div>
                      </td>
                      <td style={{padding:'13px 16px'}}>
                        <a href={p.href} target="_blank" rel="noopener"
                          style={{background:G,color:'#0A0A0F',padding:'8px 14px',borderRadius:6,textDecoration:'none',fontWeight:700,fontSize:12,whiteSpace:'nowrap'}}>
                          Visit →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Comparison Cards */}
          <div style={{marginBottom:32}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:22,fontWeight:800,marginBottom:20}}>In-Depth Comparisons</h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:20}}>
              {comparisons.map(c=>(
                <Link key={c.id} to={`/compare/${c.id}`} style={{display:'block',textDecoration:'none',background:'#fff',border:'1px solid #E5E7EB',borderRadius:14,padding:24,transition:'transform 0.15s'}}
                  onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'}
                  onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
                  <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:12}}>
                    {c.tags.map(t=><span key={t} style={{fontSize:10,fontWeight:700,background:'#F3F4F6',color:'#374151',padding:'3px 8px',borderRadius:100,textTransform:'uppercase',letterSpacing:0.5}}>{t}</span>)}
                  </div>
                  <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:17,fontWeight:800,color:'#0A0A0F',marginBottom:8,lineHeight:1.3}}>{c.title}</h2>
                  <p style={{fontSize:13,color:'#6B7280',lineHeight:1.6,marginBottom:14}}>{c.desc}</p>
                  <span style={{fontSize:13,color:G,fontWeight:700}}>Read Comparison →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
