import { useMemo, useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { products, categories } from '@/data/store'
import type { Product } from '@/types'

interface ShopPageProps {
  onAddToCart: (product: Product) => void
}

export function ShopPage({ onAddToCart }: ShopPageProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const visibleProducts = useMemo(
    () =>
      products
        .filter((product) => category === 'All' || product.category === category)
        .filter((product) => product.title.toLowerCase().includes(query.toLowerCase())),
    [category, query],
  )

  return (
    <section className="space-y-10">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#dcb375]">Shop</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">Products for contractors and retail buyers</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Search products</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#60371b] focus:ring-2 focus:ring-[#dcb375]/50"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Category</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#60371b] focus:ring-2 focus:ring-[#dcb375]/50"
              >
                <option value="All">All categories</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}
