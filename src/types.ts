export type Page = 'home' | 'shop' | 'cart'

export interface Product {
  id: number
  title: string
  category: string
  retailPrice: number
  contractorPrice: number
  storePrice: number
  weight: number
  image: string
  description: string
  inStock: boolean
}

export interface CartItem extends Product {
  quantity: number
}
