import { SEOMeta } from '../../components'
import { LINKS } from '../../data/links'

function LegalPage({ title, children }) {
  return (
    <>
      <section style={{background:'#0A0A0F',padding:'48px 24px 32px'}}>
        <div style={{maxWidth:760,margin:'0 auto'}}>
          <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:'clamp(22px,4vw,36px)',fontWeight:800,color:'#fff'}}>{title}</h1>
          <p style={{color:'#6B7280',fontSize:14,marginTop:6}}>Last updated: April 2025</p>
        </div>
      </section>
      <section style={{padding:'48px 24px 64px',background:'#F8F7F3'}}>
        <div style={{maxWidth:760,margin:'0 auto',background:'#fff',borderRadius:14,padding:'40px 32px',border:'1px solid #E5E7EB'}}>
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  )
}

export function Privacy() {
  return (
    <>
      <SEOMeta title="Privacy Policy" description="CryptoEdge privacy policy — how we collect, use, and protect your personal data." />
      <LegalPage title="Privacy Policy">
        <h2>1. Information We Collect</h2>
        <p>CryptoEdge operates the website cryptoedge.netlify.app. We collect usage data (pages visited, time spent, referral sources), device information (browser type, operating system, IP address), and any information you voluntarily provide through contact or signup forms.</p>
        <h2>2. How We Use Your Information</h2>
        <p>We use collected data to provide and maintain our website, analyse how visitors use our content in order to improve it, monitor for technical issues, and comply with any legal obligations applicable to us.</p>
        <h2>3. Cookies</h2>
        <p>We use cookies and similar tracking technologies to track activity on our website. You can instruct your browser to refuse all cookies, but some features of the website may not function correctly without them enabled.</p>
        <h2>4. Third-Party Services and Ad Networks</h2>
        <p>Our website contains links to third-party sites including Binance, Bitget, TradingView, and the Cryptocurrency Secrets course. We also use advertising networks including Adsterra and Google AdSense to display advertisements. These services have their own independent privacy policies. Ad network cookies may be used to serve you relevant advertisements based on your browsing activity.</p>
        <h2>5. Advertising</h2>
        <p>We use Adsterra and Google AdSense advertising networks to display advertisements on our website. These advertising partners may use cookies and similar tracking technologies to serve relevant ads based on your visits to our website and other websites. You may opt out of personalised advertising by visiting the relevant opt-out pages for each network.</p>
        <h2>6. Affiliate Links</h2>
        <p>Our website participates in affiliate marketing programmes. When you click on affiliate links on our website and make a purchase or complete a signup, we may receive a commission at no additional cost to you. Please see our Affiliate Disclaimer for complete details.</p>
        <h2>7. Data Security</h2>
        <p>We implement appropriate technical measures to protect your personal information. No method of internet transmission or electronic storage is 100% secure, and we cannot guarantee absolute security of your data at all times.</p>
        <h2>8. Children's Privacy</h2>
        <p>Our website is not directed to children under 18. We do not knowingly collect personal information from children under 18. If you believe your child has provided us with personal data, please contact us immediately.</p>
        <h2>9. Changes</h2>
        <p>We may update our privacy policy from time to time. We will notify you of changes by posting the new policy on this page with an updated date at the top.</p>
        <h2>10. Contact</h2>
        <p>If you have any questions about this privacy policy, please contact us through our website and we will respond within a reasonable timeframe.</p>
      </LegalPage>
    </>
  )
}

export function Terms() {
  return (
    <>
      <SEOMeta title="Terms & Conditions" description="CryptoEdge terms and conditions of use." />
      <LegalPage title="Terms & Conditions">
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using CryptoEdge (cryptoedge.netlify.app), you accept and agree to be bound by these terms. If you do not agree, please do not use our website. These terms apply to all visitors, users, and others who access or use the website.</p>
        <h2>2. Use of the Website</h2>
        <p>CryptoEdge is an informational and educational website about cryptocurrency. Content is intended for general informational and educational purposes only. You agree to use this website for lawful purposes only and in a manner that does not infringe the rights of others.</p>
        <h2>3. No Financial Advice</h2>
        <p><strong>IMPORTANT:</strong> The content on CryptoEdge is provided for informational and educational purposes only and does not constitute financial, investment, legal, or tax advice. Nothing on this website should be construed as a solicitation, recommendation, or offer to buy, sell, or hold any cryptocurrency or other financial instrument.</p>
        <p>Cryptocurrency investments involve significant risk, including the possible loss of all capital invested. Past performance is not indicative of future results. You should always conduct your own research and consult with a qualified financial adviser before making any investment decisions.</p>
        <h2>4. Affiliate and Ad Relationships</h2>
        <p>CryptoEdge participates in affiliate marketing programmes and displays advertisements through Adsterra and Google AdSense. We may receive compensation when you click on affiliate links or through ad impressions and clicks. This compensation may influence how and where products appear on this website. Our editorial content and recommendations are always our honest opinion regardless of commercial relationships.</p>
        <h2>5. Accuracy of Information</h2>
        <p>We make reasonable efforts to ensure information on our website is accurate and up to date. However, cryptocurrency markets, regulations, platform features, and fee structures change frequently. We cannot guarantee that all information is current, complete, or accurate at any given time. Always verify information directly with the relevant platforms before making decisions.</p>
        <h2>6. Third-Party Links</h2>
        <p>Our website contains links to third-party websites and services. These links are provided for your convenience only. We have no control over the content or availability of those sites and shall not be responsible for any harm arising from your use of third-party websites linked from our site.</p>
        <h2>7. Intellectual Property</h2>
        <p>The content, design, and layout of this website are owned by or licensed to CryptoEdge and are protected by copyright and other intellectual property laws. You may not reproduce or distribute content without our express written permission, except for personal non-commercial use.</p>
        <h2>8. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, CryptoEdge and its operators shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the website, any content on the website, or any third-party services accessed through the website.</p>
        <h2>9. Risk Warning</h2>
        <p>Cryptocurrency trading and investing carries a high level of risk. The cryptocurrency market is highly volatile and prices can move dramatically in very short periods. Never invest money that you cannot afford to lose. Always seek independent financial advice if necessary before investing.</p>
        <h2>10. Changes to Terms</h2>
        <p>We reserve the right to modify these terms at any time. Continued use of the website following any changes constitutes your acceptance of the new terms.</p>
      </LegalPage>
    </>
  )
}

export function Disclaimer() {
  const affiliates = [
    { name:'Binance', link:LINKS.binance, desc:'When you click our Binance links and create an account, we may earn a referral commission based on your trading activity. This does not affect the fees you pay — Binance referral commissions are paid by Binance from their own revenue, not from you.' },
    { name:'Bitget', link:LINKS.bitget, desc:'When you click our Bitget links and create an account or begin trading, we may earn a referral commission. This does not affect the fees charged to you as a trader on the Bitget platform in any way.' },
    { name:'TradingView', link:LINKS.tradingView, desc:'When you sign up for TradingView through our links and subscribe to a paid plan, we may earn an affiliate commission. The free plan is available at no cost with no commission involved for that option.' },
    { name:'Cryptocurrency Secrets Course', link:LINKS.cryptoCourse, desc:'When you purchase the Cryptocurrency Secrets course through our links, we earn an affiliate commission. The price you pay is identical regardless of whether you click our affiliate link or navigate directly to the course page.' },
  ]
  return (
    <>
      <SEOMeta title="Affiliate Disclaimer" description="CryptoEdge affiliate disclaimer — full transparency on our affiliate relationships and how we earn commissions." />
      <LegalPage title="Affiliate Disclaimer">
        <div style={{background:'#FEF9ED',border:'2px solid #F0D080',borderRadius:10,padding:20,marginBottom:24}}>
          <p style={{fontSize:14,color:'#374151',lineHeight:1.7,margin:0}}><strong>Important Disclosure:</strong> CryptoEdge participates in affiliate marketing programmes. Some links on this website are affiliate links. If you click on these links and make a purchase or sign up for a service, we may receive a commission at no additional cost to you. This page provides complete transparency about every affiliate relationship we maintain.</p>
        </div>

        <h2>Our Editorial Commitment</h2>
        <ul>
          <li>We only recommend products and services we have personally researched and genuinely believe provide real value to our audience.</li>
          <li>Our affiliate relationships never influence the order in which platforms are presented or the ratings we assign to them.</li>
          <li>We would provide the same recommendations regardless of whether affiliate programmes existed for these products.</li>
          <li>We honestly disclose all negative aspects of recommended products alongside positive attributes in our reviews.</li>
          <li>We do not recommend products we do not believe in, regardless of commission rates offered by any programme.</li>
        </ul>

        <h2>Our Current Affiliate Relationships</h2>
        {affiliates.map(a=>(
          <div key={a.name} style={{borderBottom:'1px solid #F3F4F6',paddingBottom:16,marginBottom:16}}>
            <p style={{fontWeight:700,fontSize:15,marginBottom:6}}>{a.name} — <a href={a.link} target="_blank" rel="noopener" style={{color:'#C9A84C',fontSize:13}}>Visit →</a></p>
            <p style={{fontSize:13,color:'#6B7280',lineHeight:1.6,margin:0}}>{a.desc}</p>
          </div>
        ))}

        <h2>Advertising Networks</h2>
        <p>In addition to affiliate links, CryptoEdge displays advertisements through <strong>Adsterra</strong> and <strong>Google AdSense</strong> on blog pages of this website. These ad networks pay us based on ad impressions and clicks. The landing page (/start-earning) does not display any advertisements — only affiliate content.</p>

        <div style={{background:'#F0FDF4',border:'1px solid #A7F3D0',borderRadius:10,padding:18,marginTop:20}}>
          <p style={{fontSize:14,color:'#065F46',lineHeight:1.6,margin:0}}><strong>Important:</strong> Using our affiliate links does not increase the price you pay for any product or service. In some cases, using our links may provide you with additional benefits such as reduced trading fees or exclusive bonuses available only to referred users. We always disclose when a link is an affiliate link throughout our content.</p>
        </div>
      </LegalPage>
    </>
  )
}
