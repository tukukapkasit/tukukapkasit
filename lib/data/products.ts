export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: 'hoodies' | 'tees' | 'caps' | 'bottoms' | 'jackets' | 'accessories'
  image_url: string
  images: string[]
  stock: number
  sizes: string[]
  philosophy: string
  created_at: string
  featured?: boolean
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Discipline Oversized Hoodie',
    description: 'Heavyweight 400GSM cotton-blend fleece. Drop-shoulder cut with ribbed cuffs. Embroidered TK monogram at chest.',
    price: 4500,
    category: 'hoodies',
    image_url: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=80',
    ],
    stock: 15,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    philosophy: 'Discipline is not punishment — it is the highest form of self-respect. Every stitch in this hoodie represents the choice to show up when motivation fades.',
    created_at: '2024-01-01',
    featured: true,
  },
  {
    id: '2',
    name: 'Kasit Essential Tee',
    description: 'Ultra-soft 220GSM ring-spun cotton. Classic relaxed fit. Minimal TK wordmark screen-printed on chest.',
    price: 1800,
    category: 'tees',
    image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    ],
    stock: 30,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    philosophy: 'The tools are already within you. This tee is a daily reminder to use them.',
    created_at: '2024-01-05',
    featured: true,
  },
  {
    id: '3',
    name: 'Tukuk Structured Cap',
    description: '6-panel structured snapback. Premium wool-blend body. Red TK embroidered logo on front panel. One-size-fits-all.',
    price: 1200,
    category: 'caps',
    image_url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
    ],
    stock: 25,
    sizes: ['One Size'],
    philosophy: 'To wear this cap is to carry a declaration: I am building something. Every day.',
    created_at: '2024-01-10',
    featured: true,
  },
  {
    id: '4',
    name: 'Self-Mastery Joggers',
    description: '320GSM French terry jogger. Tapered fit with zip side pockets. TK heat-transfer logo on left thigh.',
    price: 3500,
    category: 'bottoms',
    image_url: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80',
    ],
    stock: 12,
    sizes: ['S', 'M', 'L', 'XL'],
    philosophy: 'Mastery is not a destination. It is a practice — built rep by rep, day by day.',
    created_at: '2024-01-15',
    featured: false,
  },
  {
    id: '5',
    name: 'Belief Bomber Jacket',
    description: 'MA-1 style bomber. Satin shell with fleece lining. Embroidered TK patch on back. Red inner collar detail.',
    price: 7500,
    category: 'jackets',
    image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
    ],
    stock: 8,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    philosophy: 'Belief before proof. Those who wear the bomber have already decided who they are becoming.',
    created_at: '2024-01-20',
    featured: true,
  },
  {
    id: '6',
    name: 'Tools Woven Tote',
    description: 'Heavy-duty canvas tote. Woven TK monogram. Reinforced double handles. Internal zip pocket.',
    price: 950,
    category: 'accessories',
    image_url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80',
    ],
    stock: 20,
    sizes: ['One Size'],
    philosophy: 'Carry only what you need. Your tools, your mind, your mission.',
    created_at: '2024-01-25',
    featured: false,
  },
]

export const categories = ['all', 'hoodies', 'tees', 'caps', 'bottoms', 'jackets', 'accessories'] as const
export type Category = typeof categories[number]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(category: Category): Product[] {
  if (category === 'all') return products
  return products.filter(p => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured)
}
