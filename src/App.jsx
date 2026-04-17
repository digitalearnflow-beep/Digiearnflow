import { Routes, Route } from 'react-router-dom'
import { Navbar, Footer, StickyCTA, WAButton, ExitPopup, LeadPopup } from './components'
import { useSocialBar } from './components/AdUnit'
import { ScrollProgress } from './components/animations'
import VoiceAgent from './components/VoiceAgent'
import Home          from './pages/Home'
import Start         from './pages/Start'
import Blog          from './pages/Blog'
import BlogPost      from './pages/BlogPost'
import Reviews       from './pages/Reviews'
import ReviewDetail  from './pages/ReviewDetail'
import Compare       from './pages/Compare'
import CompareDetail from './pages/CompareDetail'
import StartEarning  from './pages/StartEarning'
import CategoryPage  from './pages/CategoryPage'
import Privacy       from './pages/legal/Privacy'
import Terms         from './pages/legal/Terms'
import Disclaimer    from './pages/legal/Disclaimer'
import NotFound      from './pages/NotFound'

export default function App() {
  useSocialBar()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Gold scroll progress bar */}
      <ScrollProgress />

      <Navbar />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/start"          element={<Start />} />
          <Route path="/blog"           element={<Blog />} />
          <Route path="/blog/:slug"     element={<BlogPost />} />
          <Route path="/reviews"        element={<Reviews />} />
          <Route path="/reviews/:id"    element={<ReviewDetail />} />
          <Route path="/compare"        element={<Compare />} />
          <Route path="/compare/:id"    element={<CompareDetail />} />
          <Route path="/start-earning"  element={<StartEarning />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/privacy"        element={<Privacy />} />
          <Route path="/terms"          element={<Terms />} />
          <Route path="/disclaimer"     element={<Disclaimer />} />
          <Route path="*"               element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      {/* ── Floating UI elements ── */}
      <StickyCTA />
      <WAButton />
      <ExitPopup />
      <LeadPopup />

      {/* ── 🎙️ VOICE AGENT — Always available ── */}
      <VoiceAgent />
    </div>
  )
}
