// ============================================================
// MULTI-NICHE AFFILIATE LINK SYSTEM — CryptoEdge
// Each niche has its own affiliate link. NEVER cross-link.
// ============================================================

export const MAIN_REF_ID = 'cryptoedge2025'

// ── Raw base links (edit here to update everywhere) ──
const RAW = {
  // NICHE: Crypto
  cryptoCourse:   'http://heikoboos.com/the-cryptocurrency-secrets#aff=FussionFashion',
  binance:        'https://www.binance.com/en/register?ref=CRYPTOEDGE',
  bitget:         'https://www.bitget.com/en/referral?from=CRYPTOEDGE',
  tradingView:    'https://www.tradingview.com/?aff_id=cryptoedge',
  bybit:          'https://www.bybit.com/en/register?affiliate_id=CRYPTOEDGE',
  ledger:         'https://shop.ledger.com/?r=cryptoedge',
  coinLedger:     'https://coinledger.io/?via=cryptoedge',

  // NICHE: Business & Investment (Digistore24)
  business:       'https://www.checkout-ds24.com/redir/610042/FussionFashion/',

  // NICHE: E-Books (Digistore24)
  ebooks:         'https://www.checkout-ds24.com/redir/633271/FussionFashion/',

  // NICHE: Marketing Bundles (Digistore24)
  marketing:      'https://www.checkout-ds24.com/redir/625030/FussionFashion/',

  whatsapp:       'https://wa.me/923001234567?text=Hi%2C%20I%20want%20to%20learn%20more',
}

// ── UTM tracking generator ──
export function generateAffiliateLink(product, source = 'site', campaign = 'general') {
  const base = RAW[product]
  if (!base) return '#'
  const separator = base.includes('?') ? '&' : '?'
  return `${base}${separator}ref=${MAIN_REF_ID}&utm_source=${source}&utm_medium=affiliate&utm_campaign=${campaign}`
}

// ── Pre-built global links ──
export const LINKS = {
  cryptoCourse:  generateAffiliateLink('cryptoCourse', 'global', 'main_cta'),
  binance:       generateAffiliateLink('binance',      'global', 'main_cta'),
  bitget:        generateAffiliateLink('bitget',       'global', 'main_cta'),
  tradingView:   generateAffiliateLink('tradingView',  'global', 'main_cta'),
  bybit:         generateAffiliateLink('bybit',        'global', 'main_cta'),
  ledger:        generateAffiliateLink('ledger',       'global', 'main_cta'),
  coinLedger:    generateAffiliateLink('coinLedger',   'global', 'main_cta'),
  business:      generateAffiliateLink('business',     'global', 'main_cta'),
  ebooks:        generateAffiliateLink('ebooks',       'global', 'main_cta'),
  marketing:     generateAffiliateLink('marketing',    'global', 'main_cta'),
  whatsapp:      RAW.whatsapp,
}

// ── Category → affiliate link mapping (NEVER cross-link) ──
export const CATEGORY_LINKS = {
  crypto:    { link: LINKS.cryptoCourse,  label: 'Get Crypto Course →',         cta: 'Start Learning Crypto →' },
  'Crypto':  { link: LINKS.cryptoCourse,  label: 'Get Crypto Course →',         cta: 'Start Learning Crypto →' },
  'Beginner':{ link: LINKS.cryptoCourse,  label: 'Get Crypto Course →',         cta: 'Start Learning Crypto →' },
  'Trading': { link: LINKS.cryptoCourse,  label: 'Get Crypto Course →',         cta: 'Master Crypto Trading →' },
  'Passive Income':{ link: LINKS.cryptoCourse, label: 'Get Crypto Course →',    cta: 'Build Passive Income →'  },
  business:  { link: LINKS.business,      label: 'Start Your Business →',       cta: 'Get Business System →'   },
  'Business':{ link: LINKS.business,      label: 'Start Your Business →',       cta: 'Get Business System →'   },
  ebooks:    { link: LINKS.ebooks,        label: 'Get E-Books Bundle →',        cta: 'Access E-Books →'        },
  'E-Books': { link: LINKS.ebooks,        label: 'Get E-Books Bundle →',        cta: 'Access E-Books →'        },
  marketing: { link: LINKS.marketing,     label: 'Get Marketing Bundle →',      cta: 'Get Marketing Tools →'   },
  'Marketing':{ link: LINKS.marketing,   label: 'Get Marketing Bundle →',      cta: 'Get Marketing Tools →'   },
}

export function getCategoryLink(category) {
  return CATEGORY_LINKS[category] || CATEGORY_LINKS['crypto']
}

// ── Real Ad Scripts ──
export const ADS = {
  // Adsterra banner keys (real)
  adsterra: {
    enabled: true,
    key728x90:  '09802b8cb719e281979d9cf93ccae9df',
    key320x50:  'a79e47e443b25417ae5849601d867ae5',
  },
  // PropellerAds / profitablecpmrate (real)
  propeller: {
    enabled: true,
    socialBarSrc:  'https://pl29145513.profitablecpmratenetwork.com/8d/11/7d/8d117d151f82e033dc40d3bd83b1993c.js',
    nativeSrc:     'https://pl29145521.profitablecpmratenetwork.com/d0d80c3d97b13709eb67d685681c1f90/invoke.js',
    nativeContainerId: 'd0d80c3d97b13709eb67d685681c1f90',
  },
}
