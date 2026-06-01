import type { Page } from '@/types'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'

const navItems: Array<{ id: Page; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'cart', label: 'Cart' },
]

interface HeaderProps {
  activePage: Page
  cartQuantity: number
  onNavigate: (page: Page) => void
}

export function Header({ activePage, cartQuantity, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button type="button" className="flex items-center gap-3 text-left" onClick={() => onNavigate('home')}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#dcb375] text-lg font-bold text-[#60371b]">J</span>
          <div>
            <p className="text-sm font-semibold text-slate-900">Jawbone</p>
            <p className="text-xs text-slate-500">eCommerce UI</p>
          </div>
        </button>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`transition ${activePage === item.id ? 'text-slate-900 underline decoration-[#dcb375] underline-offset-4' : 'hover:text-slate-900'}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('cart')}
            className="group inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <Icon name="cart" size={18} />
            <span>Cart</span>
            <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[#60371b] text-xs font-semibold text-white">
              {cartQuantity}
            </span>
          </button>
          <Button variant="outline" className="hidden md:inline-flex" onClick={() => onNavigate('shop')}>
            Browse products
          </Button>
        </div>
      </div>
    </header>
  )
}
