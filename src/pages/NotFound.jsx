import { Link } from 'react-router-dom'
import { SEOMeta } from '../components'

export default function NotFound() {
  return (
    <>
      <SEOMeta title="Page Not Found" description="The page you are looking for does not exist." />
      <section style={{background:'#0A0A0F',minHeight:'70vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'48px 24px',textAlign:'center'}}>
        <div>
          <div style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:100,fontWeight:800,color:'rgba(201,168,76,0.1)',lineHeight:1,marginBottom:8}}>404</div>
          <h1 style={{fontFamily:'Bricolage Grotesque, sans-serif',fontSize:32,fontWeight:800,color:'#fff',marginBottom:12}}>Page Not Found</h1>
          <p style={{color:'#9CA3AF',fontSize:15,lineHeight:1.7,marginBottom:32,maxWidth:380,margin:'0 auto 32px'}}>The page you are looking for does not exist or has been moved. Head back to the homepage or explore our free crypto guides.</p>
          <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}>
            <Link to="/" style={{background:'#C9A84C',color:'#0A0A0F',padding:'12px 28px',borderRadius:8,textDecoration:'none',fontWeight:700,fontSize:15}}>Go Home</Link>
            <Link to="/blog" style={{background:'transparent',color:'#D1D5DB',padding:'12px 28px',borderRadius:8,textDecoration:'none',fontWeight:500,fontSize:15,border:'1px solid rgba(255,255,255,0.15)'}}>Read Free Guides</Link>
          </div>
        </div>
      </section>
    </>
  )
}
