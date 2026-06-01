import { useState } from 'react'
import { Header } from '@/components/Header'
import { HomePage } from '@/pages/HomePage'
import { ShopPage } from '@/pages/ShopPage'
import { CartPage } from '@/pages/CartPage'
import type { CartItem, Page, Product } from '@/types'
import { products } from '@/data/store'

function getCartQuantity(cart: CartItem[]): number {
  return cart.reduce((count, item) => count + item.quantity, 0)
}

function App() {
  const [activePage, setActivePage] = useState<Page>('home')
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (product: Product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id)
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...currentCart, { ...product, quantity: 1 }]
    })
    setActivePage('cart')
  }

  const removeFromCart = (id: number) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header activePage={activePage} cartQuantity={getCartQuantity(cart)} onNavigate={setActivePage} />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {activePage === 'home' && <HomePage onNavigate={setActivePage} />}
        {activePage === 'shop' && <ShopPage onAddToCart={addToCart} />}
        {activePage === 'cart' && <CartPage cart={cart} onRemove={removeFromCart} />}
      </main>
    </div>
  )
}

export default App
