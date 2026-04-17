import { useParams, Navigate, Link } from 'react-router-dom'
import { SEOMeta, CTAButton, CTABlock } from '../components'
import { LINKS, generateAffiliateLink } from '../data/links'

const G = '#C9A84C'

const data = {
  'binance-vs-bitget': {
    title:'Binance vs Bitget (2025): Which Exchange Wins?',
    desc:'The two biggest crypto exchanges compared across every dimension — fees, security, features, and suitability for Pakistani users.',
    winner:'Binance for beginners and PKR P2P. Bitget for Copy Trading and altcoin access.',
    aName:'Binance', bName:'Bitget',
    aProduct:'binance', bProduct:'bitget',
    aCta:'Open Binance →', bCta:'Open Bitget →',
    rows:[
      {f:'Founded',a:'2017',b:'2018'},
      {f:'Registered Users',a:'185M+',b:'25M+'},
      {f:'Daily Volume',a:'$76B+',b:'$18B+'},
      {f:'Coins Supported',a:'350+',b:'700+'},
      {f:'Spot Trading Fees',a:'0.1%',b:'0.1%'},
      {f:'P2P in PKR',a:'✓ Excellent',b:'✓ Available'},
      {f:'Copy Trading',a:'—',b:'✓ Best in market'},
      {f:'Passive Earn',a:'✓ Simple Earn',b:'✓ Bitget Earn'},
      {f:'Futures Leverage',a:'✓ Up to 125x',b:'✓ Up to 125x'},
      {f:'Protection Fund',a:'$1B+ SAFU',b:'$300M'},
      {f:'Mobile App',a:'✓ Excellent',b:'✓ Good'},
      {f:'Beginner Friendly',a:'⭐⭐⭐⭐⭐',b:'⭐⭐⭐⭐'},
      {f:'Welcome Bonus',a:'✓ Available',b:'✓ Very generous'},
    ],
    aWins:['Larger user base and deeper liquidity on all major pairs','Better for Pakistani P2P with more PKR payment options available','More passive income products under one roof (Simple Earn)','Stronger brand recognition and longer track record of trust','SAFU fund is significantly larger ($1B+ vs $300M)'],
    bWins:['Copy Trading is unique and genuinely powerful for beginners wanting to earn','More altcoin trading pairs — over 700 vs 350 on Binance','Slightly more generous new user welcome bonuses for first deposits','Futures features and interface better suited to advanced traders','Cleaner interface specifically for altcoin discovery and trading'],
    conclusion:'For most beginners in Pakistan, Binance is the clear first choice — superior PKR P2P options, larger SAFU protection fund, and the widest ecosystem of passive income products. Add Bitget as your second account specifically for Copy Trading and expanded altcoin access once you are ready to explore beyond the basics.',
  },
  'best-crypto-platforms-beginners': {
    title:'Best Crypto Platforms for Beginners 2025: Complete Ranking',
    desc:'Every major platform ranked and rated for beginners — based on ease of use, earning potential, security, and accessibility in Pakistan.',
    winner:'Start with Binance + Crypto Course. Add TradingView when learning charts. Use Bybit for its welcome bonuses.',
    aName:'Binance', bName:'Crypto Course', cName:'Bybit', dName:'TradingView',
    aProduct:'binance', bProduct:'cryptoCourse', cProduct:'bybit', dProduct:'tradingView',
    aCta:'Open Binance →', bCta:'Get Course →', cCta:'Open Bybit →', dCta:'Try TradingView →',
    rows:[
      {f:'For Beginners',a:'⭐⭐⭐⭐⭐',b:'⭐⭐⭐⭐⭐',c:'⭐⭐⭐⭐⭐',d:'⭐⭐⭐⭐'},
      {f:'Passive Income',a:'✓ Simple Earn',b:'✓ Course focus',c:'✓ Bybit Earn',d:'—'},
      {f:'Learning Value',a:'Medium',b:'⭐⭐⭐⭐⭐ Best',c:'Medium',d:'High (TA)'},
      {f:'Cost to Start',a:'Free',b:'$47 (guaranteed)',c:'Free + Bonus',d:'Free'},
      {f:'P2P in PKR',a:'✓ Excellent',b:'N/A',c:'✓ Available',d:'—'},
      {f:'Security Rating',a:'⭐⭐⭐⭐⭐',b:'⭐⭐⭐⭐⭐',c:'⭐⭐⭐⭐',d:'⭐⭐⭐⭐⭐'},
      {f:'Earning Potential',a:'High',b:'Very High',c:'High + Bonus',d:'Indirect (better trades)'},
      {f:'Overall Rating',a:'4.9/5',b:'4.9/5',c:'4.8/5',d:'4.8/5'},
    ],
    aWins:['Best exchange for beginners anywhere in the world','P2P in PKR — essential for Pakistani crypto users','Simple Earn — passive income from day one','Largest, most established, most trusted platform globally'],
    bWins:['The only tool that gives you a complete, repeatable income system','Turns you from an emotional guesser into a strategic investor','30-day money-back guarantee — the lowest-risk investment you can make','The highest-leverage improvement to your crypto journey'],
    conclusion:'Our recommended starter stack: Open a Binance account for trading and passive income. Purchase the Cryptocurrency Secrets course to build a complete strategy. Claim Bybit\'s welcome bonuses for extra starting capital. Add TradingView when ready to learn technical analysis properly.',
  },
  'tradingview-vs-alternatives': {
    title:'TradingView vs Alternatives 2025: Still the Best Charting Tool?',
    desc:'TradingView compared against exchange-native charts and other charting tools — is it still worth using in 2025?',
    winner:'TradingView wins on every metric that matters for serious traders.',
    aName:'TradingView', bName:'Exchange Charts (Binance/Bybit)',
    aProduct:'tradingView', bProduct:'binance',
    aCta:'Try TradingView Free →', bCta:'Use TradingView Instead →',
    rows:[
      {f:'User Base',a:'50M+ traders globally',b:'Exchange-only users'},
      {f:'Free Plan',a:'✓ Very powerful',b:'Basic — limited tools'},
      {f:'Indicator Library',a:'100,000+ community indicators',b:'20-50 built-in only'},
      {f:'Crypto Pairs',a:'10,000+ across all exchanges',b:'Exchange-specific only'},
      {f:'Stock + Forex Data',a:'✓ Full global coverage',b:'—'},
      {f:'Community Analysis',a:'✓ Millions of shared ideas',b:'—'},
      {f:'Mobile App',a:'✓ Full-featured',b:'Basic chart view only'},
      {f:'Price Alerts',a:'✓ Email + push + webhook',b:'Limited or none'},
      {f:'Exchange Integration',a:'Binance, Coinbase, Bybit+',b:'Single exchange only'},
      {f:'Backtesting',a:'✓ Pine Script built-in',b:'Not available'},
      {f:'Learning Resources',a:'✓ Extensive docs + community',b:'Minimal'},
      {f:'Overall Rating',a:'4.8/5',b:'2.5/5'},
    ],
    aWins:['Most comprehensive free charting tool available at any price point','Community of 50M+ traders sharing live analyses accelerates learning dramatically','Pine Script backtesting validates your strategy on historical data before risking capital','Works across crypto, stocks, forex, commodities — one tool for all your analysis needs','Direct exchange integration with Binance means you trade within TradingView charts'],
    bWins:['Exchange-native charts require no additional account setup or learning','Basic price checking needs are met without any additional tools or logins','Works immediately without any setup for users already on the exchange platform'],
    conclusion:'TradingView is not just better than the alternatives — it operates in a completely different category of quality and capability. The combination of professional-grade charting, a massive community of shared analysis, and a genuinely powerful free plan makes it the only recommendation we can make for serious chart analysis.',
  },
}

export default function CompareDetail() {
  const { id } = useParams()
  const comp = data[id]
  if (!comp) return <Navigate to="/compare" replace />

  const hasFour = Boolean(comp.cName)

  return (
    <>
      <SEOMeta
        title={comp.title}
        description={comp.desc}
        slug={`compare/${id}`}
        keywords={`${comp.aName?.toLowerCase()} vs ${comp.bName?.toLowerCase()}, crypto platform comparison 2025`}
      />

      <section style={{background:'#0A0A0F',padding:'52px 24px 36px'}}>
        <div style={{maxWidth:950,margin:'0 auto'}}>
          <Link to="/compare" style={{color:'#6B7280',fontSize:13,textDecoration:'none',display:'inline-flex',alignItems:'center',gap:6,marginBottom:18}}>← All Comparisons</Link>
          <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(20px,4vw,36px)',fontWeight:800,color:'#fff',marginBottom:10}}>{comp.title}</h1>
          <p style={{color:'#9CA3AF',fontSize:15,lineHeight:1.7}}>{comp.desc}</p>
        </div>
      </section>

      <section style={{padding:'48px 24px 64px',background:'#F8F7F3'}}>
        <div style={{maxWidth:950,margin:'0 auto',display:'flex',flexDirection:'column',gap:24}}>

          {/* Winner Banner */}
          <div style={{background:'#0A0A0F',borderRadius:12,padding:'16px 24px',display:'flex',alignItems:'center',gap:12}}>
            <span style={{fontSize:22}}>🏆</span>
            <div>
              <p style={{fontSize:11,color:G,letterSpacing:2,textTransform:'uppercase',marginBottom:2}}>Our Recommendation</p>
              <p style={{color:'#fff',fontWeight:600,fontSize:14}}>{comp.winner}</p>
            </div>
          </div>

          {/* Comparison Table */}
          <div style={{background:'#fff',borderRadius:14,border:'1px solid #E5E7EB',overflow:'hidden'}}>
            <div style={{overflowX:'auto'}}>
              <table style={{width:'100%',borderCollapse:'collapse',minWidth:hasFour?640:420}}>
                <thead>
                  <tr style={{background:'#0A0A0F'}}>
                    <th style={{textAlign:'left',padding:'14px 16px',color:'#6B7280',fontSize:12,fontWeight:500}}>Feature</th>
                    <th style={{padding:'14px 16px',color:G,fontSize:13,fontWeight:800,textAlign:'center'}}>{comp.aName} ⭐</th>
                    <th style={{padding:'14px 16px',color:'#9CA3AF',fontSize:13,fontWeight:700,textAlign:'center'}}>{comp.bName}</th>
                    {comp.cName && <th style={{padding:'14px 16px',color:'#9CA3AF',fontSize:13,fontWeight:700,textAlign:'center'}}>{comp.cName}</th>}
                    {comp.dName && <th style={{padding:'14px 16px',color:'#9CA3AF',fontSize:13,fontWeight:700,textAlign:'center'}}>{comp.dName}</th>}
                  </tr>
                </thead>
                <tbody>
                  {comp.rows.map((row,i)=>(
                    <tr key={row.f} style={{background:i%2===0?'#F8F7F3':'#fff'}}>
                      <td style={{padding:'11px 16px',fontSize:13,color:'#374151',borderBottom:'1px solid #F3F4F6',fontWeight:500}}>{row.f}</td>
                      {['a','b','c','d'].filter(k => {
                        if (k==='c') return Boolean(comp.cName)
                        if (k==='d') return Boolean(comp.dName)
                        return true
                      }).map((k,j)=>(
                        <td key={j} style={{padding:'11px 16px',fontSize:13,textAlign:'center',borderBottom:'1px solid #F3F4F6',
                          color:row[k]&&row[k].startsWith('✓')?'#10B981':row[k]==='—'?'#9CA3AF':k==='a'?'#0A0A0F':'#374151',
                          fontWeight:k==='a'?600:400}}>{row[k]||'—'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mid CTA */}
          <CTABlock
            title="Our Top Pick: Start with Binance + Crypto Course"
            benefits={['Free to open','30-day course guarantee','Best for beginners']}
            buttonText="Get The Crypto Course →"
            buttonHref={generateAffiliateLink('cryptoCourse','compare_detail','mid_cta')}
            urgency="Most popular combination for crypto beginners in 2025"
            variant="dark"
          />

          {/* Pros Comparison */}
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:16}}>
            <div style={{background:'#fff',borderRadius:14,padding:24,border:`2px solid ${G}`}}>
              <div style={{background:G,color:'#0A0A0F',fontSize:11,fontWeight:800,padding:'3px 10px',borderRadius:100,display:'inline-block',marginBottom:12,textTransform:'uppercase'}}>🏆 Winner: {comp.aName}</div>
              <h3 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:16,fontWeight:800,marginBottom:12}}>{comp.aName} Is Better When:</h3>
              {comp.aWins.map(w=><p key={w} style={{fontSize:13,color:'#374151',lineHeight:1.6,marginBottom:6,paddingLeft:14,borderLeft:`3px solid ${G}`}}>{w}</p>)}
              <div style={{marginTop:20}}>
                <CTAButton href={generateAffiliateLink(comp.aProduct,'compare_detail','winner_cta')} center>{comp.aCta}</CTAButton>
              </div>
            </div>
            <div style={{background:'#fff',borderRadius:14,padding:24,border:'1px solid #E5E7EB'}}>
              <h3 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:16,fontWeight:800,marginBottom:12}}>{comp.bName} Is Better When:</h3>
              {comp.bWins.map(w=><p key={w} style={{fontSize:13,color:'#374151',lineHeight:1.6,marginBottom:6,paddingLeft:14,borderLeft:'3px solid #E5E7EB'}}>{w}</p>)}
              <div style={{marginTop:20}}>
                <CTAButton href={generateAffiliateLink(comp.bProduct,'compare_detail','runner_cta')} center>{comp.bCta}</CTAButton>
              </div>
            </div>
          </div>

          {/* Extra CTAs for 4-platform */}
          {hasFour && (
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:14}}>
              <div style={{background:'#fff',borderRadius:12,padding:20,border:'1px solid #E5E7EB',textAlign:'center'}}>
                <p style={{fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:700,marginBottom:12}}>{comp.cName}</p>
                <CTAButton href={generateAffiliateLink(comp.cProduct,'compare_detail','extra_cta')} center>{comp.cCta}</CTAButton>
              </div>
              <div style={{background:'#fff',borderRadius:12,padding:20,border:'1px solid #E5E7EB',textAlign:'center'}}>
                <p style={{fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:700,marginBottom:12}}>{comp.dName}</p>
                <CTAButton href={generateAffiliateLink(comp.dProduct,'compare_detail','extra_cta')} center>{comp.dCta}</CTAButton>
              </div>
            </div>
          )}

          {/* Final Verdict */}
          <div style={{background:'#0A0A0F',borderRadius:14,padding:28,border:'1px solid rgba(201,168,76,0.25)'}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:17,fontWeight:800,color:G,marginBottom:12}}>Our Final Verdict</h2>
            <p style={{color:'#D1D5DB',fontSize:14,lineHeight:1.7}}>{comp.conclusion}</p>
          </div>
        </div>
      </section>
    </>
  )
}
