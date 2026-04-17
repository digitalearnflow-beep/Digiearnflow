// ============================================================
// MULTI-NICHE CATEGORY SYSTEM — add new categories here only
// ============================================================
import { LINKS, generateAffiliateLink } from './links'

export const CATEGORIES = [
  {
    slug:        'crypto',
    label:       'Crypto Learning',
    icon:        '₿',
    color:       '#F7931A',
    colorDark:   '#C9A84C',
    headline:    'Learn Cryptocurrency & Start Earning',
    description: 'From Bitcoin basics to passive income strategies — beginner-friendly guides to navigating the crypto world safely and profitably.',
    metaTitle:   'Crypto Learning Guides 2025 — Beginner to Advanced',
    metaDesc:    'Free cryptocurrency guides for beginners. Learn Bitcoin, Ethereum, trading, staking, and passive income strategies step by step.',
    keywords:    'crypto for beginners, bitcoin guide, ethereum tutorial, crypto passive income 2025',
    affiliateLink: generateAffiliateLink('cryptoCourse', 'category_crypto', 'cat_hero'),
    affiliateLabel: 'Get Crypto Course — $47 →',
    affiliateSub:   '30-day guarantee · Instant access · 12,000+ students',
    benefits:    ['Complete A-Z crypto framework', 'Trading + passive income', '30-day money-back guarantee'],
    postCategory: ['Crypto', 'Beginner', 'Passive Income', 'Trading'],
  },
  {
    slug:        'business',
    label:       'Business & Investment',
    icon:        '💼',
    color:       '#3B82F6',
    colorDark:   '#60A5FA',
    headline:    'Build an Online Business That Earns',
    description: 'Practical strategies for starting, growing, and automating an online business. From idea to income — proven systems for aspiring entrepreneurs.',
    metaTitle:   'Online Business Ideas & Investment Guides 2025',
    metaDesc:    'Learn how to start a profitable online business in 2025. Business ideas, investment strategies, and step-by-step income blueprints.',
    keywords:    'online business ideas 2025, how to start online business, investment strategies beginners, make money online',
    affiliateLink: generateAffiliateLink('business', 'category_business', 'cat_hero'),
    affiliateLabel: 'Get Business System →',
    affiliateSub:   'Proven online income blueprint',
    benefits:    ['Step-by-step business system', 'Multiple income streams', 'Beginner-friendly framework'],
    postCategory: ['Business'],
  },
  {
    slug:        'ebooks',
    label:       'E-Books & Learning',
    icon:        '📚',
    color:       '#10B981',
    colorDark:   '#34D399',
    headline:    'Learn Any Skill with the Best E-Books',
    description: 'Curated e-book collections for self-learners. Skill up in business, finance, marketing, and personal development — all in one place.',
    metaTitle:   'Best E-Books for Self-Learning 2025 — Skill Up Fast',
    metaDesc:    'The best e-books to learn business, marketing, finance, and life skills in 2025. Curated collections for self-learners.',
    keywords:    'best ebooks 2025, self learning books, online learning ebooks, skill development books',
    affiliateLink: generateAffiliateLink('ebooks', 'category_ebooks', 'cat_hero'),
    affiliateLabel: 'Get E-Books Bundle →',
    affiliateSub:   'Curated multi-topic digital library',
    benefits:    ['100+ curated e-books', 'Multiple skill categories', 'Instant digital access'],
    postCategory: ['E-Books'],
  },
  {
    slug:        'marketing',
    label:       'Marketing & Tools',
    icon:        '📣',
    color:       '#8B5CF6',
    colorDark:   '#A78BFA',
    headline:    'Grow Online with Digital Marketing',
    description: 'Digital marketing, affiliate systems, social media growth, and SEO — the tools and tactics that actually drive traffic and conversions.',
    metaTitle:   'Digital Marketing Guides & Tools 2025',
    metaDesc:    'Master digital marketing in 2025. Affiliate marketing, SEO, social media, email marketing — complete beginner to advanced guides.',
    keywords:    'digital marketing 2025, affiliate marketing guide, SEO for beginners, social media marketing',
    affiliateLink: generateAffiliateLink('marketing', 'category_marketing', 'cat_hero'),
    affiliateLabel: 'Get Marketing Bundle →',
    affiliateSub:   'Complete digital marketing toolkit',
    benefits:    ['Full marketing toolkit', 'Affiliate + SEO strategies', 'Practical campaign guides'],
    postCategory: ['Marketing'],
  },
]

export const getCategoryBySlug = (slug) => CATEGORIES.find(c => c.slug === slug)
export const getCategoryPostFilter = (slug) => {
  const cat = getCategoryBySlug(slug)
  return cat ? cat.postCategory : []
}
