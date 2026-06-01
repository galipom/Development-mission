import type { Product } from '@/types'

export const ASSETS = {
  logo: 'https://res.cloudinary.com/dnwij22qh/image/upload/q_auto/f_auto/v1777428219/logo_w7bj2b.png',
  hero: 'https://res.cloudinary.com/dnwij22qh/image/upload/v1777428382/hero_ecrgdg.png',
  category1: 'https://res.cloudinary.com/dnwij22qh/image/upload/q_auto/f_auto/v1777428255/constrution_category_rq014n.jpg',
  category2: 'https://res.cloudinary.com/dnwij22qh/image/upload/q_auto/f_auto/v1777428393/ladingscaping_category_w94knj.jpg',
  category3: 'https://res.cloudinary.com/dnwij22qh/image/upload/q_auto/f_auto/v1777428353/Wood_category_b5jdo1.jpg',
  category4: 'https://res.cloudinary.com/dnwij22qh/image/upload/q_auto/f_auto/v1777428345/tools_category_e0qxnq.jpg',
}

export const categories = [
  { id: 'construction', name: 'Construction Materials', image: ASSETS.category1 },
  { id: 'landscaping', name: 'Agricultural & Landscaping', image: ASSETS.category2 },
  { id: 'wood', name: 'Wood & Lumber', image: ASSETS.category3 },
  { id: 'tools', name: 'Tools & Equipment', image: ASSETS.category4 },
]

export const products: Product[] = [
  {
    id: 1,
    title: 'Concrete & Surface Panel',
    category: 'Construction Materials',
    retailPrice: 189,
    contractorPrice: 159,
    storePrice: 145,
    weight: 4.2,
    image: ASSETS.category1,
    description: 'Premium construction surface panel for commercial and residential projects.',
    inStock: true,
  },
  {
    id: 2,
    title: 'Agricultural Supply Kit',
    category: 'Agricultural & Landscaping',
    retailPrice: 1099,
    contractorPrice: 984,
    storePrice: 876,
    weight: 2.1,
    image: ASSETS.category2,
    description: 'Reliable supply package for agricultural and landscaping work.',
    inStock: false,
  },
  {
    id: 3,
    title: 'Wood & Lumber Kit',
    category: 'Wood & Lumber',
    retailPrice: 2450,
    contractorPrice: 2100,
    storePrice: 1950,
    weight: 7.5,
    image: ASSETS.category3,
    description: 'Ready-to-supply lumber package for contractor projects.',
    inStock: true,
  },
  {
    id: 4,
    title: 'Tools Starter Bundle',
    category: 'Tools & Equipment',
    retailPrice: 1280,
    contractorPrice: 1120,
    storePrice: 1040,
    weight: 3.4,
    image: ASSETS.category4,
    description: 'Essential tools and accessories bundle for job-site use.',
    inStock: true,
  },
]
