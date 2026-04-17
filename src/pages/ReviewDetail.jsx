import { useParams, Navigate, Link } from 'react-router-dom'
import { SEOMeta, CTAButton, CTABlock, InlineLeadForm } from '../components'
import { LINKS, generateAffiliateLink } from '../data/links'
import { AdsterraUnit } from '../components/AdUnit'

const G = '#C9A84C'

const reviews = {
  binance: {
    name:'Binance', rating:4.9, tagline:"World's largest crypto exchange — the safest, most feature-rich platform for beginners and advanced users alike.",
    product:'binance', source:'review_binance',
    ctaText:'Open Free Binance Account →',
    features:['185M+ registered users globally','$76B+ daily trading volume','350+ cryptocurrencies supported','P2P trading in PKR (JazzCash, Easypaisa, bank)','Binance Simple Earn — passive income','Spot, futures, and margin trading','$1B+ SAFU protection fund','Full-featured iOS and Android app'],
    pros:["World's largest exchange — unmatched liquidity and coin selection",'P2P trading in PKR — Pakistanis can buy with JazzCash and Easypaisa easily','Simple Earn generates daily passive income on any idle crypto holding','Lowest fees in the industry — reduced further with BNB token payments','Regulated in multiple jurisdictions — legally compliant and trustworthy','Excellent mobile app with full trading, P2P, and Earn functionality'],
    cons:['Can initially feel overwhelming for absolute beginners due to feature depth','Customer support response times can be slow during high-traffic market periods','Some advanced features require deeper knowledge to use effectively'],
    bonus:'🎁 Exclusive Bonus: Reduced trading fees when you sign up via our affiliate link. Plus full access to Binance Simple Earn from day one.',
    rating_breakdown:[{label:'Ease of Use',score:4.5},{label:'Security',score:5.0},{label:'Fees',score:4.8},{label:'Features',score:5.0},{label:'Support',score:4.2}],
    who:'Binance is perfect for anyone starting their crypto journey in Pakistan or globally, users who need PKR on-ramping via P2P, and anyone seeking the widest range of coins, trading options, and passive income products all on one trusted platform.',
    steps:['Go to Binance.com and click Register in the top right corner','Enter your email address and create a strong, unique password immediately','Verify your email address by clicking the confirmation link sent to your inbox','Complete identity verification (KYC) with your CNIC, passport, or driver\'s licence','Enable Google Authenticator 2FA in security settings — this is mandatory for safety','Go to Buy Crypto then P2P Trading to deposit PKR using JazzCash or Easypaisa','Find a reputable seller (above 95% completion rate) and complete your first purchase','Navigate to Finance then Binance Earn then Simple Earn to start earning passively'],
    verdict:'Binance is our top recommendation for 95% of crypto beginners in Pakistan and globally. The combination of PKR P2P trading, Simple Earn for passive income, industry-leading SAFU security, and a complete ecosystem makes it the obvious first choice.',
  },
  'crypto-course': {
    name:'Cryptocurrency Secrets Course', rating:4.9, tagline:'The complete system to go from zero crypto knowledge to generating real, ongoing passive income.',
    product:'cryptoCourse', source:'review_course',
    ctaText:'Get Instant Course Access — $47 →',
    features:['5 structured, progressive modules','Beginner to advanced coverage in one system','Trading strategies with real examples','Passive income setup guides (staking, DeFi, Earn)','Binance and TradingView setup walkthroughs','30-day money-back guarantee — zero risk','Lifetime access to all content and updates','No monthly subscription — one-time payment only'],
    pros:['Complete system — not just theory but practical, actionable frameworks','Covers trading, staking, DeFi, and passive income all in one structured place','Written for complete beginners — no jargon, no assumed knowledge','30-day money-back guarantee removes all financial risk','Faster learning path than piecing together free YouTube content','Includes step-by-step platform setup walkthroughs for Binance and TradingView'],
    cons:['Requires a genuine time commitment to complete the full programme','Investment required upfront — though fully covered by the 30-day guarantee','Results depend on actually applying the strategies learned'],
    bonus:'🎁 Exclusive Bonus: 30-day money-back guarantee — if you\'re not satisfied for any reason, get a full refund. Zero financial risk.',
    rating_breakdown:[{label:'Content Quality',score:5.0},{label:'Value for Money',score:5.0},{label:'Beginner Friendly',score:5.0},{label:'Support',score:4.8},{label:'Practicality',score:4.9}],
    who:'Anyone who is serious about building a crypto income stream but does not know where to start, is overwhelmed by conflicting free advice online, or wants to stop guessing and start following a proven framework.',
    steps:['Click Get Instant Access on the course landing page','Complete your secure payment (card, PayPal, or crypto accepted)','Access the course dashboard immediately after payment confirmation','Start with Module 1: Crypto Fundamentals and complete it fully','Progress through each module in the intended order — do not skip ahead','Apply each concept at small scale before scaling up your capital','Use the included Binance and TradingView walkthroughs to set up your tools','Contact support within 30 days for a complete refund if not fully satisfied'],
    verdict:'The Cryptocurrency Secrets course is the single best investment a crypto beginner can make. At $47 with a 30-day money-back guarantee, the financial risk is essentially zero while the potential upside is enormous for anyone who applies what they learn.',
  },
  bybit: {
    name:'Bybit', rating:4.8, tagline:'Top-5 global exchange with massive welcome bonuses up to $30,000 for new users — excellent for beginners and active traders.',
    product:'bybit', source:'review_bybit',
    ctaText:'Open Free Bybit Account →',
    features:['Top-5 exchange by volume globally','Up to $30,000 welcome bonus for new users','350+ cryptocurrency trading pairs','Copy Trading — mirror professional traders','Bybit Earn for passive income','Up to 100x leverage on futures','P2P trading available','Excellent iOS and Android apps'],
    pros:['Massive welcome bonus gives beginners extra capital to learn with','Copy Trading lets beginners profit by mirroring verified professional traders','Clean, intuitive interface designed with beginners in mind','Strong passive earning options through Bybit Earn products','Consistently in top 5 exchanges by daily volume worldwide','Excellent mobile app for trading on the go'],
    cons:['Slightly smaller coin selection compared to Binance','Fewer PKR P2P payment method options than Binance','Newer than Binance — shorter trust track record overall'],
    bonus:'🎁 Exclusive Bonus: Up to $30,000 in deposit and trading bonuses for new users who register via our link.',
    rating_breakdown:[{label:'Welcome Bonus',score:5.0},{label:'Ease of Use',score:4.8},{label:'Security',score:4.7},{label:'Fees',score:4.7},{label:'Features',score:4.8}],
    who:'Bybit is ideal for beginners who want a large welcome bonus to start learning, users who want to try Copy Trading, and active traders looking for a clean, fast exchange with great mobile apps.',
    steps:['Visit Bybit.com and click Sign Up','Enter your email and create a strong password','Verify your email via the confirmation link','Complete KYC identity verification (5–10 minutes)','Claim your welcome bonus in the Rewards Hub section','Deposit funds via P2P or card payment','Navigate to Copy Trade to find and follow a verified professional trader','Set up Bybit Earn to earn passive income on idle holdings'],
    verdict:'Bybit earns its place as a top-3 recommendation — especially for its unmatched welcome bonuses and excellent Copy Trading feature. For maximum PKR P2P options, Binance remains primary. For the best new user bonuses and Copy Trading, Bybit is the clear winner.',
  },
  tradingview: {
    name:'TradingView', rating:4.8, tagline:'Professional chart analysis and trading tools trusted by 50 million traders worldwide — the industry standard.',
    product:'tradingView', source:'review_tradingview',
    ctaText:'Start Using TradingView Free →',
    features:['50M+ active users globally','Real-time data for all crypto pairs worldwide','Hundreds of built-in technical indicators','Custom Pine Script strategy builder and backtester','Millions of community-shared chart analyses','Price alerts via email, push notification, and webhook','Direct exchange integration (Binance, Coinbase, Bybit)','Free plan genuinely powerful for all beginners'],
    pros:['The industry standard — used by every serious professional trader globally','Free plan is genuinely powerful and sufficient for beginners learning TA','Community of 50M+ traders sharing analysis accelerates your learning','Integrates directly with Binance for seamless trading within the chart interface','Mobile app maintains full charting functionality for analysis on the go','Educational resources and tutorials built directly into the platform ecosystem'],
    cons:['Free plan limited to 3 indicators per chart — Pro plan needed for more','Advanced features require a Pro subscription ($15+/month) for heavy users','Can feel overwhelming at first given the enormous breadth of available tools','Not an exchange — you must connect a separate exchange account to trade'],
    bonus:'🎁 Bonus: Free plan is powerful enough to start — no credit card needed. Upgrade to Pro only when you outgrow the free tier.',
    rating_breakdown:[{label:'Chart Quality',score:5.0},{label:'Indicator Library',score:5.0},{label:'Free Plan',score:4.8},{label:'Mobile App',score:4.7},{label:'Community',score:5.0}],
    who:'TradingView is essential for anyone learning technical analysis, actively trading crypto, making data-driven investment decisions, or wanting to understand why prices move rather than relying on emotion and tips.',
    steps:['Go to TradingView.com and click Sign Up in the top right corner','Create a free account with your email or connect via Google account','Search for your desired trading pair in the search bar (e.g., BTCUSDT)','Select the Daily timeframe chart to understand the macro trend direction first','Click Indicators and search for RSI — add it to your chart','Add a second indicator: search for "MA" and add the 200-period moving average','Use the horizontal line tool (H key) to mark key support and resistance levels','Set your first price alert by clicking the alarm clock icon on the toolbar'],
    verdict:'TradingView is a non-negotiable tool for any serious crypto trader or investor. The combination of professional-grade charting, a massive community of shared analysis, and a genuinely useful free plan makes it the only recommendation we make for chart analysis.',
  },
  ledger: {
    name:'Ledger Hardware Wallet', rating:4.9, tagline:'The only truly secure way to store cryptocurrency — hardware-grade offline security for serious crypto holders.',
    product:'ledger', source:'review_ledger',
    ctaText:'Get Your Ledger Wallet →',
    features:['Military-grade hardware security chip','5,500+ supported cryptocurrencies','Completely offline (cold storage) key storage','Bluetooth connectivity (Nano X model)','Ledger Live app for easy management','Multiple device models from $79','Compatible with all major DeFi protocols','Industry-leading 8+ year security track record'],
    pros:['The only way to truly secure large crypto holdings from remote hackers','5,500+ coin support — one device for your entire portfolio','Never been successfully hacked in 8+ years of operation','Bluetooth model enables mobile management without sacrificing security','Ledger Live app makes managing your portfolio easy and intuitive','Essential for anyone holding over $1,000 in cryptocurrency'],
    cons:['Initial cost of $79–$149 — not free like exchange wallets','Slightly more complex setup than exchange wallets for absolute beginners','Physical device can be lost — though funds recoverable via seed phrase'],
    bonus:'🎁 Bonus: Free crypto beginner guide PDF included with every Ledger purchase via our link.',
    rating_breakdown:[{label:'Security',score:5.0},{label:'Coin Support',score:5.0},{label:'Ease of Setup',score:4.5},{label:'App Quality',score:4.8},{label:'Value for Money',score:4.9}],
    who:'Ledger is essential for anyone holding over $1,000 in cryptocurrency, users who want complete sovereign control over their assets, and anyone serious about long-term crypto investing who cannot afford to lose their holdings to hacks.',
    steps:['Purchase your Ledger device from the official Ledger.com website only','Set up the device following the included quick-start guide carefully','Write down your 24-word seed phrase on the provided card — store it safely offline','Download Ledger Live app on your phone or computer','Add your cryptocurrency accounts within Ledger Live','Transfer your crypto from Binance or other exchanges to your Ledger addresses','Verify the receiving address on the device screen before confirming any transfer','Store your physical seed phrase copies in two separate secure physical locations'],
    verdict:'A Ledger hardware wallet is the single most important security upgrade any crypto holder can make. At $79–$149, the cost is trivial compared to what it protects. Anyone holding significant crypto without a hardware wallet is taking an unnecessary and avoidable risk.',
  },
  bitget: {
    name:'Bitget', rating:4.7, tagline:'Top-10 global exchange with industry-leading Copy Trading — automatically mirror professional traders\' positions.',
    product:'bitget', source:'review_bitget',
    ctaText:'Start Trading on Bitget →',
    features:['25M+ registered users in 100+ countries','700+ cryptocurrency trading pairs','Copy Trading — mirror professional traders automatically','Up to 125x leverage on futures trading','Bitget Earn for passive income generation','$300M protection fund for user security','Generous welcome bonus for all new users','P2P trading available in multiple countries including Pakistan'],
    pros:['Copy Trading is genuinely unique and powerful for beginners — learn by profiting','Strong new user bonuses reduce effective entry cost significantly','Excellent for advanced futures and derivatives trading with deep liquidity','Very large selection of altcoin trading pairs beyond just major cryptocurrencies','Clean, modern interface that is easy to navigate even for new traders','Competitive trading fees with BGB token discounts reducing costs further'],
    cons:['Smaller user base than Binance means slightly lower liquidity on some pairs','Copy Trading requires minimum capital to generate proportional position sizes','Futures trading carries extreme risk — absolutely not suitable for beginners','Slightly fewer PKR P2P payment options than Binance for Pakistani users'],
    bonus:'🎁 Exclusive Bonus: Generous new user deposit and trading bonuses. Check the promotions page immediately after signing up.',
    rating_breakdown:[{label:'Copy Trading',score:5.0},{label:'Coin Selection',score:4.9},{label:'Ease of Use',score:4.7},{label:'Security',score:4.6},{label:'Bonuses',score:4.8}],
    who:'Bitget is ideal for users who want to leverage professional traders through Copy Trading while learning, those interested in exploring futures and derivatives trading, and anyone looking for a strong secondary exchange to complement a primary Binance account.',
    steps:['Visit Bitget.com and click Register in the top navigation','Enter your email address and create a secure, unique password','Complete email verification by clicking the link sent to your inbox','Finish KYC identity verification to unlock all features and higher limits','Navigate to Buy Crypto and deposit funds via P2P or card payment','Go to Copy Trade section from the main navigation menu','Filter professional traders by 90-day performance, win rate, and max drawdown carefully','Select a suitable trader and click Copy with your chosen allocation amount to begin'],
    verdict:'Bitget earns its place as our second exchange recommendation alongside Binance — particularly for its Copy Trading feature that gives complete beginners instant access to professional trading expertise. Use Binance as your primary exchange and Bitget for Copy Trading and expanded altcoin access as you grow.',
  },
}

function StarBar({ label, score }) {
  return (
    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
      <span style={{fontSize:12,color:'#6B7280',width:140,flexShrink:0}}>{label}</span>
      <div style={{flex:1,background:'#E5E7EB',borderRadius:100,height:6,overflow:'hidden'}}>
        <div style={{width:`${(score/5)*100}%`,background:G,height:'100%',borderRadius:100}} />
      </div>
      <span style={{fontSize:12,fontWeight:700,color:'#374151',width:28,textAlign:'right'}}>{score}</span>
    </div>
  )
}

export default function ReviewDetail() {
  const { id } = useParams()
  const rev = reviews[id]
  if (!rev) return <Navigate to="/reviews" replace />

  const trackedHref = generateAffiliateLink(rev.product, rev.source, 'main_cta')

  return (
    <>
      <SEOMeta
        title={`${rev.name} Review 2025 — Honest In-Depth Analysis`}
        description={rev.tagline}
        slug={`reviews/${id}`}
        keywords={`${rev.name.toLowerCase()} review, ${rev.name.toLowerCase()} 2025, is ${rev.name.toLowerCase()} safe, ${rev.name.toLowerCase()} tutorial`}
      />

      <section style={{background:'#0A0A0F',padding:'52px 24px 36px'}}>
        <div style={{maxWidth:820,margin:'0 auto'}}>
          <Link to="/reviews" style={{color:'#6B7280',fontSize:13,textDecoration:'none',display:'inline-flex',alignItems:'center',gap:6,marginBottom:18}}>← All Reviews</Link>
          <div style={{display:'flex',gap:10,marginBottom:12,alignItems:'center',flexWrap:'wrap'}}>
            <span style={{color:G,fontSize:16}}>{'★'.repeat(5)}</span>
            <span style={{color:'#fff',fontWeight:700}}>{rev.rating}/5</span>
            <span style={{background:'rgba(201,168,76,0.2)',color:G,fontSize:11,fontWeight:700,padding:'3px 10px',borderRadius:100,textTransform:'uppercase',letterSpacing:1}}>Reviewed 2025</span>
          </div>
          <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(22px,5vw,38px)',fontWeight:800,color:'#fff',marginBottom:10}}>{rev.name} Review</h1>
          <p style={{fontSize:16,color:'#9CA3AF',lineHeight:1.7,marginBottom:24}}>{rev.tagline}</p>
          <CTAButton href={trackedHref} large>{rev.ctaText}</CTAButton>
        </div>
      </section>

      <section style={{padding:'48px 24px 64px',background:'#F8F7F3'}}>
        <div style={{maxWidth:820,margin:'0 auto',display:'flex',flexDirection:'column',gap:24}}>

          {/* Ad slot top */}
          <AdsterraUnit size="728x90" />

          {/* Key Features */}
          <div style={{background:'#fff',borderRadius:14,padding:28,border:'1px solid #E5E7EB'}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:20,fontWeight:800,marginBottom:16}}>Key Features</h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:10}}>
              {rev.features.map(f=>(
                <div key={f} style={{display:'flex',gap:8,alignItems:'flex-start'}}>
                  <span style={{color:'#10B981',fontWeight:700,flexShrink:0}}>✓</span>
                  <span style={{fontSize:13,color:'#374151',lineHeight:1.5}}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rating Breakdown */}
          <div style={{background:'#fff',borderRadius:14,padding:28,border:'1px solid #E5E7EB'}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:20,fontWeight:800,marginBottom:16}}>Rating Breakdown</h2>
            {rev.rating_breakdown.map(r => <StarBar key={r.label} label={r.label} score={r.score} />)}
            <div style={{marginTop:14,paddingTop:14,borderTop:'1px solid #F3F4F6',display:'flex',alignItems:'center',gap:10}}>
              <span style={{fontSize:13,color:'#6B7280',fontWeight:600}}>Overall Score:</span>
              <span style={{color:G,fontSize:16}}>{'★'.repeat(5)}</span>
              <span style={{fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:800,fontSize:18}}>{rev.rating}/5</span>
            </div>
          </div>

          {/* Pros and Cons */}
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:16}}>
            <div style={{background:'#fff',borderRadius:14,padding:24,border:'1px solid #E5E7EB'}}>
              <h3 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:16,fontWeight:800,color:'#10B981',marginBottom:14}}>✓ Pros</h3>
              {rev.pros.map(p=><p key={p} style={{fontSize:13,color:'#374151',lineHeight:1.6,marginBottom:8,paddingLeft:14,borderLeft:'3px solid #10B981'}}>{p}</p>)}
            </div>
            <div style={{background:'#fff',borderRadius:14,padding:24,border:'1px solid #E5E7EB'}}>
              <h3 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:16,fontWeight:800,color:'#EF4444',marginBottom:14}}>✗ Cons</h3>
              {rev.cons.map(c=><p key={c} style={{fontSize:13,color:'#374151',lineHeight:1.6,marginBottom:8,paddingLeft:14,borderLeft:'3px solid #EF4444'}}>{c}</p>)}
            </div>
          </div>

          {/* Bonus Section */}
          <div style={{background:'linear-gradient(135deg,#ECFDF5,#D1FAE5)',border:'2px solid #6EE7B7',borderRadius:14,padding:24}}>
            <p style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:16,fontWeight:800,color:'#065F46',marginBottom:6}}>Exclusive Bonus</p>
            <p style={{fontSize:14,color:'#047857',lineHeight:1.6}}>{rev.bonus}</p>
          </div>

          {/* CTA Mid */}
          <CTABlock
            title={`Ready to try ${rev.name}?`}
            benefits={['Trusted platform','Proven results','Start today']}
            buttonText={rev.ctaText}
            buttonHref={trackedHref}
            urgency="Click the button to see current offers and bonuses"
            variant="dark"
          />

          {/* Who should use */}
          <div style={{background:'#0A0A0F',borderRadius:14,padding:24}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:17,fontWeight:800,color:G,marginBottom:10}}>Who Should Use {rev.name}?</h2>
            <p style={{color:'#D1D5DB',fontSize:14,lineHeight:1.7}}>{rev.who}</p>
          </div>

          {/* Step-by-step */}
          <div style={{background:'#fff',borderRadius:14,padding:28,border:'1px solid #E5E7EB'}}>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:20,fontWeight:800,marginBottom:20}}>How to Get Started — Step by Step</h2>
            {rev.steps.map((step,i)=>(
              <div key={step} style={{display:'flex',gap:14,marginBottom:14,alignItems:'flex-start'}}>
                <div style={{width:28,height:28,background:G,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:800,fontSize:12,color:'#0A0A0F',flexShrink:0}}>{i+1}</div>
                <p style={{fontSize:14,color:'#374151',lineHeight:1.6,margin:0,paddingTop:4}}>{step}</p>
              </div>
            ))}
            <div style={{marginTop:24}}><CTAButton href={trackedHref} center large>{rev.ctaText}</CTAButton></div>
          </div>

          {/* Email capture */}
          <InlineLeadForm source={`review_${id}`} />

          {/* Verdict */}
          <div style={{background:'linear-gradient(135deg,#0A0A0F,#1A1A2E)',borderRadius:14,padding:28,border:'1px solid rgba(201,168,76,0.3)',textAlign:'center'}}>
            <p style={{fontSize:11,letterSpacing:2,textTransform:'uppercase',color:G,marginBottom:8}}>Our Final Verdict</p>
            <p style={{fontSize:15,color:'#D1D5DB',lineHeight:1.7,maxWidth:600,margin:'0 auto 22px'}}>{rev.verdict}</p>
            <CTAButton href={trackedHref} large>{rev.ctaText}</CTAButton>
          </div>

          {/* Bottom ad */}
          <AdsterraUnit size="728x90" />
        </div>
      </section>
    </>
  )
}
