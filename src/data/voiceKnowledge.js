// ============================================================
// VOICE AGENT KNOWLEDGE BASE — CryptoEdge
// Website content mapped to user intents + spoken responses
// ============================================================

import { LINKS, generateAffiliateLink } from './links'

// ── Voice personality & style ──
export const VOICE_CONFIG = {
  rate:   0.92,    // slightly slower than default — professional pacing
  pitch:  1.05,    // slightly warmer
  volume: 1.0,
  // Preferred voice names (browser will pick best available)
  preferredVoices: [
    'Google UK English Female',
    'Google UK English Male',
    'Microsoft Zira - English (United States)',
    'Microsoft David - English (United States)',
    'Samantha',
    'Alex',
    'en-GB',
    'en-US',
  ],
}

// ── Greeting messages (rotated randomly) ──
export const GREETINGS = [
  "Hello! Welcome to CryptoEdge. I'm your guide to earning online. You can ask me about crypto, online business, e-books, or digital marketing. What would you like to explore today?",
  "Hi there! I'm the CryptoEdge voice assistant. I can help you understand crypto investing, online business, and passive income strategies. What can I help you with?",
  "Welcome! I'm here to guide you through CryptoEdge. Whether you're curious about cryptocurrency, starting a business, or building passive income — just ask me anything!",
]

// ── Idle prompt (after 10 seconds of silence) ──
export const IDLE_PROMPT = "I'm still here if you have questions. Try asking me: 'What is crypto?' or 'How do I start earning online?' or 'Tell me about the courses available.'"

// ── Intent definitions with keyword triggers & spoken responses ──
export const INTENTS = [

  // ── NAVIGATION INTENTS ──
  {
    id: 'home',
    triggers: ['home', 'homepage', 'main page', 'start', 'beginning', 'back to main'],
    response: "Sure! Taking you to the homepage. Here you'll find all our income categories — crypto, business, e-books, and marketing tools.",
    action: { type: 'navigate', path: '/' },
  },
  {
    id: 'blog',
    triggers: ['blog', 'articles', 'guides', 'read', 'posts', 'free guides', 'free content'],
    response: "Great choice! Our blog has free step-by-step guides across crypto, business, e-books, and digital marketing. Let me take you there.",
    action: { type: 'navigate', path: '/blog' },
  },
  {
    id: 'reviews',
    triggers: ['reviews', 'review', 'platform review', 'which platform', 'best platform', 'compare platforms'],
    response: "I'll take you to our platform reviews. We've independently reviewed Binance, Bitget, TradingView, and the Crypto Course — all honest, no paid placements.",
    action: { type: 'navigate', path: '/reviews' },
  },
  {
    id: 'start',
    triggers: ['start here', 'where to start', 'how to start', 'beginning', 'roadmap', 'guide me'],
    response: "Perfect for beginners! Our Start Here page has a clear roadmap — Step 1: Learn, Step 2: Open an account, Step 3: Start earning passively. Let me take you there.",
    action: { type: 'navigate', path: '/start' },
  },
  {
    id: 'start_earning',
    triggers: ['start earning', 'earn now', 'get course', 'buy course', 'crypto course', 'cryptocurrency secrets', '$47', 'forty seven'],
    response: "Excellent decision! The Cryptocurrency Secrets course is our top recommendation — comprehensive, beginner-friendly, and comes with a 30-day money-back guarantee. Let me take you to the details.",
    action: { type: 'navigate', path: '/start-earning' },
  },

  // ── CATEGORY INTENTS ──
  {
    id: 'cat_crypto',
    triggers: ['crypto', 'cryptocurrency', 'bitcoin', 'ethereum', 'blockchain', 'crypto learning', 'learn crypto'],
    response: "Crypto is our most popular category! We cover everything from Bitcoin basics to advanced passive income strategies like staking and DeFi. Shall I take you to the crypto learning section?",
    action: { type: 'navigate', path: '/category/crypto' },
  },
  {
    id: 'cat_business',
    triggers: ['business', 'online business', 'entrepreneur', 'startup', 'investment', 'invest', 'make money'],
    response: "Great! Our business category covers 15 different online business models, investment strategies, and step-by-step blueprints for earning online. Taking you there now.",
    action: { type: 'navigate', path: '/category/business' },
  },
  {
    id: 'cat_ebooks',
    triggers: ['ebooks', 'e-books', 'books', 'reading', 'self learning', 'self-learning', 'digital books', 'skill', 'skills'],
    response: "Our e-books collection covers business, finance, marketing, and personal development. Curated for self-learners who want practical, actionable knowledge. Let me show you.",
    action: { type: 'navigate', path: '/category/ebooks' },
  },
  {
    id: 'cat_marketing',
    triggers: ['marketing', 'digital marketing', 'affiliate', 'affiliate marketing', 'seo', 'social media', 'traffic', 'promotion'],
    response: "Digital marketing is a fantastic income stream! Our guides cover SEO, social media, email marketing, and affiliate marketing — the tools that drive real traffic and conversions.",
    action: { type: 'navigate', path: '/category/marketing' },
  },

  // ── EDUCATIONAL INTENTS ──
  {
    id: 'what_is_crypto',
    triggers: ['what is crypto', 'what is cryptocurrency', 'explain crypto', 'crypto kya hai', 'what is bitcoin', 'bitcoin kya hai'],
    response: "Great question! Cryptocurrency is digital money secured by cryptography on a decentralised blockchain. Unlike traditional currency, no bank or government controls it. Bitcoin was the first, created in 2009. Today, thousands of cryptocurrencies exist — but for beginners, Bitcoin and Ethereum are the safest starting points. Would you like me to take you to our complete beginner's guide?",
    action: { type: 'offer_navigate', path: '/blog/crypto-for-beginners-complete-guide', label: 'Read the Full Beginner Guide' },
  },
  {
    id: 'how_to_earn',
    triggers: ['how to earn', 'how to make money', 'earning methods', 'passive income', 'earn online', 'paisa kaise kamain', 'income'],
    response: "There are 7 proven ways to earn with crypto! Number one: Buy and Hold — purchase Bitcoin and hold for long-term growth. Number two: Staking — earn 4 to 6 percent interest on your holdings automatically. Number three: Trading — buy and sell based on chart analysis. Number four: Affiliate marketing — refer others and earn commissions. The safest starting point is staking on Binance Simple Earn. Want me to show you all 7 methods in detail?",
    action: { type: 'offer_navigate', path: '/blog/how-to-make-money-with-crypto', label: 'See All 7 Methods' },
  },
  {
    id: 'passive_income',
    triggers: ['passive income', 'earn while sleeping', 'automated income', 'staking', 'yield', 'interest', 'binance earn'],
    response: "Passive income with crypto is very real! The simplest method is staking on Binance Simple Earn — you deposit your crypto and earn daily interest automatically, similar to a savings account but with much higher yields. USDT staking gives 3 to 8 percent annually with zero price risk. ETH staking gives 4 to 5 percent. Shall I take you to our complete passive income guide?",
    action: { type: 'offer_navigate', path: '/blog/crypto-passive-income-strategies-2025', label: 'Read Passive Income Guide' },
  },
  {
    id: 'binance_guide',
    triggers: ['binance', 'how to use binance', 'binance account', 'how to buy crypto', 'buy bitcoin', 'p2p', 'how to deposit'],
    response: "Binance is the world's largest crypto exchange with 185 million users. Here's how to get started: First, download the Binance app and register with your email. Second, complete identity verification — this takes about 5 minutes. Third, use P2P trading to deposit in your local currency. Then convert to Bitcoin or Ethereum using the Convert feature. Our full guide has step-by-step screenshots. Want me to take you there?",
    action: { type: 'offer_navigate', path: '/blog/crypto-for-beginners-complete-guide', label: 'Read Binance Guide' },
  },
  {
    id: 'trading',
    triggers: ['trading', 'trade', 'chart', 'technical analysis', 'tradingview', 'how to trade', 'buy and sell'],
    response: "Trading crypto involves buying at a lower price and selling at a higher price based on chart analysis. The key tool is TradingView — used by 50 million professional traders globally. Start by learning three things: RSI indicator, moving averages, and support and resistance levels. These three alone can significantly improve your trade timing. Would you like our TradingView tutorial?",
    action: { type: 'offer_navigate', path: '/blog/crypto-for-beginners-complete-guide', label: 'Start Learning Trading' },
  },
  {
    id: 'business_ideas',
    triggers: ['business ideas', 'online business ideas', 'how to start business', 'business se paisa', 'entrepreneurship', 'freelancing'],
    response: "We have 15 proven online business ideas! The top five are: Affiliate Marketing — promote products and earn commissions. Digital Products — sell e-books or courses once, earn forever. Freelancing — sell your skills on Upwork or Fiverr. Dropshipping — sell products without holding inventory. And Content Creation — build an audience and monetize through multiple channels. Want to see all 15 with startup costs and income potential?",
    action: { type: 'offer_navigate', path: '/blog/best-online-business-ideas-2025', label: 'See All Business Ideas' },
  },
  {
    id: 'affiliate_marketing',
    triggers: ['affiliate', 'affiliate marketing', 'commission', 'referral', 'affiliate link', 'affiliate program'],
    response: "Affiliate marketing is one of the best passive income models! You recommend products and earn commissions on every sale — no inventory, no customer service needed. In the crypto space, Binance pays up to 50 percent of referred users' trading fees — indefinitely! Our complete guide covers niche selection, traffic strategies, and which programmes pay the most. Shall I take you there?",
    action: { type: 'offer_navigate', path: '/blog/affiliate-marketing-complete-guide-2025', label: 'Read Affiliate Guide' },
  },
  {
    id: 'digital_marketing',
    triggers: ['digital marketing', 'seo basics', 'social media marketing', 'email marketing', 'content marketing', 'online marketing'],
    response: "Digital marketing covers five main channels: SEO — getting free traffic from Google. Social Media — building audiences on Instagram, TikTok, and YouTube. Email Marketing — the highest-return channel with 36 dollars earned per dollar spent. Content Marketing — creating valuable content that attracts buyers. And Paid Advertising — immediate targeted traffic. Our beginner's guide explains all five with practical examples. Want me to open it for you?",
    action: { type: 'offer_navigate', path: '/blog/digital-marketing-basics-complete-guide', label: 'Read Digital Marketing Guide' },
  },
  {
    id: 'investment',
    triggers: ['invest', 'investment', 'how to invest', 'stocks', 'portfolio', 'wealth', 'save money', 'financial'],
    response: "Smart investing is the foundation of long-term wealth! The five core asset classes are: Stocks — the S&P 500 has returned 10.5 percent annually over 90 years. Cryptocurrency — the best-performing asset of the last decade. Real Estate — rental income plus appreciation. Bonds — stable income for capital preservation. And Commodities like gold. Our investment guide for beginners covers exactly how to build your first diversified portfolio.",
    action: { type: 'offer_navigate', path: '/blog/investment-strategies-beginners-2025', label: 'Read Investment Guide' },
  },
  {
    id: 'ebooks_info',
    triggers: ['ebooks info', 'what ebooks', 'which books', 'book recommendations', 'learning resources', 'self improvement'],
    response: "Our curated e-books bundle covers four major areas: Business and Entrepreneurship — practical systems for starting and growing. Finance and Investing — wealth-building frameworks from real practitioners. Marketing and Sales — traffic, copywriting, and conversion strategies. And Personal Development — productivity, habits, and decision-making. Each e-book is selected for practical value, not academic theory. Shall I show you the full collection?",
    action: { type: 'offer_navigate', path: '/blog/best-ebooks-to-learn-skills-2025', label: 'See E-Books Collection' },
  },

  // ── SAFETY & TRUST INTENTS ──
  {
    id: 'is_safe',
    triggers: ['safe', 'is it safe', 'scam', 'legitimate', 'trust', 'secure', 'reliable', 'fraud'],
    response: "That's a very smart question! CryptoEdge only recommends regulated, reputable platforms with proven security track records. Binance, for example, holds 185 million user accounts and maintains a 1 billion dollar security fund. All our content is independently researched — we never accept paid placements. We also clearly disclose all affiliate relationships. Safety is always our top priority when making any recommendation.",
    action: null,
  },
  {
    id: 'how_much_money',
    triggers: ['how much money', 'minimum amount', 'how much to start', 'kitna paisa', 'starting capital', 'minimum investment'],
    response: "The great news is you can start with very little! For crypto staking on Binance, you can begin with as little as 10 US dollars. For the Cryptocurrency Secrets course, it's 47 dollars with a 30-day money-back guarantee — so there's virtually zero risk. For building an online business through freelancing or affiliate marketing, you can start with absolutely zero upfront capital. The most important investment is always in your education first.",
    action: null,
  },
  {
    id: 'money_back',
    triggers: ['money back', 'refund', 'guarantee', 'risk free', 'return policy', 'cancel'],
    response: "The Cryptocurrency Secrets course comes with a full 30-day money-back guarantee. If you complete the course and it doesn't work for you, you receive every penny back — no questions asked, no hoops to jump through. This means you can try the entire course completely risk-free. It's one of the reasons we recommend it so confidently to beginners.",
    action: null,
  },

  // ── HELP & META INTENTS ──
  {
    id: 'help',
    triggers: ['help', 'what can you do', 'commands', 'options', 'what do you know', 'capabilities', 'features'],
    response: "I can help you in several ways! Ask me: 'What is crypto?' for an explanation. Say 'Teach me about passive income' for earning strategies. Say 'Take me to the blog' to navigate. Ask 'Is it safe?' for trust and security information. Ask 'How much money do I need?' for getting started advice. Say 'Tell me about business ideas' for entrepreneurship content. Or simply say the name of any topic — crypto, business, e-books, or marketing — and I'll guide you!",
    action: null,
  },
  {
    id: 'thank_you',
    triggers: ['thank you', 'thanks', 'thank', 'great', 'awesome', 'perfect', 'wonderful', 'shukriya', 'shukria'],
    response: "You're very welcome! It's my pleasure to guide you. Is there anything else you'd like to know about earning online with CryptoEdge? I'm here to help!",
    action: null,
  },
  {
    id: 'goodbye',
    triggers: ['bye', 'goodbye', 'close', 'stop', 'exit', 'quit', 'done', 'finish', 'khuda hafiz'],
    response: "Thank you for visiting CryptoEdge! Best of luck on your earning journey. Remember, the best investment you can make is in your own education. See you soon!",
    action: { type: 'close' },
  },
]

// ── Fallback response when intent not matched ──
export const FALLBACK_RESPONSES = [
  "That's an interesting question! I'm not sure about the specifics, but I'd recommend checking our blog for detailed guides. Would you like me to take you there?",
  "I didn't quite catch that. Could you try rephrasing? You can ask me about crypto, business, e-books, marketing, or say 'help' to see all my capabilities.",
  "I want to give you the best answer! Try asking something like 'What is crypto?', 'How do I earn passively?', or 'Show me business ideas' — I'll guide you right away.",
]

// ── Quick suggestion chips shown in UI ──
export const QUICK_SUGGESTIONS = [
  { label: '₿ What is crypto?',      query: 'what is crypto' },
  { label: '💰 Passive income',      query: 'passive income' },
  { label: '💼 Business ideas',      query: 'business ideas' },
  { label: '📚 E-Books',             query: 'ebooks info' },
  { label: '📣 Affiliate marketing', query: 'affiliate marketing' },
  { label: '🛡️ Is it safe?',         query: 'is it safe' },
  { label: '🚀 Start earning',       query: 'start earning' },
  { label: '❓ Help',               query: 'help' },
]
