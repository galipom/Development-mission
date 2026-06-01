import type { Product } from '@/types'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { PreviewImage } from './ui/PreviewImage'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative h-56 overflow-hidden">
        <PreviewImage src={product.image} alt={product.title} className="h-full w-full object-cover" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900">
          {product.category}
        </span>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{product.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Retail</p>
            <p className="text-xl font-bold text-slate-900">${product.retailPrice.toFixed(2)}</p>
          </div>
          <Button variant={product.inStock ? 'primary' : 'outline'} onClick={() => onAddToCart(product)} disabled={!product.inStock}>
            {product.inStock ? 'Add to cart' : 'Sold out'}
          </Button>
        </div>
      </div>
    </article>
  )
}
