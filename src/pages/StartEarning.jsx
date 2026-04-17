import { SEOMeta, CTABlock, InlineLeadForm } from '../components'
import { Reveal, Card3D, GoldDivider } from '../components/animations'
import { generateAffiliateLink } from '../data/links'

const G = '#C9A84C'

const steps = [
  {
    num:'01', title:'Get the Knowledge System',
    desc:'The biggest beginner mistake is investing before understanding. The Cryptocurrency Secrets course gives you a complete A-Z framework — from wallets and exchanges to trading strategies and passive income.',
    product:'cryptoCourse', cta:'Get the Course — $47 →', campaign:'start_step1',
    icon:'📚',
  },
  {
    num:'02', title:'Open Your Binance Account',
    desc:'Binance is the world\'s safest, largest exchange. Create a free account, complete KYC in 5 minutes, and set up P2P to deposit in PKR using JazzCash or Easypaisa.',
    product:'binance', cta:'Open Free Binance Account →', campaign:'start_step2',
    icon:'🏦',
  },
  {
    num:'03', title:'Claim Bybit Welcome Bonus',
    desc:'Open a Bybit account to claim up to $30,000 in welcome rewards. Use as your second exchange for Copy Trading and access to 350+ more altcoins with lower barriers.',
    product:'bybit', cta:'Claim Bybit Bonus →', campaign:'start_step3',
    icon:'🎁',
  },
  {
    num:'04', title:'Set Up TradingView for Charts',
    desc:'Free, professional-grade chart analysis used by 50M+ traders. Add RSI and the 200-day moving average to start making data-driven decisions instead of guessing.',
    product:'tradingView', cta:'Try TradingView Free →', campaign:'start_step4',
    icon:'📊',
  },
  {
    num:'05', title:'Secure Your Holdings with Ledger',
    desc:'Once you hold over $1,000 in crypto, move it to a Ledger hardware wallet. The only way to truly protect your assets from remote hackers and exchange risks.',
    product:'ledger', cta:'Get Ledger Wallet →', campaign:'start_step5',
    icon:'🔒',
  },
  {
    num:'06', title:'Automate Your Crypto Taxes',
    desc:'CoinLedger automatically imports your transaction history from Binance and other exchanges and generates IRS-ready tax reports in minutes — saving hours of work.',
    product:'coinLedger', cta:'Try CoinLedger →', campaign:'start_step6',
    icon:'🧾',
  },
]

const faqs = [
  {q:'How much money do I need to start?',a:'As little as $50–$100. Start small, learn the system, then scale as your confidence and knowledge grow. The most important investment is the course — not capital.'},
  {q:'Is crypto legal in Pakistan?',a:'Not officially regulated but not explicitly banned. Millions of Pakistanis use Binance P2P daily. Always check the latest local regulations for any updates.'},
  {q:'How long before I earn my first passive income?',a:'You can start earning staking rewards within 24 hours of depositing on Binance Simple Earn. Meaningful income scales with your capital and knowledge over weeks to months.'},
  {q:'What\'s the safest strategy for beginners?',a:'Buy-and-hold Bitcoin and Ethereum on Binance while staking idle funds for passive income. Avoid leverage and altcoins until you have solid fundamentals from the course.'},
  {q:'Do I need a hardware wallet from day one?',a:'Not if you\'re under $1,000. Start on Binance (protected by the $1B+ SAFU fund). Upgrade to a Ledger hardware wallet when your holdings grow past $1,000.'},
]

export default function StartEarning() {
  return (
    <>
      <SEOMeta
        title="Start Earning With Crypto — Your Complete Roadmap"
        description="The exact 6-step roadmap to start earning with cryptocurrency — from your first account to passive income on autopilot. Beginner-friendly and proven."
        slug="start-earning"
        keywords="how to start with crypto, crypto beginner roadmap, earn with cryptocurrency, crypto passive income guide"
      />

      {/* Hero */}
      <section style={{background:'#0A0A0F',padding:'72px 24px',textAlign:'center'}}>
        <div style={{maxWidth:700,margin:'0 auto'}}>
          <div style={{display:'inline-block',background:'rgba(201,168,76,0.15)',border:'1px solid rgba(201,168,76,0.35)',color:'#F0D080',fontSize:11,letterSpacing:2,textTransform:'uppercase',padding:'6px 18px',borderRadius:100,marginBottom:24}}>Step-by-step roadmap</div>
          <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(28px,6vw,50px)',fontWeight:800,color:'#fff',lineHeight:1.1,marginBottom:18}}>Your Complete Roadmap<br /><span style={{color:G}}>to Earning With Crypto</span></h1>
          <p style={{fontSize:16,color:'#9CA3AF',lineHeight:1.7,marginBottom:32}}>Follow these 6 steps in order. Each one builds on the last. Thousands of beginners have used this exact path to build real passive income with cryptocurrency.</p>
          <a href={generateAffiliateLink('cryptoCourse','start_earning','hero_cta')} target="_blank" rel="noopener"
            style={{background:G,color:'#0A0A0F',padding:'16px 36px',borderRadius:8,fontWeight:800,fontSize:16,textDecoration:'none',display:'inline-block'}}>
            Start with Step 1 →
          </a>
          <p style={{fontSize:12,color:'#4B5563',marginTop:10}}>30-day money-back guarantee · No prior experience needed</p>
        </div>
      </section>

      {/* 6 Steps */}
      <section style={{background:'#F8F7F3',padding:'64px 24px'}}>
        <div style={{maxWidth:900,margin:'0 auto'}}>
          <div style={{display:'flex',flexDirection:'column',gap:20}}>
            {steps.map((step, i) => (
              <div key={step.num} style={{background:'#fff',border:'1px solid #E5E7EB',borderRadius:16,padding:32,display:'flex',gap:24,flexWrap:'wrap',alignItems:'flex-start'}}>
                <div style={{textAlign:'center',minWidth:60}}>
                  <div style={{fontSize:36,marginBottom:4}}>{step.icon}</div>
                  <div style={{fontFamily:'Bricolage Grotesque, sans-serif',fontWeight:800,fontSize:22,color:G}}>{step.num}</div>
                </div>
                <div style={{flex:1,minWidth:220}}>
                  <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:20,fontWeight:800,color:'#0A0A0F',marginBottom:8}}>{step.title}</h2>
                  <p style={{fontSize:14,color:'#6B7280',lineHeight:1.7,marginBottom:16}}>{step.desc}</p>
                  <a href={generateAffiliateLink(step.product,'start_earning',step.campaign)} target="_blank" rel="noopener"
                    style={{display:'inline-block',background:i===0?G:'#0A0A0F',color:i===0?'#0A0A0F':'#fff',padding:'11px 22px',borderRadius:8,fontWeight:700,fontSize:14,textDecoration:'none'}}>
                    {step.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Email capture */}
      <section style={{background:'#0A0A0F',padding:'48px 24px'}}>
        <div style={{maxWidth:700,margin:'0 auto'}}>
          <InlineLeadForm source="start_earning" />
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{background:'#F8F7F3',padding:'64px 24px'}}>
        <div style={{maxWidth:760,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:36}}>
            <p style={{fontSize:12,letterSpacing:2,textTransform:'uppercase',color:G,marginBottom:8}}>FAQ</p>
            <h2 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(22px,4vw,32px)',fontWeight:800}}>Common Questions</h2>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:14}}>
            {faqs.map(faq=>(
              <div key={faq.q} style={{background:'#fff',border:'1px solid #E5E7EB',borderRadius:12,padding:20}}>
                <h3 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:15,fontWeight:700,color:'#0A0A0F',marginBottom:8}}>{faq.q}</h3>
                <p style={{fontSize:13,color:'#6B7280',lineHeight:1.7}}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTABlock
        title="Ready to start your crypto journey?"
        benefits={['Complete A-Z system','Trading + passive income','30-day guarantee']}
        buttonText="Get The Crypto Course — $47 →"
        buttonHref={generateAffiliateLink('cryptoCourse','start_earning','bottom_cta')}
        urgency="⚡ $47 one-time — no subscription, lifetime access"
        variant="gold"
      />
    </>
  )
}
