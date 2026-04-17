import { useEffect, useRef, useState } from 'react'
import { ADS } from '../data/links'

// ─────────────────────────────────────────────────────────────
//  BannerAd — Adsterra 728×90 (desktop) with real script
//  PLACEMENT: Top + end of blog posts (desktop only)
// ─────────────────────────────────────────────────────────────
export function BannerAd({ position = 'top' }) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!ref.current || loaded) return
    setLoaded(true)

    // Clear previous ads on route change
    ref.current.innerHTML = ''

    const s1 = document.createElement('script')
    s1.type = 'text/javascript'
    s1.text = `
      atOptions = {
        'key' : '${ADS.adsterra.key728x90}',
        'format' : 'iframe',
        'height' : 90,
        'width' : 728,
        'params' : {}
      };
    `
    const s2 = document.createElement('script')
    s2.type = 'text/javascript'
    s2.src = `https://www.highperformanceformat.com/${ADS.adsterra.key728x90}/invoke.js`
    s2.async = true

    ref.current.appendChild(s1)
    ref.current.appendChild(s2)
  }, []) // run once per mount

  return (
    <div className="banner-ad-wrap" style={{
      maxWidth: 728, margin: '20px auto', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div ref={ref} style={{ minHeight: 90, width: '100%' }} />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
//  MobileAd — Adsterra 320×50 (mobile only)
//  PLACEMENT: Inside blog content + sticky bottom on mobile
// ─────────────────────────────────────────────────────────────
export function MobileAd({ sticky = false }) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!ref.current || loaded) return
    setLoaded(true)
    ref.current.innerHTML = ''

    const s1 = document.createElement('script')
    s1.type = 'text/javascript'
    s1.text = `
      atOptions = {
        'key' : '${ADS.adsterra.key320x50}',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    `
    const s2 = document.createElement('script')
    s2.type = 'text/javascript'
    s2.src = `https://www.highperformanceformat.com/${ADS.adsterra.key320x50}/invoke.js`
    s2.async = true

    ref.current.appendChild(s1)
    ref.current.appendChild(s2)
  }, [])

  const stickyStyle = sticky ? {
    position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 500,
    background: '#fff', boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
    display: 'flex', justifyContent: 'center', padding: '4px 0',
  } : {
    display: 'flex', justifyContent: 'center', margin: '16px auto',
    overflow: 'hidden',
  }

  return (
    <div className="mobile-ad-wrap" style={stickyStyle}>
      <div ref={ref} style={{ minHeight: 50, width: 320 }} />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
//  NativeAd — PropellerAds / profitablecpmratenetwork
//  PLACEMENT: Middle of blog posts (natural content flow)
// ─────────────────────────────────────────────────────────────
export function NativeAd() {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const containerId = ADS.propeller.nativeContainerId

  useEffect(() => {
    if (!ref.current || loaded) return
    setLoaded(true)
    ref.current.innerHTML = ''

    // Create the container div
    const container = document.createElement('div')
    container.id = `container-${containerId}`

    // Load the native ad script
    const s = document.createElement('script')
    s.async = true
    s.setAttribute('data-cfasync', 'false')
    s.src = ADS.propeller.nativeSrc

    ref.current.appendChild(container)
    ref.current.appendChild(s)
  }, [])

  return (
    <div className="native-ad-wrap" style={{
      margin: '28px 0', padding: '4px 0',
      borderTop: '1px solid rgba(0,0,0,0.06)',
      borderBottom: '1px solid rgba(0,0,0,0.06)',
    }}>
      <div ref={ref} />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
//  SocialBarAd — loads the global social bar ONCE via hook
//  Call useSocialBar() in App.jsx — NOT as a component
// ─────────────────────────────────────────────────────────────
export function useSocialBar() {
  useEffect(() => {
    if (document.querySelector('[data-social-bar="1"]')) return // prevent duplicate
    const s = document.createElement('script')
    s.src = ADS.propeller.socialBarSrc
    s.async = true
    s.setAttribute('data-social-bar', '1')
    document.body.appendChild(s)
    return () => {
      // Don't remove on unmount — it's global
    }
  }, [])
}

// ─────────────────────────────────────────────────────────────
//  Legacy exports (backward-compatible)
// ─────────────────────────────────────────────────────────────
export function AdsterraUnit({ size = '728x90' }) {
  return size === '320x50' ? <MobileAd /> : <BannerAd />
}
export function MonetagUnit() { return <NativeAd /> }
export function AdBlock() {
  return <div><BannerAd /><NativeAd /></div>
}
